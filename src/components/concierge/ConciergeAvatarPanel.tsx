"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, EyeOff, Eye, Radio } from "lucide-react";
import { CINEMATIC_EASE, LUXURY_EASE } from "@/lib/motion";

/**
 * Future Beyond Presence SDK Integration Contract.
 * Connect WebRTC/LiveKit video track attachment to `videoMountRef`
 * and bind lifecycle callbacks when integrating Beyond Presence.
 */
export interface BeyondPresenceIntegrationProps {
  sessionId?: string;
  onStreamReady?: (mountEl: HTMLDivElement | null) => void;
}

interface ConciergeAvatarPanelProps extends BeyondPresenceIntegrationProps {
  onClose?: () => void;
}

export function ConciergeAvatarPanel({
  onStreamReady,
}: ConciergeAvatarPanelProps) {
  const videoMountRef = useRef<HTMLDivElement>(null);
  const [introducing, setIntroducing] = useState(true);
  const [collapsedMobile, setCollapsedMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Trigger WOW / Hype intro reveal sequence on mount, then settle into idle stage
  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setTimeout(() => setIntroducing(false), 1500);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  const showIntro = introducing && !shouldReduceMotion;

  // Expose isolated mount container ref for future Beyond Presence SDK
  useEffect(() => {
    onStreamReady?.(videoMountRef.current);
  }, [onStreamReady]);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
      className="violet-card-hover relative flex flex-col justify-between overflow-hidden rounded-sm bg-surface-card p-5 sm:p-6 backdrop-blur-xl"
    >
      {/* Ambient Violet & Forest Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, var(--mist-violet), transparent 65%), radial-gradient(circle at 20% 85%, var(--mist-forest), transparent 60%)",
        }}
      />

      {/* Top Status & Mobile Collapse Control */}
      <div className="relative z-20 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-lavender/35 bg-surface-elevated/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
          <Radio className="h-3 w-3 animate-pulse" />
          <span>Avatar Experience</span>
        </div>

        <button
          type="button"
          onClick={() => setCollapsedMobile((prev) => !prev)}
          aria-expanded={!collapsedMobile}
          className="inline-flex md:hidden items-center gap-1.5 rounded-full border border-line-subtle bg-surface-elevated/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-secondary hover:text-ink-primary"
        >
          {collapsedMobile ? (
            <>
              <Eye className="h-3 w-3" />
              <span>Show</span>
            </>
          ) : (
            <>
              <EyeOff className="h-3 w-3" />
              <span>Hide</span>
            </>
          )}
        </button>
      </div>

      {/* Avatar Presentation Stage (Collapsible on Mobile) */}
      <div
        className={`relative z-10 mt-5 transition-all duration-300 ${
          collapsedMobile ? "hidden md:block" : "block"
        }`}
      >
        <div
          ref={videoMountRef}
          data-beyond-presence-mount="true"
          className="relative flex aspect-[4/5] max-h-[420px] w-full flex-col items-center justify-center overflow-hidden rounded-sm border border-brand-lavender/30 bg-surface-base/75"
        >
          {/* WOW Intro Sequence Overlay (1.5s) */}
          <AnimatePresence>
            {showIntro && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
                className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-surface-base/90 backdrop-blur-md"
              >
                {/* Expanding Orbital Ring */}
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.4, 1.35, 1.6], opacity: [0, 0.9, 0] }}
                  transition={{ duration: 1.35, ease: LUXURY_EASE }}
                  className="absolute h-44 w-44 rounded-full border border-brand-lavender"
                />
                {/* Vertical Holographic Light Sweep */}
                <motion.div
                  initial={{ y: "-100%" }}
                  animate={{ y: "180%" }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                  className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-brand-lavender/30 to-transparent blur-md"
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-lavender"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Awakening Virtual Concierge</span>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Subtle Idle Visualizer & Future Video Stream Placeholder */}
          <div className="relative flex flex-col items-center justify-center px-6 text-center space-y-5">
            <div className="relative flex h-32 w-32 items-center justify-center">
              {!shouldReduceMotion && (
                <>
                  <motion.span
                    animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.12, 0.35] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full border border-brand-lavender/45"
                  />
                  <motion.span
                    animate={{ scale: [1.08, 0.95, 1.08], opacity: [0.25, 0.55, 0.25] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-3 rounded-full bg-brand-purple/20 blur-md"
                  />
                </>
              )}

              <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-brand-lavender/60 bg-surface-elevated shadow-[0_0_32px_rgba(118,82,165,0.45)]">
                <Sparkles className="h-7 w-7 text-brand-lavender" />
              </div>
            </div>

            <div className="space-y-2 max-w-xs">
              <p className="font-serif text-2xl text-ink-primary">
                Virtual Receptionist Stage
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                Frontend presentation frame prepared for future Beyond Presence
                real-time video streaming.
              </p>
            </div>

            {/* Subtle Ambient Audio Bars */}
            <div className="flex items-end gap-1.5 h-6" aria-hidden="true">
              {[0.4, 0.85, 0.6, 1, 0.55, 0.75, 0.4].map((h, i) => (
                <motion.span
                  key={i}
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : { scaleY: [h, 0.3, Math.min(h + 0.2, 1), h] }
                  }
                  transition={{
                    duration: 1.6 + i * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ height: "100%", originY: 1 }}
                  className="w-1 rounded-full bg-gradient-to-t from-brand-purple to-brand-lavender/80"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Integration Note */}
      <div
        className={`relative z-10 mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-ink-muted ${
          collapsedMobile ? "hidden md:flex" : "flex"
        }`}
      >
        <span>Beyond Presence Ready</span>
        <span className="text-brand-lavender">Frontend Preview</span>
      </div>
    </motion.div>
  );
}
