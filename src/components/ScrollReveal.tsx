"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  fadeUp,
  fadeDown,
  slideInLeft,
  slideInRight,
  imageScaleReveal,
  staggerContainer,
  splitLineReveal,
  VIEWPORT_ONCE,
} from "@/lib/motion";

type Preset =
  | "fadeUp"
  | "fadeDown"
  | "slideInLeft"
  | "slideInRight"
  | "imageScaleReveal"
  | "staggerContainer";

const PRESET_MAP: Record<Preset, Variants> = {
  fadeUp,
  fadeDown,
  slideInLeft,
  slideInRight,
  imageScaleReveal,
  staggerContainer,
};

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: Preset;
  className?: string;
  delay?: number;
}

export function ScrollReveal({
  children,
  variant = "fadeUp",
  className = "",
  delay = 0,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const chosen = PRESET_MAP[variant];

  return (
    <motion.div
      variants={chosen}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      transition={delay ? { delay } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SplitLineText({
  lines,
  className = "",
  lineClassName = "",
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className}>
        {lines.map((line, i) => (
          <div key={i} className={lineClassName}>
            {line}
          </div>
        ))}
      </div>
    );
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {lines.map((line, i) => (
        <div key={i} className="overflow-hidden">
          <motion.div variants={splitLineReveal} className={lineClassName}>
            {line}
          </motion.div>
        </div>
      ))}
    </motion.div>
  );
}
