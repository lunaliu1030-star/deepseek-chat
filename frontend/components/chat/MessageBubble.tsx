"use client";

import { useState, useCallback } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";
import type { Message } from "@/lib/types";
import MarkdownRenderer from "@/components/shared/MarkdownRenderer";
import ThinkingBlock from "./ThinkingBlock";

interface MessageBubbleProps {
  message: Message;
  isStreaming?: boolean;
  isLast?: boolean;
  error?: string | null;
  onRegenerate?: () => void;
}

export default function MessageBubble({
  message,
  isStreaming,
  isLast,
  error,
  onRegenerate,
}: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }, [message.content]);

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-br from-pink-400 to-rose-500 px-4 py-3 text-white shadow-md shadow-pink-200/30">
          <p className="whitespace-pre-wrap text-sm leading-6">{message.content}</p>
        </div>
      </div>
    );
  }

  const hasReasoning = !!message.reasoning_content;
  const isReasoningPhase = isStreaming && hasReasoning && !message.content;

  return (
    <div className="group flex justify-start">
      <div className="max-w-[80%]">
        {hasReasoning && (
          <ThinkingBlock
            content={message.reasoning_content!}
            duration={message.thinking_duration}
            isStreaming={isReasoningPhase}
          />
        )}

        {message.content ? (
          <div className="rounded-2xl rounded-bl-md bg-white/80 px-4 py-3 shadow-sm ring-1 ring-pink-100/60 backdrop-blur-sm dark:bg-zinc-800/80 dark:ring-zinc-700/60">
            <div className="prose-sm">
              <MarkdownRenderer content={message.content} />
            </div>
          </div>
        ) : isStreaming && !hasReasoning ? (
          <div className="flex items-center gap-2 rounded-2xl rounded-bl-md bg-white/80 px-5 py-4 shadow-sm ring-1 ring-pink-100/60 backdrop-blur-sm dark:bg-zinc-800/80">
            <span className="h-2 w-2 animate-bounce rounded-full bg-pink-400 [animation-delay:0ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-rose-400 [animation-delay:150ms]" />
            <span className="h-2 w-2 animate-bounce rounded-full bg-fuchsia-400 [animation-delay:300ms]" />
          </div>
        ) : null}

        {error && isLast && (
          <div className="mt-2 flex items-center gap-2 rounded-xl bg-red-50/80 px-3 py-2 text-sm text-red-500 ring-1 ring-red-200/60 backdrop-blur-sm dark:bg-red-900/20 dark:ring-red-800/40 dark:text-red-400">
            <span>{error}</span>
            {onRegenerate && (
              <button
                onClick={onRegenerate}
                className="ml-auto flex items-center gap-1 rounded-lg bg-red-100 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-red-200 dark:bg-red-900/40 dark:hover:bg-red-900/60"
              >
                <RefreshCw className="h-3 w-3" />
                重试
              </button>
            )}
          </div>
        )}

        <div className="mt-1.5 flex items-center gap-3 px-1">
          {message.model && (
            <span className="rounded-full bg-gradient-to-r from-pink-100 to-rose-100 px-2 py-0.5 text-xs text-pink-600 dark:from-pink-900/30 dark:to-rose-900/30 dark:text-pink-400">
              {message.model === "deepseek-reasoner" ? "✨ 推理模式" : "💬 对话模式"}
            </span>
          )}
          {message.content && !isStreaming && (
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs text-zinc-400 opacity-0 transition-opacity hover:text-pink-500 group-hover:opacity-100"
            >
              {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              <span>{copied ? "已复制" : "复制"}</span>
            </button>
          )}
          {isLast && !isStreaming && !error && onRegenerate && message.content && (
            <button
              onClick={onRegenerate}
              className="flex items-center gap-1 text-xs text-zinc-400 opacity-0 transition-opacity hover:text-pink-500 group-hover:opacity-100"
            >
              <RefreshCw className="h-3 w-3" />
              <span>重新生成</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
