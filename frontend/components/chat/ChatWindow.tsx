"use client";

import type { Message } from "@/lib/types";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import WelcomePage from "./WelcomePage";

interface ChatWindowProps {
  messages: Message[];
  isLoading: boolean;
  isStreaming: boolean;
  error?: string | null;
  onSend: (content: string) => void;
  onStop: () => void;
  onRegenerate: () => void;
}

export default function ChatWindow({
  messages,
  isLoading,
  isStreaming,
  error,
  onSend,
  onStop,
  onRegenerate,
}: ChatWindowProps) {
  const hasMessages = messages.length > 0;

  return (
    <div className="flex h-full flex-col">
      {hasMessages ? (
        <MessageList
          messages={messages}
          isStreaming={isStreaming}
          error={error}
          onRegenerate={onRegenerate}
        />
      ) : (
        <WelcomePage onSendExample={onSend} />
      )}
      <ChatInput onSend={onSend} onStop={onStop} isLoading={isLoading} />
    </div>
  );
}
