"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, EyeOff, Eye, Radio, AlertCircle } from "lucide-react";
import { CINEMATIC_EASE, LUXURY_EASE } from "@/lib/motion";
import { useVoiceConcierge } from "@/components/concierge/VoiceProviderContext";

export function ConciergeAvatarPanel() {
  const { state, avatarVideoTrack } = useVoiceConcierge();
  const videoElRef = useRef<HTMLVideoElement>(null);
  const [introducing, setIntroducing] = useState(true);
  const [collapsedMobile, setCollapsedMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = setTimeout(() => setIntroducing(false), 1500);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  // Attach live Beyond Presence WebRTC video track when subscribed via LiveKit
  useEffect(() => {
    const videoEl = videoElRef.current;
    if (!videoEl) return;

    if (avatarVideoTrack) {
      const stream = new MediaStream([avatarVideoTrack]);
      videoEl.srcObject = stream;
      void videoEl.play().catch(() => {
        // Autoplay policy fallback handled silently
      });
    } else {
      videoEl.srcObject = null;
    }

    return () => {
      if (videoEl) {
        videoEl.srcObject = null;
      }
    };
  }, [avatarVideoTrack]);

  const showIntro = introducing && !shouldReduceMotion;
  const hasLiveVideo = Boolean(avatarVideoTrack);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
      className="violet-card-hover relative flex h-full flex-col justify-between overflow-hidden rounded-sm bg-surface-card p-5 sm:p-6 backdrop-blur-xl"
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
          <span>
            {hasLiveVideo
              ? "Beyond Presence Live"
              : state.avatarStatus === "connecting"
              ? "Connecting Avatar..."
              : "Avatar Experience"}
          </span>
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

      {/* Avatar Presentation Stage */}
      <div
        className={`relative z-10 mt-5 transition-all duration-300 ${
          collapsedMobile ? "hidden md:block" : "block"
        }`}
      >
        <div
          data-beyond-presence-mount="true"
          className="relative flex aspect-[4/5] max-h-[min(42dvh,380px)] w-full flex-col items-center justify-center overflow-hidden rounded-sm border border-brand-lavender/30 bg-surface-base/75"
        >
          {/* Live Beyond Presence Video Element */}
          <video
            ref={videoElRef}
            autoPlay
            playsInline
            muted={false}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              hasLiveVideo ? "opacity-100 z-10" : "opacity-0 pointer-events-none"
            }`}
          />

          {/* WOW Intro Sequence Overlay (1.5s) */}
          <AnimatePresence>
            {showIntro && (
              <motion.div
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
                className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center bg-surface-base/90 backdrop-blur-md"
              >
                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: [0.4, 1.35, 1.6], opacity: [0, 0.9, 0] }}
                  transition={{ duration: 1.35, ease: LUXURY_EASE }}
                  className="absolute h-44 w-44 rounded-full border border-brand-lavender"
                />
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

          {/* Boundary / Status View when video track is not yet streaming */}
          {!hasLiveVideo && (
            <div className="relative flex flex-col items-center justify-center px-6 text-center space-y-4">
              <div className="relative flex h-24 w-24 items-center justify-center">
                {!shouldReduceMotion && (
                  <motion.span
                    animate={{ scale: [1, 1.16, 1], opacity: [0.35, 0.12, 0.35] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 rounded-full border border-brand-lavender/45"
                  />
                )}
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-brand-lavender/60 bg-surface-elevated shadow-[0_0_28px_rgba(118,82,165,0.4)]">
                  {state.avatarError ? (
                    <AlertCircle className="h-6 w-6 text-amber-400" />
                  ) : (
                    <Sparkles className="h-6 w-6 text-brand-lavender" />
                  )}
                </div>
              </div>

              <div className="space-y-2 max-w-xs">
                <p className="font-serif text-xl text-ink-primary">
                  Beyond Presence Stage
                </p>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {state.avatarError
                    ? state.avatarError
                    : "Start a LiveKit voice call to attach the Beyond Presence avatar video stream."}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer Integration Note */}
      <div
        className={`relative z-10 mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-ink-muted ${
          collapsedMobile ? "hidden md:flex" : "flex"
        }`}
      >
        <span>Beyond Presence Layer</span>
        <span className="text-brand-lavender">
          {hasLiveVideo
            ? "Stream Active"
            : state.availability.beyondPresence
            ? "Configured"
            : "Setup Required"}
        </span>
      </div>
    </motion.div>
  );
}
