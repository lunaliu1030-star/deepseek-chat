from openai import AsyncOpenAI

from app.config import settings


class LLMService:
    def __init__(self):
        self.client = AsyncOpenAI(
            api_key=settings.deepseek_api_key,
            base_url=settings.deepseek_base_url,
        )
        self.model = settings.deepseek_model

    async def stream_chat(self, messages: list[dict], enable_thinking: bool = False):
        """
        流式对话，返回异步迭代器。

        基于实测的 chunk 结构：
        - 阶段1 (chunk#1): delta.role="assistant", content=null, reasoning_content=""
        - 阶段2 (chunk#2~N): delta.reasoning_content 有值（思考过程）
        - 阶段3 (chunk#N+1~末尾): delta.content 有值（正式回答）
        - 最后: finish_reason="stop"
        """
        kwargs: dict = {
            "model": self.model,
            "messages": messages,
            "stream": True,
        }

        if enable_thinking:
            kwargs["reasoning_effort"] = "high"
            kwargs["extra_body"] = {"thinking": {"type": "enabled"}}
        else:
            kwargs["extra_body"] = {"thinking": {"type": "disabled"}}

        stream = await self.client.chat.completions.create(**kwargs)

        async for chunk in stream:
            if not chunk.choices:
                continue
            choice = chunk.choices[0]
            delta = choice.delta

            yield {
                "reasoning_content": getattr(delta, "reasoning_content", None) or "",
                "content": delta.content or "",
                "finish_reason": choice.finish_reason,
            }

    async def generate_title(self, user_message: str) -> str:
        """用用户的第一条消息生成简短标题。"""
        try:
            response = await self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "根据用户消息生成一个简短的对话标题（10字以内），只返回标题文字，不要加引号和标点。"},
                    {"role": "user", "content": user_message},
                ],
                extra_body={"thinking": {"type": "disabled"}},
            )
            return response.choices[0].message.content.strip()
        except Exception:
            return user_message[:20]


llm_service = LLMService()
