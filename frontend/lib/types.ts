export type ModelType = "deepseek-chat" | "deepseek-reasoner";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  reasoning_content?: string;
  model?: ModelType;
  created_at: string;
  thinking_duration?: number;
}

export interface Conversation {
  id: string;
  title: string;
  model: ModelType;
  created_at: string;
  updated_at: string;
}

export type ChatStatus = "idle" | "sending" | "streaming" | "error";
