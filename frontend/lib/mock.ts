import { Conversation, Message } from "./types";

export const mockConversations: Conversation[] = [
  {
    id: "conv-1",
    title: "Python 快速排序",
    model: "deepseek-chat",
    created_at: "2026-05-22T10:00:00Z",
    updated_at: "2026-05-22T10:05:00Z",
  },
  {
    id: "conv-2",
    title: "数学推理：比较小数",
    model: "deepseek-reasoner",
    created_at: "2026-05-22T09:00:00Z",
    updated_at: "2026-05-22T09:10:00Z",
  },
  {
    id: "conv-3",
    title: "React Hooks 最佳实践",
    model: "deepseek-chat",
    created_at: "2026-05-21T15:00:00Z",
    updated_at: "2026-05-21T15:20:00Z",
  },
];

export const mockMessages: Record<string, Message[]> = {
  "conv-1": [
    {
      id: "msg-1-1",
      role: "user",
      content: "用 Python 实现一个快速排序算法",
      created_at: "2026-05-22T10:00:00Z",
    },
    {
      id: "msg-1-2",
      role: "assistant",
      content: `好的，下面是 Python 实现的快速排序算法：

\`\`\`python
def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

# 使用示例
numbers = [3, 6, 8, 10, 1, 2, 1]
print(quick_sort(numbers))
# 输出: [1, 1, 2, 3, 6, 8, 10]
\`\`\`

### 算法说明

| 特性 | 值 |
|------|------|
| 时间复杂度（平均） | O(n log n) |
| 时间复杂度（最坏） | O(n²) |
| 空间复杂度 | O(n) |
| 是否稳定 | 不稳定 |

**核心思想**：选择一个基准元素（pivot），将数组分为三部分：
1. 小于 pivot 的元素
2. 等于 pivot 的元素
3. 大于 pivot 的元素

然后递归地对左右两部分排序。`,
      model: "deepseek-chat",
      created_at: "2026-05-22T10:00:05Z",
    },
    {
      id: "msg-1-3",
      role: "user",
      content: "能不能改成原地排序的版本？这样空间复杂度更低",
      created_at: "2026-05-22T10:03:00Z",
    },
    {
      id: "msg-1-4",
      role: "assistant",
      content: `当然可以！原地排序版本使用 **Lomuto 分区方案**，空间复杂度降为 O(log n)：

\`\`\`python
def quick_sort_inplace(arr, low=0, high=None):
    if high is None:
        high = len(arr) - 1
    if low < high:
        pivot_index = partition(arr, low, high)
        quick_sort_inplace(arr, low, pivot_index - 1)
        quick_sort_inplace(arr, pivot_index + 1, high)

def partition(arr, low, high):
    pivot = arr[high]
    i = low - 1
    for j in range(low, high):
        if arr[j] <= pivot:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1

# 使用示例
numbers = [3, 6, 8, 10, 1, 2, 1]
quick_sort_inplace(numbers)
print(numbers)  # [1, 1, 2, 3, 6, 8, 10]
\`\`\`

> **注意**：原地排序直接修改原数组，不返回新数组。`,
      model: "deepseek-chat",
      created_at: "2026-05-22T10:03:10Z",
    },
  ],

  "conv-2": [
    {
      id: "msg-2-1",
      role: "user",
      content: "9.11 和 9.8 哪个大？请详细推理。",
      created_at: "2026-05-22T09:00:00Z",
    },
    {
      id: "msg-2-2",
      role: "assistant",
      content:
        "**9.11 大于 9.8**。\n\n将两个数的小数部分对齐比较：9.11 vs 9.80。比较小数部分：11 vs 80（百分位），实际上 9.80 = 9.8，而 0.80 > 0.11，所以 **9.8 > 9.11**。\n\n等等，让我重新更正：实际上需要对齐小数位数。9.11 和 9.80 比较，80 > 11，所以 **9.8 大于 9.11**。",
      reasoning_content:
        "用户问 9.11 和 9.8 哪个大。\n\n首先，两个数都是 9 点几，整数部分相同，都是 9。\n\n那我需要比较小数部分。\n\n9.11 的小数部分是 0.11\n9.8 的小数部分是 0.8，也就是 0.80\n\n比较 0.11 和 0.80：\n- 0.80 = 80/100\n- 0.11 = 11/100\n- 80/100 > 11/100\n\n所以 0.80 > 0.11，即 9.8 > 9.11。\n\n让我用另一种方式验证：\n9.8 - 9.11 = 0.69 > 0\n\n确认 9.8 > 9.11。",
      model: "deepseek-reasoner",
      thinking_duration: 5200,
      created_at: "2026-05-22T09:00:12Z",
    },
    {
      id: "msg-2-3",
      role: "user",
      content: "那 0.1 + 0.2 等于多少？为什么不等于 0.3？",
      created_at: "2026-05-22T09:05:00Z",
    },
    {
      id: "msg-2-4",
      role: "assistant",
      content:
        "在大多数编程语言中，`0.1 + 0.2` 的结果是 `0.30000000000000004`，而不是精确的 `0.3`。\n\n这是因为计算机使用 **IEEE 754 双精度浮点数** 来存储小数，而 0.1 和 0.2 在二进制中是无限循环小数，存储时会产生微小的舍入误差。\n\n### 解决方案\n\n- **JavaScript**：使用 `Number.EPSILON` 比较，或用 `toFixed(1)`\n- **Python**：使用 `decimal.Decimal` 模块\n- **通用**：将小数转为整数计算（如金额用「分」而非「元」）",
      reasoning_content:
        "用户问 0.1 + 0.2 的问题，这是一个经典的浮点数精度问题。\n\n在 IEEE 754 标准中：\n- 0.1 的二进制表示是 0.0001100110011...（无限循环）\n- 0.2 的二进制表示是 0.001100110011...（无限循环）\n\n由于存储位数有限（64位双精度），这两个数在存储时都会有微小的舍入误差。\n\n当它们相加时，舍入误差累积，导致结果不精确等于 0.3。\n\n具体来说：\n0.1 ≈ 0.1000000000000000055511151231257827021181583404541015625\n0.2 ≈ 0.200000000000000011102230246251565404236316680908203125\n\n相加得到 0.3000000000000000444089209850062616169452667236328125\n\n这就是为什么显示为 0.30000000000000004。",
      model: "deepseek-reasoner",
      thinking_duration: 8300,
      created_at: "2026-05-22T09:05:15Z",
    },
  ],

  "conv-3": [
    {
      id: "msg-3-1",
      role: "user",
      content: "React Hooks 有哪些常见的使用陷阱？",
      created_at: "2026-05-21T15:00:00Z",
    },
    {
      id: "msg-3-2",
      role: "assistant",
      content: `React Hooks 常见陷阱如下：

### 1. 闭包陷阱

\`\`\`jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      // 这里的 count 始终是 0（闭包捕获了旧值）
      console.log(count);
    }, 1000);
    return () => clearInterval(timer);
  }, []); // 空依赖数组
}
\`\`\`

**解决**：使用函数式更新 \`setCount(c => c + 1)\` 或把 \`count\` 加入依赖数组。

### 2. 依赖数组遗漏

- \`useEffect\` / \`useMemo\` / \`useCallback\` 的依赖数组必须包含所有外部引用的变量
- 遗漏会导致使用**过期的值**

### 3. 在条件语句中使用 Hook

\`\`\`jsx
// 错误！Hook 的调用顺序必须一致
if (condition) {
  const [value, setValue] = useState(0);
}
\`\`\`

### 4. useEffect 中忘记清理

- 定时器、事件监听、WebSocket 连接等必须在 cleanup 函数中清理
- 否则会导致**内存泄漏**`,
      model: "deepseek-chat",
      created_at: "2026-05-21T15:00:08Z",
    },
  ],
};

const mockResponses = [
  "这是一个很好的问题！让我来详细解答...\n\n根据我的分析，这个问题可以从以下几个角度来理解：\n\n1. **首先**，我们需要明确问题的核心\n2. **其次**，考虑边界条件\n3. **最后**，得出结论\n\n希望这个回答对你有帮助！",
  "好的，我来帮你分析一下。\n\n这个问题涉及到几个关键概念：\n\n- 概念 A：基础理论\n- 概念 B：实际应用\n- 概念 C：最佳实践\n\n> 提示：建议你先了解基础理论，再看实际应用。",
];

export function getMockResponse(): string {
  return mockResponses[Math.floor(Math.random() * mockResponses.length)];
}
