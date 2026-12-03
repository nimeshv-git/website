"use client";

import React, { useState, lazy, Suspense, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ConciergeModeToggle } from "@/components/concierge/ConciergeModeToggle";
import { ConciergeVoiceInterface } from "@/components/concierge/ConciergeVoiceInterface";
import {
  ConciergeChatInterface,
  type ChatMessage,
} from "@/components/concierge/ConciergeChatInterface";

// Isolated & lazy-loaded so zero avatar bundle/DOM renders while disabled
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

export function AIConciergeSection() {
  // Default state: avatar disabled (Voice + Chat Mode)
  const [avatarEnabled, setAvatarEnabled] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);

  const handleToggle = useCallback(() => {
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
    <section
      id="ai-concierge"
      aria-label="10xResort.Ai Virtual Concierge"
      className="relative scroll-mt-24 overflow-hidden bg-surface-elevated py-24 text-ink-primary md:py-32"
    >
      <TopographicBackdrop />

      <div className="container-fluid-luxury relative z-10 space-y-12">
        {/* Header & Avatar Mode Toggle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal variant="fadeUp" className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
              Interactive Concierge · Frontend Template
            </p>
            <h2 className="heading-editorial font-serif text-ink-primary">
              Meet Your{" "}
              <span className="italic text-brand-lavender">AI Concierge</span>
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
              Explore accommodations, dining, and highland experiences via Voice
              + Chat, or activate the optional Virtual Avatar stage.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.08}>
            <ConciergeModeToggle
              avatarEnabled={avatarEnabled}
              onToggle={handleToggle}
            />
          </ScrollReveal>
        </div>

        {/* Adaptive Presentation Grid */}
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8 items-stretch">
          {/* Optional Avatar Panel (Desktop Side-by-Side / Mobile Top Collapsible) */}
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

          {/* Voice + Chat Experience (Balanced both with and without Avatar) */}
          <div
            className={`space-y-6 ${
              avatarEnabled
                ? "lg:col-span-7"
                : "lg:col-span-12 grid gap-6 lg:grid-cols-12 lg:space-y-0"
            }`}
          >
            <div className={avatarEnabled ? "" : "lg:col-span-5"}>
              <ConciergeVoiceInterface onPromptSelect={handleSendMessage} />
            </div>

            <div className={avatarEnabled ? "" : "lg:col-span-7"}>
              <ConciergeChatInterface
                messages={messages}
                onSendMessage={handleSendMessage}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
