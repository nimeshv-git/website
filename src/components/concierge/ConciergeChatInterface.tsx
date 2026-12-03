"use client";

import React, { useState } from "react";
import { Send, MessageCircle } from "lucide-react";

export interface ChatMessage {
  id: string;
  role: "concierge" | "guest" | "notice";
  text: string;
}

interface ConciergeChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (text: string) => void;
}

export function ConciergeChatInterface({
  messages,
  onSendMessage,
}: ConciergeChatInterfaceProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col justify-between rounded-sm border border-line-subtle bg-surface-card/90 p-5 sm:p-6 backdrop-blur-md space-y-4">
      <div className="flex items-center justify-between border-b border-line-subtle pb-3">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Conversational Chat</span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
          Frontend UI Template
        </span>
      </div>

      {/* Chat Messages Thread */}
      <div
        aria-live="polite"
        className="max-h-64 min-h-[190px] space-y-3 overflow-y-auto pr-1"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.role === "guest" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] rounded-sm px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                msg.role === "guest"
                  ? "bg-brand-purple text-[#F2EFE8]"
                  : msg.role === "notice"
                  ? "border border-brand-lavender/30 bg-surface-elevated/70 text-ink-muted italic"
                  : "border border-line-subtle bg-surface-elevated text-ink-primary"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Chat Input Form */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2.5 pt-2">
        <label htmlFor="concierge-chat-input" className="sr-only">
          Ask 10xResort AI Concierge
        </label>
        <input
          id="concierge-chat-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about accommodations, dining, or experiences..."
          className="flex-1 rounded-full border border-line-subtle bg-surface-base px-4 py-2.5 text-xs sm:text-sm text-ink-primary placeholder:text-ink-muted/70 focus:border-brand-lavender focus:outline-none focus:ring-1 focus:ring-brand-lavender"
        />
        <button
          type="submit"
          aria-label="Send message to AI Concierge preview"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-primary text-surface-base transition-colors hover:bg-brand-lavender hover:text-[#0B0D0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
