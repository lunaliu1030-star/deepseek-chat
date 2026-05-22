import json
from datetime import datetime
from uuid import uuid4

from fastapi import APIRouter, Depends
from fastapi.responses import StreamingResponse
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.database import Conversation, Message, async_session
from app.schemas.chat import ChatRequest
from app.services.llm_service import llm_service

router = APIRouter()

MAX_CONTEXT_MESSAGES = 20


@router.post("/api/chat")
async def chat(request: ChatRequest):
    """
    流式对话接口。
    SSE 事件类型: reasoning / content / title / done / error
    """

    async def generate():
        async with async_session() as db:
            try:
                # 1. 获取或创建会话
                conv_id = request.conversation_id
                if conv_id:
                    result = await db.execute(
                        select(Conversation).where(Conversation.id == conv_id)
                    )
                    conv = result.scalar_one_or_none()
                    if not conv:
                        yield _sse({"type": "error", "content": "会话不存在"})
                        return
                else:
                    conv = Conversation(id=str(uuid4()), model="deepseek-chat")
                    db.add(conv)
                    await db.flush()
                    conv_id = conv.id

                # 2. 保存用户消息
                user_msg = Message(
                    conversation_id=conv_id,
                    role="user",
                    content=request.message,
                )
                db.add(user_msg)
                await db.flush()

                # 3. 构建上下文
                result = await db.execute(
                    select(Message)
                    .where(Message.conversation_id == conv_id)
                    .order_by(Message.created_at.desc())
                    .limit(MAX_CONTEXT_MESSAGES)
                )
                history = list(reversed(result.scalars().all()))

                context = [
                    {"role": m.role, "content": m.content}
                    for m in history
                ]

                # 4. 流式生成
                full_content = ""
                full_reasoning = ""

                async for chunk in llm_service.stream_chat(
                    context, enable_thinking=request.enable_thinking
                ):
                    reasoning = chunk["reasoning_content"]
                    content = chunk["content"]

                    if reasoning:
                        full_reasoning += reasoning
                        yield _sse({"type": "reasoning", "content": reasoning})

                    if content:
                        full_content += content
                        yield _sse({"type": "content", "content": content})

                # 5. 保存 assistant 消息
                assistant_msg = Message(
                    conversation_id=conv_id,
                    role="assistant",
                    content=full_content,
                    reasoning_content=full_reasoning or None,
                    model=llm_service.model,
                )
                db.add(assistant_msg)

                # 6. 更新会话时间
                conv.updated_at = datetime.utcnow()

                # 7. 首轮对话自动生成标题
                msg_count = len(history)
                if msg_count <= 1 and conv.title == "新对话":
                    title = await llm_service.generate_title(request.message)
                    conv.title = title
                    yield _sse({"type": "title", "content": title})

                await db.commit()

                yield _sse({"type": "done", "conversation_id": conv_id})

            except Exception as e:
                error_msg = "服务暂时不可用，请稍后重试"
                err_str = str(e).lower()
                if "rate_limit" in err_str:
                    error_msg = "请求过于频繁，请稍后重试"
                elif "invalid_api_key" in err_str or "authentication" in err_str:
                    error_msg = "API 密钥无效，请检查配置"
                elif "context_length" in err_str:
                    error_msg = "对话过长，请新建对话"
                yield _sse({"type": "error", "content": error_msg})

    return StreamingResponse(generate(), media_type="text/event-stream")


def _sse(data: dict) -> str:
    return f"data: {json.dumps(data, ensure_ascii=False)}\n\n"
