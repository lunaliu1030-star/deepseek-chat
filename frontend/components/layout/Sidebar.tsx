"use client";

import { Plus, Trash2, X, MessageSquare, Brain, Heart } from "lucide-react";
import type { Conversation } from "@/lib/types";

interface SidebarProps {
  conversations: Conversation[];
  currentConvId: string | null;
  open: boolean;
  onClose: () => void;
  onSelect: (id: string) => void;
  onCreate: () => void;
  onDelete: (id: string) => void;
}

export default function Sidebar({
  conversations,
  currentConvId,
  open,
  onClose,
  onSelect,
  onCreate,
  onDelete,
}: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-gradient-to-b from-zinc-900 via-zinc-900 to-[#1a0a12] text-white transition-transform duration-300 lg:relative lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center gap-2 px-4 pt-4 pb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-pink-400 to-rose-500">
            <Heart className="h-4 w-4 fill-white text-white" />
          </div>
          <span className="bg-gradient-to-r from-pink-300 to-rose-300 bg-clip-text text-sm font-bold text-transparent">
            DeepSeek Chat
          </span>
          <button
            onClick={onClose}
            className="ml-auto rounded-lg p-1.5 transition-colors hover:bg-white/10 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* New chat button */}
        <div className="px-3 py-2">
          <button
            onClick={onCreate}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500/20 to-rose-500/20 px-3 py-2.5 text-sm font-medium text-pink-300 transition-all hover:from-pink-500/30 hover:to-rose-500/30 hover:text-pink-200"
          >
            <Plus className="h-4 w-4" />
            <span>新建对话</span>
          </button>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto px-2 py-1">
          {conversations.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-zinc-600">
              暂无对话
            </p>
          )}
          {conversations.map((conv) => (
            <div
              key={conv.id}
              onClick={() => {
                onSelect(conv.id);
                onClose();
              }}
              className={`group mb-0.5 flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-all duration-200 ${
                conv.id === currentConvId
                  ? "bg-gradient-to-r from-pink-500/20 to-rose-500/15 text-pink-200"
                  : "text-zinc-400 hover:bg-white/5 hover:text-zinc-200"
              }`}
            >
              {conv.model === "deepseek-reasoner" ? (
                <Brain className="h-4 w-4 shrink-0 text-fuchsia-400" />
              ) : (
                <MessageSquare className="h-4 w-4 shrink-0 text-pink-400" />
              )}
              <span className="flex-1 truncate">{conv.title}</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(conv.id);
                }}
                className="shrink-0 rounded-lg p-1 text-zinc-600 opacity-0 transition-all hover:bg-white/10 hover:text-red-400 group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Bottom glow */}
        <div className="h-px bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />
      </aside>
    </>
  );
}
