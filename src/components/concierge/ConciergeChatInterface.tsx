"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, MessageCircle } from "lucide-react";
import { useVoiceConcierge } from "@/components/concierge/VoiceProviderContext";

export function ConciergeChatInterface() {
  const { state, sendTextMessage } = useVoiceConcierge();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isNearBottomRef = useRef(true);
  const shouldReduceMotion = useReducedMotion();

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    isNearBottomRef.current =
      el.scrollHeight - el.scrollTop - el.clientHeight < 64;
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el && isNearBottomRef.current) {
      el.scrollTop = el.scrollHeight;
    }
  }, [state.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    void sendTextMessage(trimmed);
    setInput("");
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 rounded-sm border border-line-subtle bg-surface-card/90 p-4 sm:p-5 backdrop-blur-md">
      <div className="shrink-0 flex items-center justify-between border-b border-line-subtle pb-3">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Live Transcript &amp; Chat</span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
          {state.activeProvider
            ? `${state.activeProvider.toUpperCase()} Active`
            : `${state.selectedProvider.toUpperCase()} Selected`}
        </span>
      </div>

      {/* Chat & Transcription Thread (Primary & Only Scrollable Region) */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        aria-live="polite"
        className="min-h-0 flex-1 space-y-3 overflow-y-auto overflow-x-hidden pr-1.5 [scrollbar-width:thin] [scrollbar-color:rgba(155,126,216,0.35)_transparent]"
      >
        {state.messages.map((msg) => {
          const content = (
            <div
              className={`max-w-[85%] break-words rounded-sm px-4 py-2.5 text-xs sm:text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-brand-purple text-[#F2EFE8]"
                  : msg.role === "system"
                  ? "border border-brand-lavender/30 bg-surface-elevated/70 text-ink-muted italic"
                  : "border border-line-subtle bg-surface-elevated text-ink-primary"
              } ${!msg.isFinal ? "opacity-80 italic" : ""}`}
            >
              <span>{msg.text}</span>
              {msg.interrupted && (
                <span className="ml-2 text-[10px] uppercase tracking-wider text-brand-lavender/80">
                  (interrupted)
                </span>
              )}
            </div>
          );

          return (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {shouldReduceMotion || !msg.isFinal ? (
                content
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="flex w-full justify-inherit"
                  style={{
                    justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
                  }}
                >
                  {content}
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Chat Input Form (Anchored at Bottom) */}
      <form onSubmit={handleSubmit} className="shrink-0 flex items-center gap-2.5 pt-1">
        <label htmlFor="concierge-chat-input" className="sr-only">
          Message Carmelia AI Concierge
        </label>
        <input
          id="concierge-chat-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Speak or type a message during an active call..."
          className="flex-1 rounded-full border border-line-subtle bg-surface-base px-4 py-2.5 text-xs sm:text-sm text-ink-primary placeholder:text-ink-muted/70 focus:border-brand-lavender focus:outline-none focus:ring-1 focus:ring-brand-lavender"
        />
        <button
          type="submit"
          aria-label="Send message to AI Concierge"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-primary text-surface-base transition-colors hover:bg-brand-lavender hover:text-[#0B0D0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
