"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, MessageSquare } from "lucide-react";

interface ConciergeModeToggleProps {
  avatarEnabled: boolean;
  onToggle: () => void;
}

export function ConciergeModeToggle({
  avatarEnabled,
  onToggle,
}: ConciergeModeToggleProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-line-subtle bg-surface-card/90 p-1.5 backdrop-blur-md shadow-sm">
      {/* Status Label Left */}
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
          !avatarEnabled
            ? "bg-surface-elevated text-ink-primary"
            : "text-ink-muted"
        }`}
      >
        <MessageSquare className="h-3 w-3 text-brand-lavender" />
        <span>Voice + Chat</span>
      </span>

      {/* Accessible Keyboard Switch */}
      <button
        type="button"
        role="switch"
        aria-checked={avatarEnabled}
        aria-label={
          avatarEnabled
            ? "Disable Avatar Experience and return to Voice and Chat mode"
            : "Enable Optional Avatar Experience"
        }
        onClick={onToggle}
        className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender ${
          avatarEnabled
            ? "border-brand-lavender bg-brand-purple/80"
            : "border-line-subtle bg-surface-elevated"
        }`}
      >
        <motion.span
          layout
          transition={
            shouldReduceMotion
              ? { duration: 0.1 }
              : { type: "spring", stiffness: 420, damping: 30 }
          }
          className={`inline-block h-5 w-5 rounded-full shadow-md ${
            avatarEnabled
              ? "translate-x-7 bg-[#F2EFE8]"
              : "translate-x-1 bg-brand-lavender"
          }`}
        />
      </button>

      {/* Avatar Mode Label Right */}
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
          avatarEnabled
            ? "bg-brand-purple/25 text-brand-lavender"
            : "text-ink-muted"
        }`}
      >
        <Sparkles className="h-3 w-3 text-brand-lavender" />
        <span>
          Avatar Mode {avatarEnabled ? "· Active" : "· Off"}
        </span>
      </span>
    </div>
  );
}
