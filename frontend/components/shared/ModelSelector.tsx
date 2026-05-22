"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, MessageSquare, Brain, Sparkles } from "lucide-react";
import type { ModelType } from "@/lib/types";

interface ModelSelectorProps {
  currentModel: ModelType;
  onModelChange: (model: ModelType) => void;
}

const models: { value: ModelType; label: string; desc: string; icon: React.ReactNode; emoji: string }[] = [
  {
    value: "deepseek-chat",
    label: "DeepSeek-V3",
    desc: "对话模型，适合日常问答",
    icon: <MessageSquare className="h-4 w-4" />,
    emoji: "💬",
  },
  {
    value: "deepseek-reasoner",
    label: "DeepSeek-R1",
    desc: "推理模型，适合复杂推理",
    icon: <Brain className="h-4 w-4" />,
    emoji: "✨",
  },
];

export default function ModelSelector({ currentModel, onModelChange }: ModelSelectorProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const current = models.find((m) => m.value === currentModel)!;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-xl border border-pink-200/60 bg-white/80 px-3 py-1.5 text-sm font-medium backdrop-blur-sm transition-all hover:border-pink-300 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-800/80 dark:hover:border-pink-700"
      >
        <Sparkles className="h-3.5 w-3.5 text-pink-400" />
        <span>{current.label}</span>
        <ChevronDown className={`h-3.5 w-3.5 text-pink-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-pink-200/60 bg-white/95 p-1.5 shadow-xl shadow-pink-200/20 backdrop-blur-md dark:border-zinc-700 dark:bg-zinc-900/95">
          {models.map((model) => (
            <button
              key={model.value}
              onClick={() => {
                onModelChange(model.value);
                setOpen(false);
              }}
              className={`flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition-all ${
                model.value === currentModel
                  ? "bg-gradient-to-r from-pink-100/80 to-rose-100/80 dark:from-pink-900/20 dark:to-rose-900/20"
                  : "hover:bg-pink-50 dark:hover:bg-zinc-800"
              }`}
            >
              <span className="mt-0.5 text-lg">{model.emoji}</span>
              <div>
                <div className="text-sm font-medium">{model.label}</div>
                <div className="text-xs text-zinc-500">{model.desc}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
