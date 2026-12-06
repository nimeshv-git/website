"use client";

import React from "react";
import {
  CheckCircle2,
  Lock,
  AlertCircle,
  Mic,
  Radio,
  Sparkles,
} from "lucide-react";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { useVoiceConcierge } from "@/components/concierge/VoiceProviderContext";
import { triggerOpenConcierge } from "@/components/concierge/FloatingAIConcierge";
import { SWITCH_LOCKED_MESSAGE } from "@/lib/voice/stateMachine";
import type { VoiceProviderId } from "@/lib/voice/types";

const PROVIDER_CARDS: {
  id: VoiceProviderId;
  name: string;
  badge: string;
  description: string;
  envHint: string;
}[] = [
  {
    id: "vapi",
    name: "Vapi Voice Agent",
    badge: "Default Provider",
    description:
      "Low-latency WebRTC voice receptionist powered by the configured Vapi Dashboard assistant, voice, knowledge base, and tools.",
    envHint: "NEXT_PUBLIC_VAPI_PUBLIC_KEY & NEXT_PUBLIC_VAPI_ASSISTANT_ID",
  },
  {
    id: "livekit",
    name: "LiveKit Voice Agent",
    badge: "Multilingual + Tools",
    description:
      "Self-hosted / LiveKit Cloud Carmelia_AI agent with Sarvam STT/TTS, multilingual support (EN/HI/ML/TA/KN), and live room availability tools.",
    envHint: "LIVEKIT_URL, LIVEKIT_API_KEY & LIVEKIT_API_SECRET",
  },
];

export default function SettingsPage() {
  const { state, canSwitchProvider, selectProvider } = useVoiceConcierge();

  return (
    <div className="min-h-screen bg-surface-base text-ink-primary">
      {/* Header */}
      <section className="relative overflow-hidden pt-36 pb-14 md:pt-44 md:pb-16">
        <TopographicBackdrop />
        <div className="container-fluid-luxury relative z-10 max-w-5xl space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
            Concierge Preferences · Browser-Local
          </p>
          <h1 className="heading-display font-serif font-normal text-ink-primary">
            Voice &amp; Avatar{" "}
            <span className="italic text-brand-lavender">Settings</span>
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            Select which real-time voice engine powers your next conversation
            with the AI Concierge. Preferences are stored locally in this
            browser and do not synchronize across devices.
          </p>
        </div>
      </section>

      {/* Main Settings Cards */}
      <section className="relative bg-surface-elevated py-16 md:py-24">
        <div className="container-fluid-luxury max-w-5xl space-y-10">
          {/* Active Lock Banner */}
          {(!canSwitchProvider || state.switchBlockedReason) && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-sm border border-brand-lavender/45 bg-surface-card p-5 text-sm text-ink-primary shadow-md"
            >
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-brand-lavender" />
              <div className="space-y-1">
                <p className="font-semibold text-brand-lavender">
                  Provider Switching Locked
                </p>
                <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {state.switchBlockedReason || SWITCH_LOCKED_MESSAGE}
                </p>
              </div>
            </div>
          )}

          {/* Voice Agent Provider Selector */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-3xl text-ink-primary">
                  Voice Agent Provider
                </h2>
                <p className="text-xs text-ink-muted">
                  Only one voice engine may run at a time. Changing while idle
                  applies to your next conversation.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-full border border-line-subtle bg-surface-card px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em]">
                <Radio className="h-3.5 w-3.5 text-brand-lavender" />
                <span>
                  Active Session:{" "}
                  <strong className="text-brand-lavender">
                    {state.activeProvider
                      ? state.activeProvider === "vapi"
                        ? "Vapi"
                        : "LiveKit"
                      : "Idle"}
                  </strong>
                </span>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {PROVIDER_CARDS.map((card) => {
                const isSelected = state.selectedProvider === card.id;
                const isActive = state.activeProvider === card.id;
                const isConfigured = state.availability[card.id];
                const disabled = !canSwitchProvider || !isConfigured;

                return (
                  <button
                    key={card.id}
                    type="button"
                    disabled={disabled}
                    aria-pressed={isSelected}
                    onClick={() => void selectProvider(card.id)}
                    className={`violet-card-hover group relative flex flex-col justify-between rounded-sm p-6 sm:p-7 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender ${
                      isSelected
                        ? "border-brand-lavender bg-surface-card ring-1 ring-brand-lavender/60"
                        : "bg-surface-card/75"
                    } ${
                      disabled
                        ? "cursor-not-allowed opacity-75"
                        : "cursor-pointer"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                          <Mic className="h-3.5 w-3.5" />
                          <span>{card.badge}</span>
                        </span>

                        {isConfigured ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-moss/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-primary">
                            <CheckCircle2 className="h-3 w-3 text-moss" />
                            <span>Configured</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-amber-400">
                            <AlertCircle className="h-3 w-3" />
                            <span>Not Configured</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-serif text-2xl text-ink-primary">
                          {card.name}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                          {card.description}
                        </p>
                      </div>

                      {!isConfigured && state.availabilityLoaded && (
                        <p className="rounded-sm border border-line-subtle bg-surface-base/70 px-3 py-2 text-[11px] text-ink-muted">
                          Requires environment variables:{" "}
                          <code className="text-brand-lavender">
                            {card.envHint}
                          </code>
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-line-subtle pt-4 text-[11px] font-semibold uppercase tracking-[0.18em]">
                      <span
                        className={
                          isSelected ? "text-brand-lavender" : "text-ink-muted"
                        }
                      >
                        {isActive
                          ? "Connected Now"
                          : isSelected
                          ? "Selected for Next Call"
                          : isConfigured
                          ? "Select Provider"
                          : "Unavailable"}
                      </span>
                      {!canSwitchProvider && !isSelected && (
                        <Lock className="h-3.5 w-3.5 text-ink-muted" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Beyond Presence Avatar Architecture Card */}
          <div className="rounded-sm border border-line-subtle bg-surface-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Beyond Presence Presentation Layer</span>
              </div>
              <h2 className="font-serif text-2xl text-ink-primary">
                On-Demand Virtual Avatar
              </h2>
              <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                The virtual avatar stays dormant by default to avoid media
                processing or avatar usage costs until you toggle{" "}
                <strong>Avatar Mode</strong> inside the AI Concierge. Live
                Beyond Presence video streaming currently attaches to{" "}
                <strong>LiveKit</strong> rooms only (Vapi sessions remain
                voice-only unless connected via a LiveKit media bridge).{" "}
                {state.availability.beyondPresence
                  ? "Server credentials detected."
                  : "Server credentials (BEY_API_KEY, BEY_AVATAR_ID) are currently unset."}
              </p>
            </div>

            <button
              type="button"
              onClick={triggerOpenConcierge}
              className="shrink-0 rounded-full bg-ink-primary px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-surface-base transition-colors hover:bg-brand-lavender hover:text-[#0B0D0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
            >
              Open AI Concierge
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
