"use client";

import { Menu, Sparkles } from "lucide-react";
import type { ModelType } from "@/lib/types";
import ModelSelector from "@/components/shared/ModelSelector";

interface HeaderProps {
  title: string;
  currentModel: ModelType;
  onModelChange: (model: ModelType) => void;
  onToggleSidebar: () => void;
}

export default function Header({
  title,
  currentModel,
  onModelChange,
  onToggleSidebar,
}: HeaderProps) {
  return (
    <header className="relative flex h-14 items-center justify-between border-b border-pink-100/50 bg-white/70 px-3 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/70">
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleSidebar}
          className="rounded-xl p-2 transition-colors hover:bg-pink-50 lg:hidden dark:hover:bg-zinc-800"
        >
          <Menu className="h-5 w-5 text-pink-500" />
        </button>
        <Sparkles className="hidden h-4 w-4 text-pink-400 sm:block" />
        <h2 className="max-w-[200px] truncate text-sm font-medium sm:max-w-xs">
          {title}
        </h2>
      </div>

      <ModelSelector currentModel={currentModel} onModelChange={onModelChange} />

      {/* Bottom glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-300/40 to-transparent" />
    </header>
  );
}
