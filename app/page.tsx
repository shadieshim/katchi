"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import AppHeader from "@/components/layout/AppHeader";
import MessageBubble from "@/components/chat/MessageBubble";
import ChatInput from "@/components/chat/ChatInput";
import { parseCoachNotes } from "@/lib/parseCoachNotes";
import type { Language, Message } from "@/lib/types";

const GREETINGS: Record<Language, string> = {
  korean:
    "안녕하세요! I'm your Katchi language coach. I'm here to help you practice Korean through natural conversation. What would you like to talk about today?",
  english:
    "Hello! I'm your Katchi language coach. I'm here to help you practice English through natural conversation. 무엇이든 물어보세요 — ask me anything!",
};

function makeId() {
  return Math.random().toString(36).slice(2);
}

function makeGreeting(targetLanguage: Language): Message {
  return {
    id: makeId(),
    role: "assistant",
    content: GREETINGS[targetLanguage],
    timestamp: new Date(),
  };
}

export default function ChatPage() {
  const [targetLanguage, setTargetLanguage] = useState<Language>("korean");
  const nativeLanguage: Language = targetLanguage === "korean" ? "english" : "korean";

  const [messages, setMessages] = useState<Message[]>(() => [
    makeGreeting("korean"),
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleToggleLanguage = useCallback(() => {
    setTargetLanguage((prev) => {
      const next = prev === "korean" ? "english" : "korean";
      setMessages([makeGreeting(next)]);
      return next;
    });
  }, []);

  const sendMessage = useCallback(
    async (content: string) => {
      if (isLoading) return;

      const userMsg: Message = {
        id: makeId(),
        role: "user",
        content,
        timestamp: new Date(),
      };

      const assistantId = makeId();
      const assistantMsg: Message = {
        id: assistantId,
        role: "assistant",
        content: "",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setIsLoading(true);
      setStreamingId(assistantId);

      try {
        const historyForApi = [...messages, userMsg].map((m) => ({
          role: m.role,
          content: m.content,
        }));

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: historyForApi,
            nativeLanguage,
            targetLanguage,
          }),
        });

        if (!response.ok || !response.body) {
          throw new Error(`Server error ${response.status}`);
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          fullContent += decoder.decode(value, { stream: true });
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: fullContent } : m
            )
          );
        }

        // Extract coach notes from the final content
        const { cleanContent, notes } = parseCoachNotes(fullContent);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content: cleanContent, notes }
              : m
          )
        );
      } catch (err) {
        console.error("Chat error:", err);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    "Something went wrong. Please check your connection and try again.",
                }
              : m
          )
        );
      } finally {
        setIsLoading(false);
        setStreamingId(null);
      }
    },
    [isLoading, messages, nativeLanguage, targetLanguage]
  );

  return (
    <div className="flex h-full flex-col bg-white sm:mx-auto sm:max-w-[393px] sm:shadow-xl">
      <AppHeader
        targetLanguage={targetLanguage}
        onToggleLanguage={handleToggleLanguage}
      />

      {/* Message thread */}
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            message={msg}
            isStreaming={msg.id === streamingId}
          />
        ))}
        <div ref={bottomRef} />
      </div>

      <ChatInput
        onSend={sendMessage}
        disabled={isLoading}
        placeholder={
          targetLanguage === "korean"
            ? "한국어로 말해보세요..."
            : "Write in English..."
        }
      />
    </div>
  );
}
