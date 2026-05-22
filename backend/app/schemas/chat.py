from pydantic import BaseModel


class ChatRequest(BaseModel):
    message: str
    conversation_id: str | None = None
    enable_thinking: bool = False


class ConversationCreate(BaseModel):
    model: str = "deepseek-chat"


class ConversationResponse(BaseModel):
    id: str
    title: str
    model: str
    created_at: str
    updated_at: str


class MessageResponse(BaseModel):
    id: int
    role: str
    content: str
    reasoning_content: str | None = None
    model: str | None = None
    created_at: str


class ConversationDetail(BaseModel):
    id: str
    title: str
    model: str
    messages: list[MessageResponse]
