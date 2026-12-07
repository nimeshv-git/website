"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CINEMATIC_EASE, LUXURY_EASE } from "@/lib/motion";
import { RESORT_BRAND } from "@/data/resort-data";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { ResortLogo } from "@/components/ResortLogo";

const HERO_BG_IMAGES = [
  {
    src: "/images/hero-misty-highlands.jpg",
    alt: "Misty green highland tea and spice hills in Kerala",
  },
  {
    src: "/images/intro-plantation-landscape.jpg",
    alt: "Panoramic plantation valley and hills in Idukki",
  },
  {
    src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (4).png",
    alt: "Morning mist drifting along woodland nature trail",
  },
];

const HERO_WALL_COL_A = [
  { src: "/images/jungle-view-treehuts.jpg", alt: "Mistwood Canopy Treehouse in lush jungle" },
  { src: "/images/room-pool-villa.jpg", alt: "Azure Private Pool Villa at twilight" },
  { src: "/images/exp-wellness-bonfire.jpg", alt: "Serene wellness sanctuary" },
];

const HERO_WALL_COL_B = [
  { src: "/images/room-heritage-villa.jpg", alt: "Spicewood Heritage Villa veranda" },
  { src: "/images/room-serenity-cottage.jpg", alt: "Highland Serenity Cottage interior" },
  { src: "/images/Gemini_Generated_Image_elg7felg7felg7fe (1).png", alt: "TerraStone Cave Suite stone architecture" },
  { src: "/images/Gemini_Generated_Image_gt91dugt91dugt91.png", alt: "The Spice Table dining experience" },
];

