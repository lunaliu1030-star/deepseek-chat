"use client";

import { useState } from "react";
import { useChat } from "@/hooks/useChat";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import ChatWindow from "@/components/chat/ChatWindow";
import ParticleBackground from "@/components/shared/ParticleBackground";

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const chat = useChat();

  return (
    <div className="flex h-dvh overflow-hidden bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-zinc-900 dark:via-zinc-900 dark:to-[#1a0a12]">
      <ParticleBackground />

      <Sidebar
        conversations={chat.conversations}
        currentConvId={chat.currentConvId}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onSelect={chat.switchConversation}
        onCreate={chat.createConversation}
        onDelete={chat.deleteConversation}
      />

      <main className="relative z-10 flex flex-1 flex-col overflow-hidden">
        <Header
          title={chat.currentConversation?.title ?? "DeepSeek Chat"}
          currentModel={chat.currentModel}
          onModelChange={chat.setModel}
          onToggleSidebar={() => setSidebarOpen(true)}
        />

        <ChatWindow
          messages={chat.currentMessages}
          isLoading={chat.isLoading}
          isStreaming={chat.isStreaming}
          error={chat.error}
          onSend={chat.sendMessage}
          onStop={chat.stopGenerating}
          onRegenerate={chat.regenerate}
        />
      </main>
    </div>
  );
}
