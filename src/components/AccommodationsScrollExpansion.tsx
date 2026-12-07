"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import { ACCOMMODATIONS_INTRO } from "@/data/resort-data";

export function AccommodationsScrollExpansion() {
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const insetTopBottom = useTransform(scrollYProgress, [0, 0.72], [11, 0]);
  const insetLeftRight = useTransform(scrollYProgress, [0, 0.72], [14, 0]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.72], [28, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 0.85], [1.12, 1]);
  const overlayScrim = useTransform(scrollYProgress, [0.15, 0.75], [0.32, 0.66]);
  const introTextOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const fullTextOpacity = useTransform(scrollYProgress, [0.42, 0.78], [0, 1]);
  const fullTextY = useTransform(scrollYProgress, [0.42, 0.78], [32, 0]);

  const clipPath = useMotionTemplate`inset(${insetTopBottom}% ${insetLeftRight}% ${insetTopBottom}% ${insetLeftRight}% round ${borderRadius}px)`;

  return (
    <section
      ref={containerRef}
      aria-label="Accommodations Landscape Expansion"
      className={
        shouldReduceMotion
          ? "relative bg-surface-base py-16 text-ink-primary"
          : "relative bg-surface-base text-ink-primary md:h-[200vh]"
      }
    >
      <div
        className={
          shouldReduceMotion
            ? "container-fluid-luxury relative"
            : "md:sticky md:top-0 md:h-screen md:w-full md:overflow-hidden"
        }
      >
        {/* Intro Title visible on desktop, tablet, and mobile */}
        <motion.div
          style={shouldReduceMotion ? undefined : { opacity: introTextOpacity }}
          className="pointer-events-none flex absolute top-20 sm:top-24 left-0 right-0 z-20 justify-center text-center px-6"
        >
          <div className="space-y-1.5">
            <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
              Sanctuary Living · Architectural Immersion
            </p>
            <h2 className="font-serif text-xl sm:text-3xl text-ink-primary">
              Elevated Among the Canopy
            </h2>
          </div>
        </motion.div>

        {/* Expanding Framed Container */}
        <motion.div
          style={shouldReduceMotion ? undefined : { clipPath }}
          className="relative h-[72vh] md:h-full w-full overflow-hidden will-change-transform rounded-2xl md:rounded-none"
        >
          <motion.div
            style={shouldReduceMotion ? undefined : { scale: imageScale }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src="/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x.png"
              alt="Golden sunbeams over misty highland tea ridges at 10xResort.Ai"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>

          {/* Subtle Ambient Atmospheric Mist */}
          {!shouldReduceMotion && (
            <div
              aria-hidden="true"
              className="animate-fog-drift pointer-events-none absolute -inset-x-16 bottom-0 h-[45%] blur-2xl opacity-55"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 90%, var(--mist-violet), var(--mist-blue) 45%, transparent 75%)",
              }}
            />
          )}

          {/* Theme Scrim */}
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: overlayScrim }}
            className="absolute inset-0"
            aria-hidden="true"
          >
            <div
              className="h-full w-full"
              style={{
                background:
                  "linear-gradient(to bottom, var(--scrim-from), var(--scrim-via), var(--scrim-to))",
              }}
            />
          </motion.div>

          {/* Full-bleed Editorial Details */}
          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : { opacity: fullTextOpacity, y: fullTextY }
            }
            className="absolute inset-0 z-20 flex items-center justify-center px-5 pt-24 pb-20 sm:px-8 md:px-12"
          >
            <div className="max-w-4xl text-center space-y-4 sm:space-y-6">
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
                Five Distinct Retreats · Vandanmedu, Kerala
              </p>
              <h2 className="heading-editorial font-serif text-ink-primary">
                Timber, Stone &amp;{" "}
                <span className="italic text-brand-lavender">Private Plunge Pools</span>
              </h2>
              <p className="mx-auto max-w-2xl text-xs sm:text-base leading-relaxed text-ink-secondary">
                {ACCOMMODATIONS_INTRO.signatureSummary}
              </p>
            </div>
          </motion.div>

          {/* Animated Editorial Progress Line & Location Details */}
          <div className="pointer-events-none absolute bottom-5 sm:bottom-8 left-6 right-6 sm:left-12 sm:right-12 z-20 flex items-center gap-4">
            <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender whitespace-nowrap">
              Canopy · Heritage · Cave
            </span>
            <div className="relative h-[1.5px] flex-1 overflow-hidden bg-line-subtle">
              <motion.div
                style={
                  shouldReduceMotion ? { scaleX: 1 } : { scaleX: scrollYProgress }
                }
                className="absolute inset-0 origin-left bg-gradient-to-r from-brand-purple via-brand-lavender to-moss"
              />
            </div>
            <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted whitespace-nowrap">
              05 Private Suites
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
