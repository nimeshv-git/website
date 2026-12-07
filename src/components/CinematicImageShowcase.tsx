"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { CINEMATIC_EASE, LUXURY_EASE } from "@/lib/motion";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";

interface ShowcaseFrame {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
}

const SHOWCASE_FRAMES: ShowcaseFrame[] = [
  {
    id: "winter-mist-valley",
    title: "Emerald Mist at Dawn",
    category: "Scenery · Winter Highlands",
    caption:
      "Cool mountain fog drifting quietly over lush tea and spice slopes at sunrise.",
    image: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x.png",
    alt: "Misty green mountain forest valley in winter morning light",
  },
  {
    id: "ridge-safari",
    title: "Highland Jeep Safari",
    category: "Jeep Safari · Off-Road Trails",
    caption:
      "Guided 4x4 trails winding through mist-covered plantation ridges and forest lookouts.",
    image: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (1).png",
    alt: "Off-road safari expedition along wooded highland tracks",
  },
  {
    id: "wild-encounters",
    title: "Forest Wildlife Encounters",
    category: "Animal Interaction · Nature",
    caption:
      "Quiet dawn birdwatching and respectful wildlife sightings in their natural woodland habitat.",
    image: "/images/wildlife-01.jpg",
    alt: "Wildlife in lush natural forest surroundings",
  },
  {
    id: "foggy-night-sanctuary",
    title: "Fog-Kissed Night Sanctuary",
    category: "Night Foggy Scenery · Bonfire",
    caption:
      "Lantern warmth and crackling bonfires nestled beneath towering, mist-veiled trees.",
    image: "/images/Gemini_Generated_Image_92vtmh92vtmh92vt.png",
    alt: "Atmospheric foggy night forest scene with warm illumination",
  },
  {
    id: "spice-table-cuisine",
    title: "The Spice Table Harvest",
    category: "Food · Regional Culinary Craft",
    caption:
      "Authentic Kerala flavours, estate-grown spices, and comforting regional dishes.",
    image: "/images/Gemini_Generated_Image_gt91dugt91dugt91.png",
    alt: "Traditional regional culinary spread inspired by Kerala spices",
  },
  {
    id: "treehouse-canopy",
    title: "Elevated Canopy Living",
    category: "Architecture · Sanctuary",
    caption:
      "Timber-crafted suites hovering softly among ancient branches and winter clouds.",
    image: "/images/jungle-view-treehuts.jpg",
    alt: "Elevated jungle-view treehuts surrounded by dense green foliage",
  },
];

const INTERVAL_MS = 5400;

export function CinematicImageShowcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % SHOWCASE_FRAMES.length);
  }, []);

  useEffect(() => {
    const onVis = () => setTabVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || paused || !tabVisible) return;
    const id = setInterval(next, INTERVAL_MS);
    return () => clearInterval(id);
  }, [shouldReduceMotion, paused, tabVisible, next]);

  const active = SHOWCASE_FRAMES[index];
  const preloadNext = SHOWCASE_FRAMES[(index + 1) % SHOWCASE_FRAMES.length];

  return (
    <section
      aria-label="Cinematic Resort Experience Showcase"
      className="relative overflow-hidden bg-surface-forest py-24 text-ink-primary md:py-32"
    >
      <TopographicBackdrop />

      {/* Hidden Preload Image */}
      <div className="sr-only" aria-hidden="true">
        <Image src={preloadNext.image} alt="" width={16} height={16} />
      </div>

      <div className="container-fluid-luxury relative z-10">
        {/* Top Editorial Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
              Chapter 04 · Experience the Resort
            </p>
            <h2 className="heading-editorial font-serif text-ink-primary">
              Six Moments in{" "}
              <span className="italic text-brand-lavender">Midnight Mist</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume showcase autoplay" : "Pause showcase autoplay"}
            className="inline-flex items-center gap-2 self-start md:self-auto text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? "Resume Reel" : "Pause Reel"}</span>
          </button>
        </div>

        {/* 3D Perspective Stage */}
        <div
          className="mt-12 grid items-center gap-10 lg:grid-cols-12"
          style={{ perspective: "1400px" }}
        >
          <div className="lg:col-span-8">
            <div className="violet-card-hover relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.95,
                          z: -75,
                          rotateY: 3,
                        }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 1,
                          scale: 1,
                          z: 0,
                          rotateY: 0,
                        }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 1.03,
                          z: 35,
                          rotateY: -2,
                        }
                  }
                  transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
                  className="absolute inset-0 will-change-transform"
                >
                  <Image
                    src={active.image}
                    alt={active.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="violet-card-img object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, var(--scrim-to), transparent 55%)",
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-5 left-6 z-10 text-xs font-medium uppercase tracking-[0.22em] text-brand-lavender">
                0{index + 1} / 0{SHOWCASE_FRAMES.length}
              </div>
            </div>
          </div>

          {/* Synchronized Editorial Caption + Selector List */}
          <div className="lg:col-span-4 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                className="space-y-3"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
                  {active.category}
                </p>
                <h3 className="font-serif text-3xl text-ink-primary sm:text-4xl">
                  {active.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {active.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="space-y-2 border-t border-line-subtle pt-6">
              {SHOWCASE_FRAMES.map((frame, i) => {
                const isSelected = i === index;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`flex w-full items-center justify-between rounded-sm px-3 py-2 text-left text-xs transition-all ${
                      isSelected
                        ? "bg-brand-purple/20 text-ink-primary"
                        : "text-ink-muted hover:bg-surface-elevated hover:text-ink-primary"
                    }`}
                  >
                    <span className="font-medium">
                      <span className="mr-3 text-brand-lavender">0{i + 1}</span>
                      {frame.title}
                    </span>
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-lavender" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
