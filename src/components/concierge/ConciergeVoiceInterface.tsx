"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mic, MicOff, Volume2 } from "lucide-react";

const QUICK_PROMPTS = [
  "Mistwood Canopy Treehouse",
  "The Spice Table Dining",
  "Plantation Trails & Safari",
  "Check-in & Demo Rates",
];

interface ConciergeVoiceInterfaceProps {
  onPromptSelect?: (prompt: string) => void;
}

export function ConciergeVoiceInterface({
  onPromptSelect,
}: ConciergeVoiceInterfaceProps) {
  const [voiceActive, setVoiceActive] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="rounded-sm border border-line-subtle bg-surface-card/90 p-5 sm:p-6 backdrop-blur-md space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
            <Volume2 className="h-3.5 w-3.5" />
            <span>Voice Concierge UI</span>
          </div>
          <h3 className="font-serif text-2xl text-ink-primary">
            {voiceActive ? "Listening Ready (UI Preview)" : "Speak with 10xResort AI"}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setVoiceActive((v) => !v)}
          aria-pressed={voiceActive}
          aria-label={voiceActive ? "Stop voice preview" : "Start voice preview"}
          className={`group inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender ${
            voiceActive
              ? "bg-brand-purple text-[#F2EFE8] shadow-[0_0_24px_rgba(118,82,165,0.45)]"
              : "border border-line-subtle bg-surface-elevated text-ink-primary hover:border-brand-lavender hover:text-brand-lavender"
          }`}
        >
          {voiceActive ? (
            <>
              <MicOff className="h-4 w-4" />
              <span>End Voice Preview</span>
            </>
          ) : (
            <>
              <Mic className="h-4 w-4" />
              <span>Activate Voice UI</span>
            </>
          )}
        </button>
      </div>

      {/* Subtle Voice Visualizer */}
      <div className="flex items-center justify-between gap-4 rounded-sm border border-line-subtle bg-surface-base/60 px-4 py-3">
        <div className="flex items-center gap-1.5 h-6" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, i) => (
            <motion.span
              key={i}
              animate={
                voiceActive && !shouldReduceMotion
                  ? {
                      scaleY: [0.25, 0.4 + ((i * 19) % 7) * 0.1, 0.25],
                    }
                  : { scaleY: 0.22 }
              }
              transition={
                voiceActive && !shouldReduceMotion
                  ? {
                      duration: 0.9 + (i % 4) * 0.15,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
                  : { duration: 0.2 }
              }
              style={{ height: "100%", originY: 0.5 }}
              className={`w-1 rounded-full transition-colors ${
                voiceActive ? "bg-brand-lavender" : "bg-ink-muted/35"
              }`}
            />
          ))}
        </div>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted">
          {voiceActive ? "Frontend Voice UI Active" : "Idle · Tap to Preview"}
        </span>
      </div>

      {/* Topic Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onPromptSelect?.(prompt)}
            className="rounded-full border border-line-subtle bg-surface-elevated/70 px-3.5 py-1.5 text-[11px] text-ink-secondary transition-colors hover:border-brand-lavender hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
