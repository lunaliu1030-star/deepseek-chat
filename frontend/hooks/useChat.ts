"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type { Conversation, Message, ModelType, ChatStatus } from "@/lib/types";
import {
  fetchConversations,
  fetchConversation,
  deleteConversation as apiDeleteConversation,
  streamChat,
  type ChatSSEEvent,
} from "@/lib/api";

export function useChat() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConvId, setCurrentConvId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentModel, setCurrentModel] = useState<ModelType>("deepseek-chat");
  const [status, setStatus] = useState<ChatStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const lastUserMsgRef = useRef<string>("");

  useEffect(() => {
    fetchConversations()
      .then(setConversations)
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!currentConvId) {
      setMessages([]);
      return;
    }
    fetchConversation(currentConvId)
      .then((data) => setMessages(data.messages))
      .catch(() => setMessages([]));
  }, [currentConvId]);

  const currentConversation = conversations.find((c) => c.id === currentConvId) ?? null;
  const enableThinking = currentModel === "deepseek-reasoner";

  const createConversation = useCallback(() => {
    setCurrentConvId(null);
    setMessages([]);
    setError(null);
  }, []);

  const switchConversation = useCallback((id: string) => {
    setCurrentConvId(id);
    setError(null);
  }, []);

  const deleteConversation = useCallback(
    async (id: string) => {
      try {
        await apiDeleteConversation(id);
        setConversations((prev) => prev.filter((c) => c.id !== id));
        if (currentConvId === id) {
          setCurrentConvId(null);
          setMessages([]);
        }
      } catch {
        // silently ignore
      }
    },
    [currentConvId],
  );

  const sendMessage = useCallback(
    async (content: string) => {
      if (status === "streaming" || status === "sending") return;

      lastUserMsgRef.current = content;
      setStatus("sending");
      setError(null);

      const tempUserMsg: Message = {
        id: `temp-user-${Date.now()}`,
        role: "user",
        content,
        created_at: new Date().toISOString(),
      };

      const tempAssistantMsg: Message = {
        id: `temp-assistant-${Date.now()}`,
        role: "assistant",
        content: "",
        reasoning_content: "",
        model: "deepseek-chat",
        created_at: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, tempUserMsg, tempAssistantMsg]);
      setStatus("streaming");

      const abortController = new AbortController();
      abortRef.current = abortController;

      let receivedConvId = currentConvId;

      try {
        await streamChat(
          content,
          currentConvId,
          enableThinking,
          (event: ChatSSEEvent) => {
            switch (event.type) {
              case "reasoning":
                setMessages((prev) => {
                  const updated = [...prev];
                  const last = { ...updated[updated.length - 1] };
                  last.reasoning_content = (last.reasoning_content || "") + (event.content || "");
                  updated[updated.length - 1] = last;
                  return updated;
                });
                break;

              case "content":
                setMessages((prev) => {
                  const updated = [...prev];
                  const last = { ...updated[updated.length - 1] };
                  last.content = last.content + (event.content || "");
                  updated[updated.length - 1] = last;
                  return updated;
                });
                break;

              case "title":
                if (receivedConvId) {
                  setConversations((prev) =>
                    prev.map((c) =>
                      c.id === receivedConvId
                        ? { ...c, title: event.content || c.title }
                        : c,
                    ),
                  );
                }
                break;

              case "done":
                if (event.conversation_id) {
                  receivedConvId = event.conversation_id;
                  if (!currentConvId) {
                    setCurrentConvId(event.conversation_id);
                    fetchConversations()
                      .then(setConversations)
                      .catch(() => {});
                  }
                }
                break;

              case "error":
                setError(event.content || "未知错误");
                break;
            }
          },
          abortController.signal,
        );

        if (!error) setStatus("idle");
      } catch (err) {
        if ((err as Error).name === "AbortError") {
          setStatus("idle");
        } else {
          setError("网络连接失败，请检查后端服务");
          setStatus("error");
        }
      } finally {
        abortRef.current = null;
      }
    },
    [currentConvId, enableThinking, status, error],
  );

  const stopGenerating = useCallback(() => {
    abortRef.current?.abort();
    setStatus("idle");
  }, []);

  const regenerate = useCallback(async () => {
    if (!lastUserMsgRef.current || status === "streaming") return;

    // Remove last assistant message from UI
    setMessages((prev) => {
      const filtered = [...prev];
      if (filtered.length > 0 && filtered[filtered.length - 1].role === "assistant") {
        filtered.pop();
      }
      if (filtered.length > 0 && filtered[filtered.length - 1].role === "user") {
        filtered.pop();
      }
      return filtered;
    });

    setError(null);

    // Re-send
    await sendMessage(lastUserMsgRef.current);
  }, [sendMessage, status]);

  const setModel = useCallback((model: ModelType) => {
    setCurrentModel(model);
  }, []);

  return {
    conversations,
    currentConvId,
    currentMessages: messages,
    currentConversation,
    currentModel,
    status,
    error,
    isLoading: status === "streaming" || status === "sending",
    isStreaming: status === "streaming",
    sendMessage,
    createConversation,
    switchConversation,
    deleteConversation,
    stopGenerating,
    regenerate,
    setModel,
  };
}
