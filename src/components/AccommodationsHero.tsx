"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ArrowDown, Expand } from "lucide-react";
import { ACCOMMODATIONS_INTRO, RESORT_BRAND, ROOMS } from "@/data/resort-data";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { CINEMATIC_EASE } from "@/lib/motion";

interface WallCard {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  roomSlug?: string;
  w: number;
  h: number;
  rot: number;
}

const WALL_CARDS: WallCard[] = [
  {
    id: "ac-1",
    src: "/images/jungle-view-treehuts.jpg",
    title: "Mistwood Canopy Treehouse",
    subtitle: "650 sq. ft. · ₹16,500 / night",
    roomSlug: "mistwood-canopy-treehouse",
    w: 360,
    h: 250,
    rot: -1.4,
  },
  {
    id: "ac-2",
    src: "/images/room-pool-villa.jpg",
    title: "Azure Private Pool Villa",
    subtitle: "1,000 sq. ft. · ₹22,500 / night",
    roomSlug: "azure-private-pool-villa",
    w: 320,
    h: 290,
    rot: 1.2,
  },
  {
    id: "ac-3",
    src: "/images/room-heritage-villa.jpg",
    title: "Spicewood Heritage Villa",
    subtitle: "850 sq. ft. · ₹14,500 / night",
    roomSlug: "spicewood-heritage-villa",
    w: 380,
    h: 245,
    rot: -0.9,
  },
  {
    id: "ac-4",
    src: "/images/Gemini_Generated_Image_elg7felg7felg7fe (1).png",
    title: "TerraStone Cave Suite",
    subtitle: "720 sq. ft. · ₹12,900 / night",
    roomSlug: "terrastone-cave-suite",
    w: 310,
    h: 260,
    rot: 1.6,
  },
  {
    id: "ac-5",
    src: "/images/room-serenity-cottage.jpg",
    title: "Highland Serenity Cottage",
    subtitle: "550 sq. ft. · ₹10,500 / night",
    roomSlug: "highland-serenity-cottage",
    w: 340,
    h: 240,
    rot: -1.2,
  },
  {
    id: "ac-6",
    src: "/images/hero-misty-highlands.jpg",
    title: "Misty Highland Ridge",
    subtitle: "Surrounding Estate Landscape",
    w: 350,
    h: 230,
    rot: 1.0,
  },
  {
    id: "ac-7",
    src: "/images/intro-plantation-landscape.jpg",
    title: "Idukki Plantation Valley",
    subtitle: "Panoramic Mountain Views",
    w: 300,
    h: 240,
    rot: -1.5,
  },
  {
    id: "ac-8",
    src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (4).png",
    title: "Dawn Woodland Trails",
    subtitle: "Guided Forest Walks",
    w: 330,
    h: 225,
    rot: 1.3,
  },
  {
    id: "ac-9",
    src: "/images/exp-wellness-bonfire.jpg",
    title: "Wellness & Spa Sanctuary",
    subtitle: "Restorative Retreat Spaces",
    w: 310,
    h: 240,
    rot: -1.1,
  },
  {
    id: "ac-10",
    src: "/images/Gemini_Generated_Image_gt91dugt91dugt91.png",
    title: "The Spice Table",
    subtitle: "Evening Culinary Hearth",
    w: 340,
    h: 235,
    rot: 0.9,
  },
];

