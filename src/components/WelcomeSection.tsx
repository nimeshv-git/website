"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { RESORT_BRAND, ACCOMMODATIONS_INTRO, ROOMS } from "@/data/resort-data";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";

gsap.registerPlugin(ScrollTrigger);

export function WelcomeSection() {
  const shouldReduceMotion = useReducedMotion();

  /* --------------------------------------------------------------------------
   * PART A: SIGNATURE SCROLL EXPERIENCE — FRAMED IMAGE EXPANSION INTO FULLSCREEN
   * -------------------------------------------------------------------------- */
  const expandContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: expandProgress } = useScroll({
    target: expandContainerRef,
    offset: ["start start", "end end"],
  });

  const insetTopBottom = useTransform(expandProgress, [0, 0.72], [11, 0]);
  const insetLeftRight = useTransform(expandProgress, [0, 0.72], [14, 0]);
  const borderRadius = useTransform(expandProgress, [0, 0.72], [28, 0]);
  const imageScale = useTransform(expandProgress, [0, 0.85], [1.12, 1]);
  const overlayScrim = useTransform(expandProgress, [0.15, 0.75], [0.35, 0.68]);
  const introTextOpacity = useTransform(expandProgress, [0, 0.25], [1, 0]);
  const fullTextOpacity = useTransform(expandProgress, [0.42, 0.78], [0, 1]);
  const fullTextY = useTransform(expandProgress, [0.42, 0.78], [32, 0]);

  const clipPath = useMotionTemplate`inset(${insetTopBottom}% ${insetLeftRight}% ${insetTopBottom}% ${insetLeftRight}% round ${borderRadius}px)`;

  /* --------------------------------------------------------------------------
   * PART B: HORIZONTAL SCROLLING SHOWCASE (5 PRIVATE SANCTUARIES)
   * -------------------------------------------------------------------------- */
  const horizontalRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: horizProgress } = useScroll({
    target: horizontalRef,
    offset: ["start start", "end end"],
  });

  const trackX = useTransform(horizProgress, [0, 1], ["0%", "-64%"]);
  const progressBarScale = useTransform(horizProgress, [0, 1], [0.06, 1]);

  const chapterHeadingRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (shouldReduceMotion || !chapterHeadingRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        chapterHeadingRef.current,
        { y: 24, opacity: 0.85 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: chapterHeadingRef.current,
            start: "top 85%",
            end: "top 45%",
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <div className="bg-surface-base text-ink-primary">
      {/* CHAPTER 02: SIGNATURE IMAGE EXPANSION INTO FULLSCREEN */}
      <section
        ref={expandContainerRef}
        aria-label="Enter the Landscape"
        className={shouldReduceMotion ? "relative py-20" : "relative md:h-[215vh]"}
      >
        <div
          className={
            shouldReduceMotion
              ? "container-fluid-luxury relative"
              : "md:sticky md:top-0 md:h-screen md:w-full md:overflow-hidden"
          }
        >
          {/* Intro header visible across desktop, tablet, and mobile with navbar safe spacing */}
          <motion.div
            style={shouldReduceMotion ? undefined : { opacity: introTextOpacity }}
            className="pointer-events-none flex absolute top-20 sm:top-24 left-0 right-0 z-20 justify-center text-center px-6"
          >
            <div className="space-y-1.5">
              <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
                Chapter 02 · Enter the Landscape
              </p>
              <h2 className="font-serif text-xl sm:text-3xl text-ink-primary">
                {RESORT_BRAND.storyHeadline}
              </h2>
            </div>
          </motion.div>

          {/* Expanding Framed Container */}
          <motion.div
            style={shouldReduceMotion ? undefined : { clipPath }}
            className="relative h-[74vh] md:h-full w-full overflow-hidden will-change-transform rounded-2xl md:rounded-none"
          >
            <motion.div
              style={shouldReduceMotion ? undefined : { scale: imageScale }}
              className="relative h-full w-full will-change-transform"
            >
              <Image
                src="/images/intro-plantation-landscape.jpg"
                alt="Misty Idukki hills and plantation valley at 10xResort"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>

            {/* Subtle Ambient Atmospheric Mist Movement */}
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

            {/* Atmospheric Theme Scrim */}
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

            {/* Editorial Story Overlay emerging at full-bleed (safe-area padded) */}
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
                  Vandanmedu · Idukki, Kerala · 1,100m Highlands (Demo)
                </p>
                <h2 className="heading-editorial font-serif text-ink-primary">
                  Where Winter Mist{" "}
                  <span className="italic text-brand-lavender">Meets Stillness</span>
                </h2>
                <p className="mx-auto max-w-2xl text-xs sm:text-base leading-relaxed text-ink-secondary">
                  {RESORT_BRAND.intro}
                </p>
                <p className="mx-auto max-w-xl text-[11px] sm:text-xs leading-relaxed text-ink-muted">
                  {RESORT_BRAND.story}
                </p>
              </div>
            </motion.div>

            {/* Coordinated Element: Animated Editorial Progress Line & Location Coordinates */}
            <div className="pointer-events-none absolute bottom-5 sm:bottom-8 left-6 right-6 sm:left-12 sm:right-12 z-20 flex items-center gap-4">
              <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender whitespace-nowrap">
                9.74° N · 77.15° E (Demo)
              </span>
              <div className="relative h-[1.5px] flex-1 overflow-hidden bg-line-subtle">
                <motion.div
                  style={
                    shouldReduceMotion
                      ? { scaleX: 1 }
                      : { scaleX: expandProgress }
                  }
                  className="absolute inset-0 origin-left bg-gradient-to-r from-brand-purple via-brand-lavender to-moss"
                />
              </div>
              <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted whitespace-nowrap">
                Highland Sanctuary
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CHAPTER 03: PRIVATE SANCTUARIES — HORIZONTAL SHOWCASE */}
      <section
        ref={horizontalRef}
        aria-label="Private Sanctuaries Horizontal Showcase"
        className="relative bg-surface-elevated text-ink-primary lg:h-[290vh]"
      >
        <TopographicBackdrop />

        <div className="relative z-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:overflow-hidden py-20 lg:py-0">
          <div
            ref={chapterHeadingRef}
            className="container-fluid-luxury flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
                Chapter 03 · Private Sanctuaries
              </p>
              <h2 className="heading-editorial font-serif text-ink-primary">
                Distinctive Stays.{" "}
                <span className="italic text-brand-lavender">
                  Extraordinary Moments.
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {ACCOMMODATIONS_INTRO.signatureSummary}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/accommodations"
                className="group inline-flex items-center gap-2.5 rounded-full border border-line-subtle px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-primary transition-all hover:border-brand-lavender hover:text-brand-lavender"
              >
                <span>Explore All 5 Stays</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Horizontal Track */}
          <div className="mt-10 w-full overflow-x-auto lg:overflow-hidden px-6 sm:px-8 md:px-12 no-scrollbar">
            <motion.div
              style={shouldReduceMotion ? undefined : { x: trackX }}
              className="flex gap-6 md:gap-8 lg:w-max will-change-transform snap-x snap-mandatory lg:snap-none"
            >
              {ROOMS.map((room, idx) => (
                <ScrollReveal
                  key={room.id}
                  variant="fadeUp"
                  delay={idx * 0.05}
                  className="snap-start flex-none w-[82vw] sm:w-[400px] lg:w-[440px] 2xl:w-[500px]"
                >
                  <Link
                    href={`/accommodations#${room.slug}`}
                    className="violet-card-hover group block overflow-hidden rounded-sm bg-surface-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-forest">
                      <Image
                        src={room.image}
                        alt={room.imageAlt}
                        fill
                        sizes="(max-width: 768px) 82vw, 500px"
                        className="violet-card-img object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, var(--scrim-to), transparent 55%)",
                        }}
                      />
                      <div className="absolute top-4 left-4 font-serif text-4xl font-light text-[#F2EFE8] drop-shadow">
                        0{idx + 1}
                      </div>
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-lavender">
                        <span>{room.area}</span>
                        <span>{room.occupancy}</span>
                      </div>
                    </div>

                    <div className="p-6 space-y-2.5">
                      <h3 className="font-serif text-2xl text-ink-primary transition-colors group-hover:text-brand-lavender">
                        {room.name}
                      </h3>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                        {room.rate}{" "}
                        <span className="font-normal text-ink-muted">(Demo)</span>
                      </p>
                      <p className="line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                        {room.description}
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </motion.div>
          </div>

          {/* Horizontal Progress Indicator */}
          {!shouldReduceMotion && (
            <div className="container-fluid-luxury mt-8 hidden items-center gap-4 lg:flex">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                Sanctuaries Scroll
              </span>
              <div className="relative h-[2px] flex-1 overflow-hidden bg-line-subtle">
                <motion.div
                  style={{ scaleX: progressBarScale }}
                  className="absolute inset-0 origin-left bg-gradient-to-r from-brand-purple to-brand-lavender"
                />
              </div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                01 — 05
              </span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
