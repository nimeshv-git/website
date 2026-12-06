"use client";

import React, { lazy, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ConciergeModeToggle } from "@/components/concierge/ConciergeModeToggle";
import { ConciergeVoiceInterface } from "@/components/concierge/ConciergeVoiceInterface";
import { ConciergeChatInterface } from "@/components/concierge/ConciergeChatInterface";
import { useVoiceConcierge } from "@/components/concierge/VoiceProviderContext";

const ConciergeAvatarPanel = lazy(() =>
  import("@/components/concierge/ConciergeAvatarPanel").then((mod) => ({
    default: mod.ConciergeAvatarPanel,
  }))
);

export function AIConciergeSection() {
  const { state, toggleAvatar } = useVoiceConcierge();

  return (
    <section
      id="ai-concierge"
      aria-label="10xResort.Ai Virtual Concierge"
      className="relative scroll-mt-24 overflow-hidden bg-surface-elevated py-24 text-ink-primary md:py-32"
    >
      <TopographicBackdrop />

      <div className="container-fluid-luxury relative z-10 space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <ScrollReveal variant="fadeUp" className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
              Interactive Concierge
            </p>
            <h2 className="heading-editorial font-serif text-ink-primary">
              Meet Your{" "}
              <span className="italic text-brand-lavender">AI Concierge</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal variant="fadeUp" delay={0.08}>
            <ConciergeModeToggle
              avatarEnabled={state.avatarEnabled}
              onToggle={() => void toggleAvatar()}
            />
          </ScrollReveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {state.avatarEnabled && (
              <div className="lg:col-span-5">
                <Suspense fallback={null}>
                  <ConciergeAvatarPanel />
                </Suspense>
              </div>
            )}
          </AnimatePresence>

          <div
            className={`space-y-6 ${
              state.avatarEnabled
                ? "lg:col-span-7"
                : "lg:col-span-12 grid gap-6 lg:grid-cols-12 lg:space-y-0"
            }`}
          >
            <div className={state.avatarEnabled ? "" : "lg:col-span-5"}>
              <ConciergeVoiceInterface />
            </div>
            <div className={state.avatarEnabled ? "" : "lg:col-span-7"}>
              <ConciergeChatInterface />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
