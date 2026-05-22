# DeepSeek Chat

A ChatGPT-like conversational AI system powered by DeepSeek API, featuring streaming responses, reasoning visualization, and a beautiful pink-themed UI with animated particles.

![Tech Stack](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![Tech Stack](https://img.shields.io/badge/FastAPI-0.115-009688?logo=fastapi) ![Tech Stack](https://img.shields.io/badge/DeepSeek-API-blue)

## Features

- **Streaming Chat** — Real-time token-by-token response with typewriter effect (SSE)
- **Reasoning Mode** — Toggle DeepSeek R1 reasoning model to see AI's thinking process
- **Thinking Visualization** — Collapsible thinking block with live streaming and auto-fold
- **Multi-turn Conversations** — Context-aware dialogue with conversation history
- **Conversation Management** — Create, switch, delete conversations with auto-generated titles
- **Markdown Rendering** — Full markdown support with syntax-highlighted code blocks and copy button
- **Pink Barbie Theme** — Gradient pink UI with animated floating particles (hearts, stars, sparkles)
- **Glassmorphism UI** — Frosted glass effects on cards, headers, and input areas
- **Responsive Design** — Works on desktop and mobile with collapsible sidebar
- **Stop & Regenerate** — Stop generation mid-stream or regenerate the last response
- **Error Handling** — Graceful error display with retry buttons

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui |
| Backend | FastAPI, Python 3.11+, OpenAI SDK (DeepSeek compatible) |
| Database | SQLite + aiosqlite (async) |
| Communication | Server-Sent Events (SSE) |
| LLM | DeepSeek API (deepseek-chat model) |

## Quick Start

### 1. Backend

```bash
cd backend
pip install -r requirements.txt

# Configure your DeepSeek API key
cp .env.example .env
# Edit .env and set DEEPSEEK_API_KEY=sk-your-key

# Start the server
uvicorn app.main:app --reload --port 8000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Project Structure

```
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI entry + CORS
│   │   ├── config.py            # Settings from .env
│   │   ├── models/database.py   # SQLAlchemy ORM (Conversation, Message)
│   │   ├── routers/
│   │   │   ├── health.py        # GET /api/health
│   │   │   ├── chat.py          # POST /api/chat (SSE streaming)
│   │   │   └── conversation.py  # Conversation CRUD
│   │   ├── services/
│   │   │   └── llm_service.py   # DeepSeek API wrapper
│   │   └── schemas/chat.py      # Pydantic models
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── app/page.tsx             # Main page
│   ├── components/
│   │   ├── chat/                # ChatWindow, MessageBubble, ThinkingBlock, etc.
│   │   ├── layout/              # Sidebar, Header
│   │   └── shared/              # MarkdownRenderer, ParticleBackground, ModelSelector
│   ├── hooks/useChat.ts         # Chat state management
│   └── lib/
│       ├── api.ts               # API client + SSE parser
│       └── types.ts             # TypeScript types
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/chat` | POST | Streaming chat (SSE) |
| `/api/conversations` | GET | List conversations |
| `/api/conversations` | POST | Create conversation |
| `/api/conversations/{id}` | GET | Get conversation with messages |
| `/api/conversations/{id}` | DELETE | Delete conversation |

## License

MIT
