"use client";

import { useRef, useEffect } from "react";
import type { Message } from "@/lib/types";
import MessageBubble from "./MessageBubble";

interface MessageListProps {
  messages: Message[];
  isStreaming: boolean;
  error?: string | null;
  onRegenerate?: () => void;
}

export default function MessageList({ messages, isStreaming, error, onRegenerate }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="mx-auto max-w-3xl space-y-6">
        {messages.map((msg, i) => {
          const isLast = i === messages.length - 1;
          const isMsgStreaming = isLast && isStreaming && msg.role === "assistant";
          return (
            <MessageBubble
              key={msg.id}
              message={msg}
              isStreaming={isMsgStreaming}
              isLast={isLast && msg.role === "assistant"}
              error={isLast ? error : null}
              onRegenerate={onRegenerate}
            />
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
