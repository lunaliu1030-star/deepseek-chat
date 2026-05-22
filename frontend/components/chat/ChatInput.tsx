"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { ArrowUp, Square, Sparkles } from "lucide-react";

interface ChatInputProps {
  onSend: (content: string) => void;
  onStop?: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export default function ChatInput({ onSend, onStop, isLoading, disabled }: ChatInputProps) {
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const adjustHeight = useCallback(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    const maxHeight = 6 * 24;
    textarea.style.height = `${Math.min(textarea.scrollHeight, maxHeight)}px`;
  }, []);

  useEffect(() => {
    adjustHeight();
  }, [input, adjustHeight]);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setInput("");
  }, [input, isLoading, onSend]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  const canSend = input.trim().length > 0 && !isLoading && !disabled;

  return (
    <div className="relative border-t border-pink-100/50 bg-white/70 px-4 py-3 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/70">
      <div className="mx-auto flex max-w-3xl items-end gap-3">
        <div className="relative flex-1">
          <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-pink-300/20 via-rose-300/20 to-fuchsia-300/20 blur-sm" />
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="输入消息... ✨"
            rows={1}
            disabled={disabled}
            className="relative w-full resize-none rounded-2xl border border-pink-200/60 bg-white/90 px-4 py-3 text-sm outline-none transition-all placeholder:text-pink-300 focus:border-pink-400 focus:shadow-md focus:shadow-pink-200/20 dark:border-zinc-600 dark:bg-zinc-800/90 dark:placeholder:text-zinc-500 dark:focus:border-pink-500"
          />
        </div>

        {isLoading ? (
          <button
            onClick={onStop}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-zinc-800 text-white shadow-md transition-all hover:bg-zinc-700 hover:shadow-lg dark:bg-zinc-200 dark:text-zinc-800 dark:hover:bg-zinc-300"
          >
            <Square className="h-4 w-4" />
          </button>
        ) : (
          <button
            onClick={handleSend}
            disabled={!canSend}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-md shadow-pink-300/30 transition-all hover:shadow-lg hover:shadow-pink-300/40 disabled:from-zinc-200 disabled:to-zinc-300 disabled:text-zinc-400 disabled:shadow-none dark:disabled:from-zinc-700 dark:disabled:to-zinc-700 dark:disabled:text-zinc-500"
          >
            {canSend ? (
              <Sparkles className="h-5 w-5" />
            ) : (
              <ArrowUp className="h-5 w-5" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}