function VerticalHeroColumn({
  items,
  vy,
  scrollBoostRef,
  className = "",
}: {
  items: { src: string; alt: string }[];
  vy: number;
  scrollBoostRef: React.MutableRefObject<number>;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const hoveredRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !trackRef.current) return;
    let rafId = 0;
    let lastTime = performance.now();
    let speedScale = 1;
    let visible = document.visibilityState === "visible";

    const onVis = () => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVis);

    if (vy > 0 && trackRef.current) {
      offsetRef.current = -(trackRef.current.scrollHeight / 2);
    }

    const tick = (now: number) => {
      if (!visible) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const el = trackRef.current;
      if (!el) return;

      const targetScale = hoveredRef.current ? 0.15 : 1 + scrollBoostRef.current;
      speedScale += (targetScale - speedScale) * 0.08;

      const halfH = el.scrollHeight / 2;
      if (halfH > 0) {
        offsetRef.current += vy * speedScale * dt;
        if (vy < 0 && offsetRef.current <= -halfH) {
          offsetRef.current += halfH;
        } else if (vy > 0 && offsetRef.current >= 0) {
          offsetRef.current -= halfH;
        }
      }

      const driftX = Math.sin(now * 0.0004 + vy) * 8;
      el.style.transform = `translate3d(${driftX}px, ${offsetRef.current}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [vy, shouldReduceMotion, scrollBoostRef, items.length]);

  const duplicated = useMemo(() => [...items, ...items], [items]);

  return (
    <div
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className={`overflow-hidden ${className}`}
    >
      <div ref={trackRef} className="flex flex-col gap-5 will-change-transform">
        {duplicated.map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            className="violet-card-hover relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-card"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              priority={idx < 2}
              sizes="(max-width: 1280px) 240px, 320px"
              className="violet-card-img object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, var(--scrim-to) 0%, transparent 45%)",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroSlider() {
  const [bgIndex, setBgIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const scrollBoostRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const scrollIndicatorOpacity = useTransform(scrollY, [0, 220], [1, 0]);

  useEffect(() => {
    const onVis = () => setIsVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !isVisible) return;
    const id = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_BG_IMAGES.length);
    }, 8000);
    return () => clearInterval(id);
  }, [shouldReduceMotion, isVisible]);

  // Scroll velocity boost
  useEffect(() => {
    if (shouldReduceMotion) return;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let raf = 0;

    const onScroll = () => {
      const now = performance.now();
      const dy = Math.abs(window.scrollY - lastY);
      const dt = Math.max(now - lastT, 16);
      scrollBoostRef.current = Math.max(
        scrollBoostRef.current,
        Math.min((dy / dt) * 1.6, 2.4)
      );
      lastY = window.scrollY;
      lastT = now;
    };

    const decay = () => {
      scrollBoostRef.current *= 0.92;
      if (scrollBoostRef.current < 0.01) scrollBoostRef.current = 0;
      raf = requestAnimationFrame(decay);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(decay);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [shouldReduceMotion]);

  const activeBg = HERO_BG_IMAGES[bgIndex];
  const nextBg = HERO_BG_IMAGES[(bgIndex + 1) % HERO_BG_IMAGES.length];

  return (
    <section
      aria-label="10xResort.Ai Cinematic Hero"
      className="relative min-h-[700px] lg:min-h-screen w-full overflow-hidden bg-surface-base text-ink-primary"
    >
      {/* Preload next background */}
      <div className="sr-only" aria-hidden="true">
        <Image src={nextBg.src} alt="" width={16} height={16} />
      </div>

      {/* Atmospheric Continuous Ken Burns Background */}
      <AnimatePresence mode="sync">
        <motion.div
          key={activeBg.src}
          initial={shouldReduceMotion ? { opacity: 0.4 } : { opacity: 0, scale: 1.09 }}
          animate={
            shouldReduceMotion
              ? { opacity: 0.4 }
              : { opacity: 0.4, scale: [1.09, 1.02], x: ["-1%", "1%"] }
          }
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.5, ease: CINEMATIC_EASE },
            scale: { duration: 9, ease: "linear" },
            x: { duration: 9, ease: "linear" },
          }}
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src={activeBg.src}
            alt={activeBg.alt}
            fill
            priority={bgIndex === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Theme-Adaptive Scrim + Purple-Blue Mist & Topographic Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, var(--scrim-from), var(--scrim-via), var(--scrim-to))",
        }}
      />
      <TopographicBackdrop />

      {/* Main Fluid Responsive Grid */}
      <div className="container-fluid-luxury relative z-10 grid min-h-[700px] lg:min-h-screen items-center gap-10 pt-28 pb-12 lg:grid-cols-12">
        {/* Left: Brand Crest & Editorial Typography */}
        <div className="lg:col-span-6 xl:col-span-6 space-y-6 py-4">
          <ResortLogo variant="auto" size="sm" showPoweredBy={true} />

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="text-[11px] font-semibold uppercase tracking-[0.28em] text-brand-lavender"
          >
            {RESORT_BRAND.tagline}
          </motion.p>

          <h1 className="heading-display font-serif font-normal text-ink-primary">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
              >
                Escape the Ordinary.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block italic text-brand-lavender"
                initial={shouldReduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
              >
                Find Your Extraordinary.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.18, ease: LUXURY_EASE }}
            className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base"
          >
            {RESORT_BRAND.intro}
          </motion.p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <Link
              href="/accommodations"
              className="group inline-flex items-center gap-3 rounded-full bg-ink-primary px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-surface-base transition-all duration-300 hover:bg-brand-lavender hover:text-[#0B0D0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
            >
              <span>{RESORT_BRAND.homeCta}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="group relative py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none"
            >
              <span>Plan Your Escape</span>
              <span className="mt-1 block h-px w-full origin-left scale-x-50 bg-brand-lavender transition-transform duration-300 group-hover:scale-x-100" />
            </Link>
          </div>
        </div>

        {/* Right: Continuous Multidirectional Living Hero Gallery (Desktop lg+) */}
        <div className="hidden lg:grid lg:col-span-6 xl:col-span-6 grid-cols-2 gap-5 h-[78vh] max-h-[820px] overflow-hidden">
          <VerticalHeroColumn
            items={HERO_WALL_COL_A}
            vy={-26}
            scrollBoostRef={scrollBoostRef}
            className="h-full"
          />
          <VerticalHeroColumn
            items={HERO_WALL_COL_B}
            vy={22}
            scrollBoostRef={scrollBoostRef}
            className="h-full pt-12"
          />
        </div>

        {/* Mobile Touch Preview Strip */}
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory no-scrollbar lg:hidden">
          {HERO_WALL_COL_A.concat(HERO_WALL_COL_B.slice(0, 2)).map((item) => (
            <div
              key={item.src}
              className="violet-card-hover snap-start relative flex-none w-[72vw] sm:w-[44vw] aspect-[4/3] overflow-hidden rounded-sm bg-surface-card"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="72vw"
                className="violet-card-img object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Minimal Scroll Indicator */}
      <motion.div
        style={shouldReduceMotion ? undefined : { opacity: scrollIndicatorOpacity }}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 md:flex"
      >
        <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-ink-muted">
          Scroll to Enter
        </span>
        <div className="relative h-9 w-[1px] overflow-hidden bg-line-subtle">
          {!shouldReduceMotion && (
            <motion.span
              animate={{ y: ["-10%", "115%"], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-0 h-3 w-[3px] -translate-x-1/2 rounded-full bg-brand-lavender shadow-[0_0_8px_rgba(229,180,91,0.85)]"
            />
          )}
        </div>
      </motion.div>
    </section>
  );
}