function InfiniteWallRow({
  cards,
  vx,
  vy,
  isInView,
  hoveredId,
  onHoverChange,
  onSelect,
  className = "",
}: {
  cards: WallCard[];
  vx: number;
  vy: number;
  isInView: boolean;
  hoveredId: string | null;
  onHoverChange: (id: string | null) => void;
  onSelect: (card: WallCard) => void;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const hoveredRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    hoveredRef.current = hoveredId !== null && cards.some((c) => c.id === hoveredId);
  }, [hoveredId, cards]);

  useEffect(() => {
    if (shouldReduceMotion || !trackRef.current || !isInView) return;

    let rafId = 0;
    let lastTime = performance.now();
    let speedScale = 1;
    let tabVisible = document.visibilityState === "visible";

    const onVis = () => {
      tabVisible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVis);

    if (vx > 0 && offsetRef.current === 0) {
      offsetRef.current = -(trackRef.current.scrollWidth / 2);
    }

    const tick = (now: number) => {
      if (!tabVisible) {
        lastTime = now;
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const el = trackRef.current;
      if (!el) return;

      const targetScale = hoveredRef.current ? 0.14 : 1;
      speedScale += (targetScale - speedScale) * 0.08;

      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        offsetRef.current += vx * speedScale * dt;
        if (vx < 0 && offsetRef.current <= -halfWidth) {
          offsetRef.current += halfWidth;
        } else if (vx > 0 && offsetRef.current >= 0) {
          offsetRef.current -= halfWidth;
        }
      }

      const waveY = Math.sin(now * 0.0005 + vx) * vy;
      el.style.transform = `translate3d(${offsetRef.current}px, ${waveY}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [vx, vy, isInView, shouldReduceMotion, cards.length]);

  const duplicated = useMemo(() => [...cards, ...cards], [cards]);

  return (
    <div className={`relative overflow-visible py-2 ${className}`}>
      <div
        ref={trackRef}
        className="flex w-max items-center gap-6 lg:gap-8 will-change-transform"
      >
        {duplicated.map((card, i) => {
          const isHovered = hoveredId === card.id;
          return (
            <button
              key={`${card.id}-${i}`}
              type="button"
              onMouseEnter={() => onHoverChange(card.id)}
              onMouseLeave={() => onHoverChange(null)}
              onClick={() => onSelect(card)}
              style={{
                width: `${card.w}px`,
                height: `${card.h}px`,
                transform: `rotate(${isHovered ? 0 : card.rot}deg) scale(${
                  isHovered ? 1.05 : 1
                })`,
                zIndex: isHovered ? 30 : 1,
              }}
              className="violet-card-hover group relative flex-none cursor-pointer overflow-hidden rounded-sm bg-surface-card text-left focus-visible:outline-none"
            >
              <Image
                src={card.src}
                alt={card.title}
                fill
                priority={i < 4}
                sizes="380px"
                className="violet-card-img object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, var(--scrim-to) 0%, transparent 58%)",
                }}
              />
              <div className="pointer-events-none absolute top-3 right-3 rounded-full bg-surface-base/70 p-1.5 text-ink-primary opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5 text-brand-lavender" />
              </div>
              <div className="pointer-events-none absolute bottom-3 left-4 right-4">
                <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                  {card.subtitle}
                </span>
                <span className="font-serif text-lg text-ink-primary leading-tight">
                  {card.title}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function AccommodationsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lightboxCard, setLightboxCard] = useState<WallCard | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!lightboxCard) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxCard(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxCard]);

  const row1 = useMemo(() => WALL_CARDS.filter((_, i) => i % 2 === 0), []);
  const row2 = useMemo(() => WALL_CARDS.filter((_, i) => i % 2 === 1), []);

  return (
    <>
      <section
        ref={sectionRef}
        aria-label="Accommodations Cinematic Multi-Image Showcase"
        className="relative overflow-hidden bg-surface-base pt-28 pb-16 text-ink-primary md:pt-36 md:pb-24"
      >
        <TopographicBackdrop />

        {/* Editorial Header */}
        <div className="container-fluid-luxury relative z-10 space-y-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
            {ACCOMMODATIONS_INTRO.subheadline}
          </p>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="heading-display lg:col-span-7 font-serif font-normal text-ink-primary">
              Find Your Perfect{" "}
              <span className="italic text-brand-lavender">Escape.</span>
            </h1>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                {ACCOMMODATIONS_INTRO.intro}
              </p>
              <div className="rounded-sm border border-brand-purple/35 bg-surface-elevated/80 px-4 py-2.5 text-xs leading-relaxed text-ink-secondary backdrop-blur-sm">
                <strong className="text-brand-lavender">Sanctuary Note:</strong>{" "}
                {RESORT_BRAND.story}
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Multi-Image Infinite Showcase */}
        {shouldReduceMotion ? (
          <div className="container-fluid-luxury relative z-10 mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ROOMS.map((r) => (
              <a
                key={r.id}
                href={`#${r.slug}`}
                className="violet-card-hover relative aspect-[4/3] overflow-hidden rounded-sm bg-surface-card"
              >
                <Image
                  src={r.image}
                  alt={r.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 20vw"
                  className="violet-card-img object-cover"
                />
              </a>
            ))}
          </div>
        ) : (
          <>
            {/* Mobile Touch Carousel */}
            <div className="relative z-10 mt-10 flex gap-4 overflow-x-auto px-5 pb-4 snap-x snap-mandatory no-scrollbar md:hidden">
              {WALL_CARDS.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setLightboxCard(card)}
                  className="violet-card-hover snap-start relative flex-none w-[78vw] aspect-[4/3] overflow-hidden rounded-sm bg-surface-card text-left"
                >
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    sizes="78vw"
                    className="violet-card-img object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, var(--scrim-to) 0%, transparent 55%)",
                    }}
                  />
                  <div className="pointer-events-none absolute bottom-3 left-4 right-4">
                    <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                      {card.subtitle}
                    </span>
                    <span className="font-serif text-lg text-ink-primary">
                      {card.title}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Desktop / Tablet / Ultrawide Multidirectional Floating Wall */}
            <div className="relative z-10 mt-12 hidden space-y-4 overflow-hidden py-4 md:block">
              <InfiniteWallRow
                cards={row1}
                vx={-32}
                vy={12}
                isInView={isInView}
                hoveredId={hoveredId}
                onHoverChange={setHoveredId}
                onSelect={setLightboxCard}
              />
              <InfiniteWallRow
                cards={row2}
                vx={26}
                vy={-10}
                isInView={isInView}
                hoveredId={hoveredId}
                onHoverChange={setHoveredId}
                onSelect={setLightboxCard}
              />
            </div>
          </>
        )}
      </section>

      {/* Fullscreen Lightbox Viewer Modal */}
      <AnimatePresence>
        {lightboxCard && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxCard.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: CINEMATIC_EASE }}
            onClick={() => setLightboxCard(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg md:p-10"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-sm border border-brand-lavender/50 bg-surface-card shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxCard(null)}
                aria-label="Close image viewer"
                className="absolute top-4 right-4 z-20 rounded-full bg-surface-base/80 p-2 text-ink-primary backdrop-blur-md transition-colors hover:text-brand-lavender"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-surface-base">
                <Image
                  src={lightboxCard.src}
                  alt={lightboxCard.title}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-subtle bg-surface-elevated px-6 py-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                    {lightboxCard.subtitle}
                  </p>
                  <h2 className="font-serif text-2xl text-ink-primary">
                    {lightboxCard.title}
                  </h2>
                </div>
                {lightboxCard.roomSlug && (
                  <a
                    href={`#${lightboxCard.roomSlug}`}
                    onClick={() => setLightboxCard(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-purple px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#101915] transition-colors hover:bg-brand-lavender hover:text-[#101915]"
                  >
                    <span>View Suite Details</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
