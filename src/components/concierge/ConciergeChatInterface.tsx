"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, Mic, MicOff, PhoneOff, AlertTriangle, Loader2 } from "lucide-react";
import { useVoiceConcierge } from "@/components/concierge/VoiceProviderContext";

export function ConciergeChatInterface() {
  const {
    state,
    startConversation,
    stopConversation,
    toggleMute,
    sendTextMessage,
    clearError,
  } = useVoiceConcierge();

  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isNearBottomRef = useRef(true);
  const shouldReduceMotion = useReducedMotion();

  const isConnected = state.connectionStatus === "connected";
  const isConnecting =
    state.connectionStatus === "connecting" ||
    state.connectionStatus === "reconnecting";
  const isActive = isConnected || isConnecting;
  const isConfigured = state.availability[state.selectedProvider];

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
  }, [state.messages, state.conversationStatus]);

  const adjustTextareaHeight = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  };

  const submitMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    void sendTextMessage(trimmed);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMessage();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitMessage();
    }
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Compact Error Notice */}
      {state.error && (
        <div
          role="alert"
          className="mx-3 mt-3 shrink-0 flex items-start justify-between gap-2 rounded-md border border-red-400/40 bg-red-950/35 px-3 py-2 text-xs text-red-200"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-300" />
            <span>{state.error}</span>
          </div>
          <button
            type="button"
            onClick={clearError}
            className="shrink-0 text-[10px] font-semibold uppercase tracking-wider underline hover:text-white"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Conversation Transcript (Only Vertically Scrollable Region) */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        aria-live="polite"
        className="flex min-h-0 flex-1 flex-col space-y-3.5 overflow-y-auto overflow-x-hidden px-4 py-4 [scrollbar-width:thin] [scrollbar-color:rgba(229,180,91,0.35)_transparent]"
      >
        {state.messages.length === 0 && state.conversationStatus !== "processing" ? (
          <div className="flex flex-1 items-center justify-center px-4 text-center">
            <p className="text-sm font-medium tracking-wide text-ink-muted">
              Click to talk to AI Concierge
            </p>
          </div>
        ) : (
          state.messages.map((msg) => {
            const isUser = msg.role === "user";
            const isSystem = msg.role === "system";

            const bubble = (
              <div
                className={`max-w-[85%] break-words rounded-lg px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                  isUser
                    ? "bg-brand-purple text-[#101915] font-medium"
                    : isSystem
                    ? "border border-brand-lavender/25 bg-surface-card/70 text-ink-muted italic"
                    : "border border-line-subtle bg-surface-card text-ink-primary"
                } ${!msg.isFinal ? "opacity-80 italic" : ""}`}
              >
                <span>{msg.text}</span>
                {msg.interrupted && (
                  <span className="ml-1.5 text-[10px] uppercase tracking-wider opacity-75">
                    (interrupted)
                  </span>
                )}
              </div>
            );

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
              >
                {!isUser && !isSystem && (
                  <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    10xResort.Ai
                  </span>
                )}
                {shouldReduceMotion || !msg.isFinal ? (
                  bubble
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {bubble}
                  </motion.div>
                )}
              </div>
            );
          })
        )}

        {/* Subtle Thinking Indicator */}
        {state.conversationStatus === "processing" && (
          <div className="flex flex-col items-start">
            <span className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
              10xResort.Ai
            </span>
            <div className="inline-flex items-center gap-1.5 rounded-lg border border-line-subtle bg-surface-card px-3.5 py-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lavender animate-bounce [animation-delay:0ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lavender animate-bounce [animation-delay:150ms]" />
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lavender animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}
      </div>

      {/* Anchored Bottom Composer & Voice Action */}
      <div className="shrink-0 border-t border-line-subtle bg-surface-card/75 p-3 space-y-2.5">
        <form onSubmit={handleSubmit} className="flex items-end gap-2">
          <label htmlFor="concierge-chat-input" className="sr-only">
            Message 10xResort.Ai Concierge
          </label>
          <textarea
            ref={textareaRef}
            id="concierge-chat-input"
            rows={1}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              adjustTextareaHeight();
            }}
            onKeyDown={handleKeyDown}
            placeholder="Message 10xResort.Ai..."
            className="max-h-24 min-h-[38px] flex-1 resize-none rounded-full border border-line-subtle bg-surface-base px-4 py-2 text-xs sm:text-sm text-ink-primary placeholder:text-ink-muted/70 focus:border-brand-lavender focus:outline-none focus:ring-1 focus:ring-brand-lavender"
          />
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-primary text-surface-base transition-colors hover:bg-brand-lavender hover:text-[#101915] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

        {/* Restrained Voice Call Control */}
        {isActive ? (
          <div className="flex items-center gap-2">
            {isConnected && (
              <button
                type="button"
                onClick={() => void toggleMute()}
                aria-pressed={state.isMuted}
                aria-label={state.isMuted ? "Unmute microphone" : "Mute microphone"}
                className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender ${
                  state.isMuted
                    ? "border-amber-500/60 bg-amber-500/15 text-amber-300"
                    : "border-line-subtle bg-surface-elevated text-ink-primary hover:border-brand-lavender"
                }`}
              >
                {state.isMuted ? (
                  <>
                    <MicOff className="h-3.5 w-3.5" />
                    <span>Unmute</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-3.5 w-3.5" />
                    <span>Mute</span>
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => void stopConversation()}
              aria-label="End voice conversation"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-red-600/90 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
            >
              {isConnecting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <PhoneOff className="h-3.5 w-3.5" />
              )}
              <span>{isConnecting ? "Cancel" : "End Call"}</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={state.availabilityLoaded && !isConfigured}
            onClick={() => void startConversation()}
            aria-label="Talk to 10xResort.Ai"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-lavender px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101915] shadow-[0_6px_20px_rgba(201,138,53,0.28)] transition-colors hover:bg-[#F3D99B] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
          >
            <Mic className="h-3.5 w-3.5" />
            <span>
              {state.availabilityLoaded && !isConfigured
                ? "Voice Setup Required"
                : "Talk to 10xResort.Ai"}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
