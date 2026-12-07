"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";

const AMBIENT_IMAGES = [
  { src: "/images/hero-misty-highlands.jpg", alt: "Misty highland hills" },
  { src: "/images/jungle-view-treehuts.jpg", alt: "Jungle view treehuts" },
  { src: "/images/room-pool-villa.jpg", alt: "Private pool villa" },
  { src: "/images/intro-plantation-landscape.jpg", alt: "Plantation valley" },
  { src: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (4).png", alt: "Morning forest trail" },
];

export function SubpageHeroBackdrop() {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !trackRef.current) return;
    let rafId = 0;
    let x = 0;
    let last = performance.now();
    let visible = document.visibilityState === "visible";

    const onVis = () => {
      visible = document.visibilityState === "visible";
    };
    document.addEventListener("visibilitychange", onVis);

    const tick = (now: number) => {
      if (!visible) {
        last = now;
        rafId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const el = trackRef.current;
      if (!el) return;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        x -= 24 * dt;
        if (x <= -half) x += half;
        const y = Math.sin(now * 0.0004) * 10;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  const list = [...AMBIENT_IMAGES, ...AMBIENT_IMAGES];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.14]"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center gap-6 pt-12 will-change-transform"
      >
        {list.map((img, i) => (
          <div
            key={`${img.src}-${i}`}
            className="relative h-64 w-80 flex-none overflow-hidden rounded-sm"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="320px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
