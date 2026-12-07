"use client";

import React, { useState, useEffect, lazy, Suspense } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { MessageSquare, X, Sparkles, Settings, UserRound, RotateCcw } from "lucide-react";
import { CINEMATIC_EASE } from "@/lib/motion";
import { ConciergeChatInterface } from "@/components/concierge/ConciergeChatInterface";
import { useVoiceConcierge } from "@/components/concierge/VoiceProviderContext";

const ConciergeAvatarPanel = lazy(() =>
  import("@/components/concierge/ConciergeAvatarPanel").then((mod) => ({
    default: mod.ConciergeAvatarPanel,
  }))
);

export const OPEN_CONCIERGE_EVENT = "10xresort-open-concierge";

export function triggerOpenConcierge() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_CONCIERGE_EVENT));
  }
}

export function FloatingAIConcierge() {
  const [isOpen, setIsOpen] = useState(false);
  const { state, toggleAvatar, resetConversation } = useVoiceConcierge();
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

  const isConfigured = state.availability[state.selectedProvider];

  const statusInfo = (() => {
    if (state.connectionStatus === "connecting") {
      return { label: "Connecting...", dotClass: "bg-brand-lavender animate-pulse" };
    }
    if (state.connectionStatus === "reconnecting") {
      return { label: "Reconnecting...", dotClass: "bg-brand-lavender animate-pulse" };
    }
    if (state.connectionStatus === "error") {
      return { label: "Connection Issue", dotClass: "bg-red-400" };
    }
    if (state.connectionStatus === "connected") {
      if (state.isMuted) {
        return { label: "Microphone Muted", dotClass: "bg-amber-400" };
      }
      if (state.conversationStatus === "speaking") {
        return { label: "10xResort.Ai Speaking", dotClass: "bg-brand-lavender animate-pulse" };
      }
      if (state.conversationStatus === "processing") {
        return { label: "Thinking...", dotClass: "bg-brand-lavender animate-pulse" };
      }
      return { label: "Listening...", dotClass: "bg-emerald-400 animate-pulse" };
    }
    if (state.availabilityLoaded && !isConfigured) {
      return { label: "Setup Required", dotClass: "bg-ink-muted" };
    }
    return { label: "Voice Concierge Ready", dotClass: "bg-brand-lavender" };
  })();

  return (
    <>
      {/* Bottom-Right Floating Launcher */}
      <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close AI Concierge" : "Open AI Concierge"}
          className="violet-card-hover group relative flex items-center gap-3 rounded-full bg-surface-card px-4 py-3 sm:px-5 sm:py-3 text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-brand-purple text-[#101915] shadow-[0_0_18px_rgba(201,138,53,0.38)] transition-transform duration-300 group-hover:scale-105">
            {isOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {!isOpen && !shouldReduceMotion && (
              <span className="absolute inset-0 rounded-full border border-brand-lavender/60 animate-ping opacity-25" />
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

      {/* True Floating Bottom-Right Widget (Unblurred, Non-Obscuring) */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            role="dialog"
            aria-label="Carmelia Haven AI Concierge"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.97 }
            }
            transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
            className={`fixed z-[65] bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] left-2.5 right-2.5 sm:left-auto sm:bottom-24 sm:right-7 flex flex-col overflow-hidden rounded-xl border border-brand-lavender/30 bg-surface-elevated text-ink-primary shadow-[0_20px_56px_-14px_rgba(0,0,0,0.72)] transition-[width,max-width,height] duration-300 ${
              state.avatarEnabled
                ? "h-[min(calc(100dvh-6.75rem),640px)] max-h-[calc(100dvh-6.75rem)] sm:h-[min(calc(100dvh-7.5rem),640px)] sm:max-h-[calc(100dvh-7.5rem)] sm:w-[min(92vw,840px)]"
                : "h-[min(calc(100dvh-6.75rem),620px)] max-h-[calc(100dvh-6.75rem)] sm:h-[min(calc(100dvh-7.5rem),620px)] sm:max-h-[calc(100dvh-7.5rem)] sm:w-[440px]"
            }`}
          >
            {/* Compact Fixed Header */}
            <header className="shrink-0 flex items-center justify-between gap-2 border-b border-line-subtle bg-surface-card/70 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-lavender/45 bg-surface-base text-brand-lavender">
                  <UserRound className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="whitespace-nowrap font-serif text-base sm:text-lg leading-tight text-ink-primary">
                    AI Concierge
                  </h2>
                  <div className="flex items-center gap-1.5 text-[11px] text-ink-muted">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusInfo.dotClass}`} />
                    <span className="truncate">{statusInfo.label}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  role="switch"
                  aria-checked={state.avatarEnabled}
                  aria-label={
                    state.avatarEnabled
                      ? "Disable virtual avatar"
                      : "Enable virtual avatar"
                  }
                  title={state.avatarEnabled ? "Avatar On" : "Avatar Off"}
                  onClick={() => void toggleAvatar()}
                  className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender ${
                    state.avatarEnabled
                      ? "border-brand-lavender bg-brand-purple text-[#101915]"
                      : "border-line-subtle bg-surface-card text-ink-secondary hover:border-brand-lavender hover:text-ink-primary"
                  }`}
                >
                  <UserRound className="h-3.5 w-3.5" />
                  <span>Avatar</span>
                </button>

                <button
                  type="button"
                  onClick={() => void resetConversation()}
                  aria-label="Reset conversation"
                  title="Reset Conversation"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-subtle bg-surface-card text-ink-secondary transition-colors hover:border-brand-lavender hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                <Link
                  href="/settings"
                  onClick={() => setIsOpen(false)}
                  aria-label="Concierge Settings"
                  title="Concierge Settings"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-subtle bg-surface-card text-ink-secondary transition-colors hover:border-brand-lavender hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
                >
                  <Settings className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Concierge"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-subtle bg-surface-card text-ink-secondary transition-colors hover:border-brand-lavender hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </header>

            {/* Widget Body */}
            <div className="flex min-h-0 flex-1 flex-col">
              {state.avatarEnabled ? (
                <div className="grid min-h-0 flex-1 gap-3 p-3 md:grid-cols-12 md:grid-rows-1">
                  <div className="min-h-0 md:col-span-5">
                    <Suspense
                      fallback={
                        <div className="flex h-44 md:h-full w-full items-center justify-center rounded-lg border border-line-subtle bg-surface-card text-[10px] uppercase tracking-[0.2em] text-brand-lavender">
                          Preparing Avatar...
                        </div>
                      }
                    >
                      <ConciergeAvatarPanel />
                    </Suspense>
                  </div>
                  <div className="flex min-h-0 flex-col md:col-span-7">
                    <ConciergeChatInterface />
                  </div>
                </div>
              ) : (
                <ConciergeChatInterface />
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
