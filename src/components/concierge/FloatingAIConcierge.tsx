"use client";

import React, { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageSquare, X, Sparkles } from "lucide-react";
import { CINEMATIC_EASE, LUXURY_EASE } from "@/lib/motion";
import { ConciergeModeToggle } from "@/components/concierge/ConciergeModeToggle";
import { ConciergeVoiceInterface } from "@/components/concierge/ConciergeVoiceInterface";
import {
  ConciergeChatInterface,
  type ChatMessage,
} from "@/components/concierge/ConciergeChatInterface";

const ConciergeAvatarPanel = lazy(() =>
  import("@/components/concierge/ConciergeAvatarPanel").then((mod) => ({
    default: mod.ConciergeAvatarPanel,
  }))
);

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "concierge",
    text: "Welcome to 10xResort.Ai. Ask about our treehouse, pool villas, The Spice Table dining, or seasonal activities.",
  },
];

export const OPEN_CONCIERGE_EVENT = "10xresort-open-concierge";

export function triggerOpenConcierge() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_CONCIERGE_EVENT));
  }
}

export function FloatingAIConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const [avatarEnabled, setAvatarEnabled] = useState(false); // Default: disabled
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    window.addEventListener(OPEN_CONCIERGE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONCIERGE_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleToggleAvatar = useCallback(() => {
    setAvatarEnabled((prev) => !prev);
  }, []);

  const handleSendMessage = useCallback((text: string) => {
    const ts = Date.now();
    setMessages((prev) => [
      ...prev,
      { id: `guest-${ts}`, role: "guest", text },
      {
        id: `notice-${ts + 1}`,
        role: "notice",
        text: "Frontend template preview: Connect an AI concierge backend or Vapi/LiveKit agent to receive live replies.",
      },
    ]);
  }, []);

  return (
    <>
      {/* Bottom-Right Floating AI Concierge Bubble */}
      <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close AI Concierge" : "Open AI Concierge"}
          className="violet-card-hover group relative flex items-center gap-3 rounded-full bg-surface-card/95 px-4 py-3 sm:px-5 sm:py-3.5 text-ink-primary backdrop-blur-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brand-purple text-[#F2EFE8] shadow-[0_0_20px_rgba(118,82,165,0.5)] transition-transform duration-300 group-hover:scale-105">
            {isOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {!isOpen && !shouldReduceMotion && (
              <span className="absolute inset-0 rounded-full border border-brand-lavender/60 animate-ping opacity-30" />
            )}
          </span>
          <span className="hidden sm:flex flex-col items-start text-left pr-1">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
              10xResort.Ai
            </span>
            <span className="text-xs font-medium text-ink-primary">
              {isOpen ? "Close Concierge" : "AI Concierge"}
            </span>
          </span>
          <span className="sm:hidden flex items-center gap-1.5 text-xs font-medium text-ink-primary pr-1">
            <MessageSquare className="h-3.5 w-3.5 text-brand-lavender" />
            <span>{isOpen ? "Close" : "Concierge"}</span>
          </span>
        </button>
      </div>

      {/* Concierge Popup Modal / Floating Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="10xResort.Ai Virtual Concierge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[65] flex items-end justify-end bg-black/55 p-3 pb-20 sm:p-6 sm:pb-24 backdrop-blur-sm"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 24, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.97 }
              }
              transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className={`relative flex max-h-[82vh] w-full flex-col overflow-hidden rounded-sm border border-brand-lavender/35 bg-surface-elevated/98 text-ink-primary shadow-[0_32px_90px_-15px_rgba(0,0,0,0.75)] backdrop-blur-2xl transition-[max-width] duration-500 ${
                avatarEnabled ? "max-w-5xl" : "max-w-2xl"
              }`}
            >
              {/* Subtle Violet-Forest Atmospheric Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-65"
                style={{
                  background:
                    "radial-gradient(circle at 15% 15%, var(--mist-violet), transparent 55%), radial-gradient(circle at 85% 90%, var(--mist-forest), transparent 55%)",
                }}
              />

              {/* Popup Header */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
                    Interactive Concierge · Frontend Template
                  </p>
                  <h2 className="font-serif text-xl sm:text-2xl text-ink-primary">
                    10xResort.Ai Concierge
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <ConciergeModeToggle
                    avatarEnabled={avatarEnabled}
                    onToggle={handleToggleAvatar}
                  />
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close AI Concierge popup"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-subtle bg-surface-card text-ink-secondary transition-colors hover:border-brand-lavender hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Popup Body */}
              <div className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-6">
                <div className="grid gap-5 lg:grid-cols-12 items-stretch">
                  <AnimatePresence mode="popLayout">
                    {avatarEnabled && (
                      <div className="lg:col-span-5">
                        <Suspense
                          fallback={
                            <div className="flex aspect-[4/5] w-full items-center justify-center rounded-sm border border-line-subtle bg-surface-card text-xs uppercase tracking-[0.2em] text-brand-lavender">
                              Preparing Avatar Stage...
                            </div>
                          }
                        >
                          <ConciergeAvatarPanel />
                        </Suspense>
                      </div>
                    )}
                  </AnimatePresence>

                  <div
                    className={`space-y-5 ${
                      avatarEnabled ? "lg:col-span-7" : "lg:col-span-12"
                    }`}
                  >
                    <ConciergeVoiceInterface onPromptSelect={handleSendMessage} />
                    <ConciergeChatInterface
                      messages={messages}
                      onSendMessage={handleSendMessage}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
