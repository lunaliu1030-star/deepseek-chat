# DeepSeek API 接口规范（实测记录）

> 测试时间：2026-05-22
> 测试模型：deepseek-v4-pro
> 测试脚本：test_deepseek_api.py

## 一、关键发现（与原规划的差异）

### 1. 模型名称变更
- **原规划**：`deepseek-chat` (V3 对话) + `deepseek-reasoner` (R1 推理)
- **实际**：`deepseek-v4-pro` **一个模型同时支持对话和推理**
- 推理通过参数控制：`reasoning_effort="high"` + `extra_body={"thinking": {"type": "enabled"}}`

### 2. 即使不开启 thinking，V4 也会返回 reasoning_content
- 测试 1 中未传 `thinking` 和 `reasoning_effort`，但仍然收到了 `reasoning_content` 字段
- **这意味着 deepseek-v4-pro 是混合推理模型，默认带思考过程**
- 如需纯对话（无思考），需要传 `extra_body={"thinking": {"type": "disabled"}}`

### 3. `reasoning_content` 可通过 `getattr` 安全访问
- 流式 chunk 的 `delta` 对象上有 `reasoning_content` 属性
- 用 `getattr(delta, "reasoning_content", None)` 访问

## 二、流式输出 chunk 结构

### 单个 chunk 对象字段

```json
{
  "id": "a397b593-6187-4a09-b52b-c18074417cdf",  // 整个请求的唯一ID，所有chunk共享
  "model": "deepseek-v4-pro",
  "object": "chat.completion.chunk",
  "choices": [
    {
      "index": 0,
      "delta": {
        "role": "assistant",          // 仅第1个chunk有值
        "content": "9.8",             // 正式回答内容片段
        "reasoning_content": null     // 思考过程内容片段
      },
      "finish_reason": null           // 最后一个chunk为 "stop"
    }
  ]
}
```

### 流式输出的三个阶段

```
阶段 1 (chunk #1)：角色声明
  delta.role = "assistant"
  delta.content = null
  delta.reasoning_content = ""（空字符串）

阶段 2 (chunk #2 ~ #N)：思考过程
  delta.role = null
  delta.content = null
  delta.reasoning_content = "思考内容片段..."

阶段 3 (chunk #N+1 ~ 最后)：正式回答
  delta.role = null
  delta.content = "回答内容片段..."
  delta.reasoning_content = null

最后一个 chunk：
  delta.content = ""（空字符串）
  finish_reason = "stop"
```

### 阶段切换规则
- reasoning -> content 是**单向不可逆**的：先全部输出 reasoning_content，再全部输出 content
- 不会交替出现
- 判断阶段切换：当 `reasoning_content` 为 null 且 `content` 有值时，说明从思考阶段转入回答阶段

## 三、非流式响应结构

```json
{
  "id": "1983f5ca-a54f-4d72-b471-5a17f0cece3f",
  "model": "deepseek-v4-pro",
  "object": "chat.completion",
  "choices": [
    {
      "finish_reason": "stop",
      "index": 0,
      "message": {
        "role": "assistant",
        "content": "1+1等于2。",
        "reasoning_content": "我们被问到：\"1+1等于几？\" 这是一个非常简单的问题..."
      }
    }
  ],
  "usage": {
    "completion_tokens": 53,
    "prompt_tokens": 10,
    "total_tokens": 63,
    "completion_tokens_details": {
      "reasoning_tokens": 46
    },
    "prompt_cache_hit_tokens": 0,
    "prompt_cache_miss_tokens": 10
  }
}
```

## 四、多轮对话 messages 格式

```python
messages = [
    {"role": "user", "content": "第一个问题"},
    {
        "role": "assistant",
        "content": "AI的正式回答",
        "reasoning_content": "AI的思考过程"  # 可以带上，API会忽略
    },
    {"role": "user", "content": "第二个问题"},
]
```

- assistant 消息中可以包含 `reasoning_content` 字段
- API 文档说明 reasoning_content **会被忽略**，但传了也不报错

## 五、请求参数

### 推理模式（带思考过程）
```python
response = client.chat.completions.create(
    model="deepseek-v4-pro",
    messages=messages,
    stream=True,
    reasoning_effort="high",                        # "low" | "medium" | "high"
    extra_body={"thinking": {"type": "enabled"}},   # 启用思考
)
```

### 纯对话模式（无思考过程）
```python
response = client.chat.completions.create(
    model="deepseek-v4-pro",
    messages=messages,
    stream=True,
    extra_body={"thinking": {"type": "disabled"}},  # 关闭思考
)
```

### 注意
- `reasoning_effort` 控制思考深度："low" / "medium" / "high"
- `thinking.type` 控制是否启用思考："enabled" / "disabled"
- **即使不传这两个参数，V4 默认也会产出 reasoning_content**

## 六、对 Phase 3 实现的影响

### 后端需要调整的地方

1. **模型名统一为 `deepseek-v4-pro`**，不再区分 chat 和 reasoner 两个模型名
2. **通过参数控制推理模式**：前端切换"对话模式/推理模式"时，后端改变 `thinking.type` 和 `reasoning_effort` 参数
3. **流式解析需同时处理 reasoning_content 和 content**：即使"对话模式"下也可能有 reasoning（除非显式 disabled）
4. **SSE 事件类型保持不变**：`reasoning` / `content` / `title` / `done` / `error`

### 前端无需调整
- SSE 协议不变，前端只关心后端推送的事件类型
- 后端负责决定是否转发 reasoning_content
