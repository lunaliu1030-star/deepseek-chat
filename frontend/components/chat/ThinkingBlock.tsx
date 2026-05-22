"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronDown, Brain } from "lucide-react";

interface ThinkingBlockProps {
  content: string;
  duration?: number;
  isStreaming?: boolean;
}

export default function ThinkingBlock({ content, duration, isStreaming }: ThinkingBlockProps) {
  const [expanded, setExpanded] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isStreaming) {
      setExpanded(true);
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
      }
      timerRef.current = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startTimeRef.current!) / 1000));
      }, 200);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      if (startTimeRef.current && expanded) {
        setTimeout(() => setExpanded(false), 500);
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isStreaming]);

  const durationText = isStreaming
    ? `思考中... ${elapsed}秒`
    : duration
      ? `已思考 ${Math.round(duration / 1000)} 秒`
      : "已思考";

  return (
    <div className="mb-3">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 text-xs text-pink-500 transition-colors hover:text-pink-700 dark:text-pink-400 dark:hover:text-pink-300"
      >
        <Brain className={`h-3.5 w-3.5 ${isStreaming ? "animate-pulse" : ""}`} />
        <span>{durationText}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      {expanded && (
        <div className="mt-2 border-l-2 border-pink-300 pl-4 dark:border-pink-700">
          <div className="whitespace-pre-wrap text-sm leading-6 text-zinc-500 dark:text-zinc-400">
            {content}
            {isStreaming && (
              <span className="ml-0.5 inline-block h-4 w-1 animate-pulse bg-pink-400" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
