from datetime import datetime

from fastapi import APIRouter

from app.config import settings

router = APIRouter()


@router.get("/api/health")
async def health_check():
    api_key = settings.deepseek_api_key
    return {
        "status": "ok",
        "service": "chat-backend",
        "timestamp": datetime.utcnow().isoformat(),
        "api_key_configured": bool(api_key and api_key != "sk-your-key-here"),
    }
