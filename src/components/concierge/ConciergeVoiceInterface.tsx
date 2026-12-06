"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mic, MicOff, PhoneCall, PhoneOff, Volume2, AlertTriangle, Loader2 } from "lucide-react";
import { useVoiceConcierge } from "@/components/concierge/VoiceProviderContext";

const QUICK_PROMPTS = [
  "Mistwood Canopy Treehouse",
  "The Spice Table Dining",
  "Plantation Trails & Safari",
  "Check-in & Rates",
];

export function ConciergeVoiceInterface() {
  const {
    state,
    startConversation,
    stopConversation,
    toggleMute,
    sendTextMessage,
    clearError,
  } = useVoiceConcierge();
  const shouldReduceMotion = useReducedMotion();

  const isConnected = state.connectionStatus === "connected";
  const isConnecting =
    state.connectionStatus === "connecting" ||
    state.connectionStatus === "reconnecting";
  const isActive = isConnected || isConnecting;

  const providerLabel =
    state.selectedProvider === "vapi" ? "Vapi Voice Agent" : "LiveKit (Carmelia_AI)";

  const statusLabel = (() => {
    if (state.connectionStatus === "connecting") return "Connecting...";
    if (state.connectionStatus === "reconnecting") return "Reconnecting...";
    if (state.connectionStatus === "error") return "Connection Error";
    if (!isConnected) return "Ready · Tap Start to Speak";
    if (state.isMuted) return "Microphone Muted";
    if (state.conversationStatus === "speaking") return "Assistant Speaking";
    if (state.conversationStatus === "processing") return "Thinking...";
    return "Listening...";
  })();

  return (
    <div className="rounded-sm border border-line-subtle bg-surface-card/90 p-5 sm:p-6 backdrop-blur-md space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
            <Volume2 className="h-3.5 w-3.5" />
            <span>{providerLabel}</span>
          </div>
          <h3 className="font-serif text-2xl text-ink-primary">
            {isConnected ? "Live Voice Session" : "Speak with Carmelia AI"}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isConnected && (
            <button
              type="button"
              onClick={() => void toggleMute()}
              aria-pressed={state.isMuted}
              aria-label={state.isMuted ? "Unmute microphone" : "Mute microphone"}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender ${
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

          {isActive ? (
            <button
              type="button"
              onClick={() => void stopConversation()}
              aria-label="End voice conversation"
              className="inline-flex items-center gap-2 rounded-full bg-red-600/90 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
            >
              <PhoneOff className="h-3.5 w-3.5" />
              <span>End Call</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!state.availability[state.selectedProvider]}
              onClick={() => void startConversation()}
              aria-label="Start voice conversation"
              className="inline-flex items-center gap-2 rounded-full bg-brand-purple px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2EFE8] shadow-[0_0_24px_rgba(118,82,165,0.45)] transition-all hover:bg-brand-lavender hover:text-[#0B0D0C] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
            >
              {isConnecting ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <PhoneCall className="h-3.5 w-3.5" />
              )}
              <span>Start Voice Call</span>
            </button>
          )}
        </div>
      </div>

      {/* Error Feedback Banner */}
      {state.error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-sm border border-red-400/40 bg-red-950/35 px-4 py-3 text-xs text-red-200"
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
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

      {/* Audio State Visualizer */}
      <div className="flex items-center justify-between gap-4 rounded-sm border border-line-subtle bg-surface-base/60 px-4 py-3">
        <div className="flex items-center gap-1.5 h-6" aria-hidden="true">
          {Array.from({ length: 16 }).map((_, i) => {
            const animateBars =
              isConnected &&
              !state.isMuted &&
              !shouldReduceMotion &&
              (state.conversationStatus === "speaking" ||
                state.conversationStatus === "listening");

            return (
              <motion.span
                key={i}
                animate={
                  animateBars
                    ? {
                        scaleY: [
                          0.25,
                          (state.conversationStatus === "speaking" ? 0.55 : 0.35) +
                            ((i * 19) % 7) * 0.08,
                          0.25,
                        ],
                      }
                    : { scaleY: 0.22 }
                }
                transition={
                  animateBars
                    ? {
                        duration: 0.75 + (i % 4) * 0.14,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : { duration: 0.2 }
                }
                style={{ height: "100%", originY: 0.5 }}
                className={`w-1 rounded-full transition-colors ${
                  state.conversationStatus === "speaking"
                    ? "bg-brand-lavender"
                    : isConnected && !state.isMuted
                    ? "bg-moss"
                    : "bg-ink-muted/35"
                }`}
              />
            );
          })}
        </div>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted">
          {statusLabel}
        </span>
      </div>

      {/* Topic Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => void sendTextMessage(prompt)}
            className="rounded-full border border-line-subtle bg-surface-elevated/70 px-3.5 py-1.5 text-[11px] text-ink-secondary transition-colors hover:border-brand-lavender hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
