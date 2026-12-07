"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";

export type MoodFilter = "all" | "scenery" | "safari" | "wildlife" | "nightfog" | "food";

interface CanvasCard {
  id: string;
  src: string;
  title: string;
  category: Exclude<MoodFilter, "all">;
  w: number;
  h: number;
  rot: number;
}

const ALL_CARDS: CanvasCard[] = [
  // Scenery
  { id: "sc-01", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x.png", title: "Golden Sunbeams & Tea Hills", category: "scenery", w: 300, h: 210, rot: -1.8 },
  { id: "sc-02", src: "/images/scenery-02.jpg", title: "Winter Highland Ridge", category: "scenery", w: 260, h: 310, rot: 1.4 },
  { id: "sc-03", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (1).png", title: "Sunlit Valley Mist", category: "scenery", w: 340, h: 230, rot: -0.9 },
  { id: "sc-04", src: "/images/scenery-04.jpg", title: "Dawn Plantation Mist", category: "scenery", w: 270, h: 200, rot: 2.1 },
  { id: "sc-05", src: "/images/scenery-05.jpg", title: "Silver Cloud Slopes", category: "scenery", w: 310, h: 240, rot: -1.3 },
  { id: "sc-06", src: "/images/scenery-06.jpg", title: "High-Altitude Pines", category: "scenery", w: 250, h: 290, rot: 1.1 },
  { id: "sc-08", src: "/images/scenery-08.jpg", title: "Veiled Ridge Morning", category: "scenery", w: 320, h: 220, rot: -2.0 },
  { id: "sc-09", src: "/images/scenery-09.jpg", title: "Cardamom Estate Mist", category: "scenery", w: 280, h: 210, rot: 1.6 },
  { id: "sc-10", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (2).png", title: "Golden Mist Woodland", category: "scenery", w: 300, h: 230, rot: -0.8 },
  { id: "sc-11", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (3).png", title: "Sunlit Ridge Morning", category: "scenery", w: 260, h: 200, rot: 1.5 },
  { id: "sc-12", src: "/images/scenery-12.jpg", title: "Misty Terrace View", category: "scenery", w: 330, h: 230, rot: -1.4 },

  // Jeep Safari
  { id: "sf-01", src: "/images/safari-01.jpg", title: "Highland Safari Trail", category: "safari", w: 310, h: 220, rot: 1.2 },
  { id: "sf-02", src: "/images/safari-02.jpg", title: "4x4 Ridge Expedition", category: "safari", w: 280, h: 210, rot: -1.6 },
  { id: "sf-03", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (1).png", title: "Wayanad Sanctuary Track", category: "safari", w: 330, h: 240, rot: 0.9 },
  { id: "sf-04", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (2).png", title: "Off-Road Forest Crossing", category: "safari", w: 270, h: 210, rot: -1.2 },
  { id: "sf-05", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (3).png", title: "Misty Dirt Trail", category: "safari", w: 290, h: 220, rot: 1.8 },
  { id: "sf-06", src: "/images/safari-06.jpg", title: "Backcountry Estate Drive", category: "safari", w: 310, h: 230, rot: -0.7 },
  { id: "sf-07", src: "/images/safari-07.jpg", title: "Cloudline Jeep Climb", category: "safari", w: 260, h: 210, rot: 1.3 },
  { id: "sf-08", src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (4).png", title: "Wilderness River Path", category: "safari", w: 300, h: 220, rot: -1.5 },

  // Wildlife
  { id: "wl-01", src: "/images/wildlife-01.jpg", title: "Woodland Elephant", category: "wildlife", w: 300, h: 220, rot: -1.1 },
  { id: "wl-02", src: "/images/wildlife-02.jpg", title: "Forest Fauna Study", category: "wildlife", w: 260, h: 280, rot: 1.7 },
  { id: "wl-03", src: "/images/wildlife-03.jpg", title: "Dawn Birdwatching", category: "wildlife", w: 310, h: 220, rot: -0.9 },
  { id: "wl-04", src: "/images/wildlife-04.jpg", title: "Spotted Deer Clearing", category: "wildlife", w: 280, h: 210, rot: 1.4 },
  { id: "wl-05", src: "/images/wildlife-05.jpg", title: "Gentle Giant Encounter", category: "wildlife", w: 320, h: 230, rot: -1.8 },
  { id: "wl-06", src: "/images/wildlife-06.jpg", title: "Canopy Songbird", category: "wildlife", w: 250, h: 200, rot: 1.1 },
  { id: "wl-07", src: "/images/wildlife-07.jpg", title: "Misty Trail Wildlife", category: "wildlife", w: 290, h: 220, rot: -1.3 },
  { id: "wl-08", src: "/images/wildlife-09.jpg", title: "Emerald Reserve Fauna", category: "wildlife", w: 270, h: 210, rot: 1.9 },
  { id: "wl-09", src: "/images/wildlife-09.jpg", title: "Quiet Herd in Mist", category: "wildlife", w: 330, h: 230, rot: -0.6 },
  { id: "wl-10", src: "/images/wildlife-10.jpg", title: "Highland Sanctuary Life", category: "wildlife", w: 280, h: 210, rot: 1.2 },

  // Night Foggy Scenery
  { id: "nf-01", src: "/images/Gemini_Generated_Image_92vtmh92vtmh92vt.png", title: "Hillside Villas at Night", category: "nightfog", w: 310, h: 220, rot: 1.5 },
  { id: "nf-02", src: "/images/Gemini_Generated_Image_elg7felg7felg7fe.png", title: "Luminescent Mist Cottage", category: "nightfog", w: 270, h: 260, rot: -1.4 },
  { id: "nf-03", src: "/images/Gemini_Generated_Image_elg7felg7felg7fe (3).png", title: "Canopy Treehouse Night", category: "nightfog", w: 330, h: 230, rot: 0.8 },
  { id: "nf-04", src: "/images/Gemini_Generated_Image_92vtmh92vtmh92vt (1).png", title: "Golden Lantern Pavilion", category: "nightfog", w: 280, h: 210, rot: -1.7 },
  { id: "nf-05", src: "/images/nightfog-05.jpg", title: "Twilight Timber Glow", category: "nightfog", w: 300, h: 220, rot: 1.2 },
  { id: "nf-06", src: "/images/nightfog-06.jpg", title: "Midnight Canopy Mist", category: "nightfog", w: 260, h: 200, rot: -0.9 },
  { id: "nf-07", src: "/images/nightfog-07.jpg", title: "Fireside Evening Calm", category: "nightfog", w: 310, h: 230, rot: 1.6 },
  { id: "nf-08", src: "/images/nightfog-08.jpg", title: "Nightfall in the Pines", category: "nightfog", w: 290, h: 210, rot: -1.3 },
  { id: "nf-09", src: "/images/nightfog-09.jpg", title: "Starlit Mist Clearing", category: "nightfog", w: 320, h: 230, rot: 1.0 },
  { id: "nf-10", src: "/images/nightfog-10.jpg", title: "Warm Hearth & Winter Fog", category: "nightfog", w: 270, h: 210, rot: -1.5 },

  // Food & Spices
  { id: "fd-01", src: "/images/Gemini_Generated_Image_gt91dugt91dugt91.png", title: "The Spice Table Spread", category: "food", w: 310, h: 220, rot: -1.2 },
  { id: "fd-02", src: "/images/food-04.jpg", title: "Regional Harvest Platter", category: "food", w: 280, h: 210, rot: 1.5 },
  { id: "fd-03", src: "/images/food-08.jpg", title: "Estate Spice Alchemy", category: "food", w: 320, h: 230, rot: -0.8 },
  { id: "fd-04", src: "/images/food-04.jpg", title: "Artisanal Kerala Cuisine", category: "food", w: 270, h: 210, rot: 1.8 },
  { id: "fd-05", src: "/images/food-11.jpg", title: "Cardamom & Peppercorns", category: "food", w: 290, h: 220, rot: -1.4 },
  { id: "fd-06", src: "/images/food-08.jpg", title: "Slow-Cooked Heritage Dish", category: "food", w: 310, h: 220, rot: 1.1 },
  { id: "fd-07", src: "/images/food-11.jpg", title: "Fresh Mountain Brew", category: "food", w: 260, h: 200, rot: -1.6 },
  { id: "fd-08", src: "/images/food-08.jpg", title: "Seasonal Chef Tasting", category: "food", w: 330, h: 230, rot: 0.9 },
  { id: "fd-09", src: "/images/food-04.jpg", title: "Plantation Spice Pantry", category: "food", w: 280, h: 210, rot: -1.1 },
  { id: "fd-10", src: "/images/Gemini_Generated_Image_gt91dugt91dugt91.png", title: "Grand Candlelit Table", category: "food", w: 310, h: 220, rot: 1.4 },
  { id: "fd-11", src: "/images/food-11.jpg", title: "Evening Hearth Bites", category: "food", w: 270, h: 210, rot: -1.3 },
  { id: "fd-12", src: "/images/Gemini_Generated_Image_gt91dugt91dugt91.png", title: "Candlelit Dining Craft", category: "food", w: 300, h: 220, rot: 1.2 },
];

const FILTERS: { id: MoodFilter; label: string }[] = [
  { id: "all", label: "All Worlds" },
  { id: "scenery", label: "Misty Scenery" },
  { id: "safari", label: "Jeep Safari" },
  { id: "wildlife", label: "Wildlife" },
  { id: "nightfog", label: "Foggy Nights" },
  { id: "food", label: "The Spice Table" },
];

interface DriftTrackProps {
  cards: CanvasCard[];
  vx: number; // px/sec horizontal
  vy: number; // px/sec vertical diagonal drift
  hoveredId: string | null;
  onHoverChange: (id: string | null) => void;
  scrollBoostRef: React.MutableRefObject<number>;
  className?: string;
}

function SeamlessDriftTrack({
  cards,
  vx,
  vy,
  hoveredId,
  onHoverChange,
  scrollBoostRef,
  className = "",
}: DriftTrackProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef({ x: 0, y: 0 });
  const isTrackHoveredRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const hasHovered = hoveredId !== null && cards.some((c) => c.id === hoveredId);
    isTrackHoveredRef.current = hasHovered;
  }, [hoveredId, cards]);

  useEffect(() => {
    if (shouldReduceMotion || !trackRef.current) return;

    let rafId = 0;
    let lastTime = performance.now();
    let currentSpeedScale = 1;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = trackRef.current;
      if (!el) return;

      // Smooth deceleration on hover, scroll velocity boost otherwise
      const targetScale = isTrackHoveredRef.current ? 0.1 : 1 + scrollBoostRef.current;
      currentSpeedScale += (targetScale - currentSpeedScale) * 0.08;

      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        offsetRef.current.x += vx * currentSpeedScale * dt;
        // Seamless modulo wrapping with zero jumps
        if (vx < 0 && offsetRef.current.x <= -halfWidth) {
          offsetRef.current.x += halfWidth;
        } else if (vx > 0 && offsetRef.current.x >= 0) {
          offsetRef.current.x -= halfWidth;
        }
      }

      // Smooth gentle sinusoidal vertical/diagonal wave coupled with vy
      const waveY = Math.sin(now * 0.00045 + vx) * 14 + vy * Math.sin(now * 0.0003);

      el.style.transform = `translate3d(${offsetRef.current.x}px, ${waveY}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    // Initialize rightward tracks at -halfWidth so seamless wrap starts full
    if (vx > 0 && trackRef.current) {
      offsetRef.current.x = -(trackRef.current.scrollWidth / 2);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [vx, vy, shouldReduceMotion, scrollBoostRef, cards.length]);

  const duplicated = useMemo(() => [...cards, ...cards], [cards]);

  return (
    <div className={`relative overflow-visible py-4 ${className}`}>
      <div
        ref={trackRef}
        className="flex w-max items-center gap-6 md:gap-9 will-change-transform"
      >
        {duplicated.map((card, i) => {
          const isHovered = hoveredId === card.id;
          const isDimmed = hoveredId !== null && !isHovered;

          return (
            <div
              key={`${card.id}-${i}`}
              onMouseEnter={() => onHoverChange(card.id)}
              onMouseLeave={() => onHoverChange(null)}
              onClick={() => onHoverChange(isHovered ? null : card.id)}
              style={{
                width: `${card.w}px`,
                height: `${card.h}px`,
                transform: `rotate(${isHovered ? 0 : card.rot}deg) scale(${
                  isHovered ? 1.07 : isDimmed ? 0.96 : 1
                })`,
                zIndex: isHovered ? 30 : 1,
              }}
              className={`violet-card-hover group relative flex-none cursor-pointer overflow-hidden rounded-sm bg-surface-card transition-all duration-500 ease-out ${
                isHovered
                  ? "opacity-100"
                  : isDimmed
                  ? "opacity-45"
                  : "opacity-95"
              }`}
            >
              <Image
                src={card.src}
                alt={card.title}
                fill
                sizes="340px"
                className="violet-card-img object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-95"
                style={{
                  background:
                    "linear-gradient(to top, var(--scrim-to), transparent 58%)",
                }}
              />
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                <div>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                    {card.category}
                  </span>
                  <span className="font-serif text-lg text-ink-primary leading-tight">
                    {card.title}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function InfiniteMotionCanvas() {
  const [filter, setFilter] = useState<MoodFilter>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const scrollBoostRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  // Scroll velocity coupling without React re-renders
  useEffect(() => {
    if (shouldReduceMotion) return;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let decayRaf = 0;

    const onScroll = () => {
      const now = performance.now();
      const dy = Math.abs(window.scrollY - lastScrollY);
      const dt = Math.max(now - lastTime, 16);
      const velocity = Math.min((dy / dt) * 1.8, 2.8);
      scrollBoostRef.current = Math.max(scrollBoostRef.current, velocity);
      lastScrollY = window.scrollY;
      lastTime = now;
    };

    const decay = () => {
      scrollBoostRef.current *= 0.92;
      if (scrollBoostRef.current < 0.01) scrollBoostRef.current = 0;
      decayRaf = requestAnimationFrame(decay);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    decayRaf = requestAnimationFrame(decay);
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(decayRaf);
    };
  }, [shouldReduceMotion]);

  const filtered = useMemo(
    () =>
      filter === "all"
        ? ALL_CARDS
        : ALL_CARDS.filter((c) => c.category === filter),
    [filter]
  );

  // Split into 3 independent multi-directional tracks
  const track1 = useMemo(() => filtered.filter((_, i) => i % 3 === 0), [filtered]);
  const track2 = useMemo(() => filtered.filter((_, i) => i % 3 === 1), [filtered]);
  const track3 = useMemo(() => filtered.filter((_, i) => i % 3 === 2), [filtered]);

  return (
    <section
      aria-label="Continuous Multidirectional Photographic Universe"
      className="relative overflow-hidden bg-surface-base py-24 text-ink-primary md:py-32"
    >
      <TopographicBackdrop />

      <div className="container-fluid-luxury relative z-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
              Living Photographic Canvas · 50+ Curated Moments
            </p>
            <h2 className="heading-editorial font-serif text-ink-primary">
              Through the{" "}
              <span className="italic text-brand-lavender">Misty Universe</span>
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary">
              Hover any frame to slow time and bring it forward. Scroll to
              accelerate the ambient drift across misty peaks, jeep safaris,
              woodland wildlife, foggy nights, and The Spice Table.
            </p>
          </div>

          {/* Mood Filter Tabs (Borderless editorial underline tabs) */}
          <div
            role="tablist"
            aria-label="Filter atmospheric canvas"
            className="flex flex-wrap gap-5"
          >
            {FILTERS.map((f) => {
              const active = f.id === filter;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(f.id);
                    setHoveredId(null);
                  }}
                  className={`relative py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors focus-visible:outline-none ${
                    active
                      ? "text-ink-primary"
                      : "text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  <span>{f.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-brand-purple to-brand-lavender" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Multidirectional Seamless Tracks (Desktop/Tablet) & Touch Snap Row (Mobile) */}
      {shouldReduceMotion ? (
        <div className="container-fluid-luxury relative z-10 mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filtered.slice(0, 12).map((card) => (
            <div
              key={card.id}
              className="violet-card-hover relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-card"
            >
              <Image
                src={card.src}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                className="violet-card-img object-cover"
              />
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Mobile Touch-Friendly Snap Row */}
          <div className="relative z-10 mt-10 flex gap-4 overflow-x-auto px-6 pb-4 snap-x snap-mandatory no-scrollbar md:hidden">
            {filtered.slice(0, 15).map((card) => {
              const isSelected = hoveredId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setHoveredId(isSelected ? null : card.id)}
                  className={`violet-card-hover snap-start relative flex-none w-[74vw] aspect-[4/3] overflow-hidden rounded-sm bg-surface-card text-left ${
                    isSelected ? "ring-2 ring-brand-lavender" : ""
                  }`}
                >
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="74vw"
                    className="violet-card-img object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, var(--scrim-to), transparent 58%)",
                    }}
                  />
                  <div className="pointer-events-none absolute bottom-3 left-3.5 right-3.5">
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                      {card.category}
                    </span>
                    <span className="font-serif text-base text-ink-primary">
                      {card.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Desktop / Ultrawide Multidirectional Seamless Tracks */}
          <div className="relative z-10 mt-12 hidden space-y-2 overflow-hidden py-4 md:block">
            {track1.length > 0 && (
              <SeamlessDriftTrack
                cards={track1}
                vx={-34}
                vy={12}
                hoveredId={hoveredId}
                onHoverChange={setHoveredId}
                scrollBoostRef={scrollBoostRef}
              />
            )}
            {track2.length > 0 && (
              <SeamlessDriftTrack
                cards={track2}
                vx={28}
                vy={-14}
                hoveredId={hoveredId}
                onHoverChange={setHoveredId}
                scrollBoostRef={scrollBoostRef}
                className="-mt-4"
              />
            )}
            {track3.length > 0 && (
              <SeamlessDriftTrack
                cards={track3}
                vx={-22}
                vy={10}
                hoveredId={hoveredId}
                onHoverChange={setHoveredId}
                scrollBoostRef={scrollBoostRef}
                className="-mt-4 hidden lg:block"
              />
            )}
          </div>
        </>
      )}
    </section>
  );
}
