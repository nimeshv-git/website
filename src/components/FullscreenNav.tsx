"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { LUXURY_EASE, CINEMATIC_EASE } from "@/lib/motion";
import { RESORT_BRAND, CORPORATE_10XDS } from "@/data/resort-data";
import { ResortLogo } from "@/components/ResortLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { triggerOpenConcierge } from "@/components/concierge/FloatingAIConcierge";

interface FullscreenNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_ITEMS = [
  {
    href: "/",
    number: "01",
    label: "Home",
    subtitle: "The Sanctuary · Misty Highlands & Living Canvas",
    preview: "/images/hero-misty-highlands.jpg",
  },
  {
    href: "/accommodations",
    number: "02",
    label: "Accommodations",
    subtitle: "Treehouses, Pool Villas, Heritage & Cave Suites",
    preview: "/images/room-pool-villa.jpg",
  },
  {
    href: "/products",
    number: "03",
    label: "10xDS Products",
    subtitle: "Digital Solutions & Upcoming Product Showcase",
    preview: "/images/intro-plantation-landscape.jpg",
  },
  {
    href: "/settings",
    number: "04",
    label: "Settings",
    subtitle: "Voice Provider Selection (Vapi / LiveKit)",
    preview: "/images/room-serenity-cottage.jpg",
  },
  {
    href: "/contact",
    number: "05",
    label: "Contact",
    subtitle: "Plan Your Escape · 10xDS Verified Corporate Desk",
    preview: "/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (4).png",
  },
];

export function FullscreenNav({ isOpen, onClose }: FullscreenNavProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const routeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.href === pathname)
  );
  const activeIdx = hoveredIdx ?? routeIdx;

  const handleClose = () => {
    setHoveredIdx(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHoveredIdx(null);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const activeItem = NAV_ITEMS[activeIdx] ?? NAV_ITEMS[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Resort Navigation"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
          }
          animate={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, clipPath: "inset(0 0 0% 0)" }
          }
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
          }
          transition={{ duration: 0.65, ease: CINEMATIC_EASE }}
          className="fixed inset-0 z-[70] flex flex-col justify-between bg-surface-base text-ink-primary overflow-y-auto"
        >
          <TopographicBackdrop />

          {/* Top Bar */}
          <div className="container-fluid-luxury relative z-10 flex items-center justify-between py-5">
            <Link
              href="/"
              onClick={handleClose}
              className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
            >
              <ResortLogo variant="auto" size="sm" />
            </Link>

            <div className="flex items-center gap-4">
              <ThemeToggle />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close navigation overlay"
                className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-brand-lavender transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender rounded-sm px-2 py-1"
              >
                <span>Close</span>
                <X className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
              </button>
            </div>
          </div>

          {/* Main Split Content */}
          <div className="container-fluid-luxury relative z-10 grid flex-1 items-center gap-12 py-8 lg:grid-cols-12">
            <nav aria-label="Fullscreen Menu Links" className="lg:col-span-7 space-y-5">
              <p className="text-[11px] uppercase tracking-[0.26em] text-brand-lavender">
                Navigation Index
              </p>
              <ul className="space-y-3">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = pathname === item.href;
                  return (
                    <motion.li
                      key={item.href}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.1 + idx * 0.07,
                        ease: LUXURY_EASE,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={handleClose}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onFocus={() => setHoveredIdx(idx)}
                        className="group flex items-baseline gap-5 py-2 focus-visible:outline-none"
                      >
                        <span className="font-sans text-xs tracking-[0.2em] text-brand-lavender/80 transition-colors group-hover:text-brand-lavender">
                          {item.number}
                        </span>
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span
                              className={`font-serif text-3xl sm:text-5xl xl:text-6xl tracking-tight transition-all duration-300 ${
                                activeIdx === idx || isActive
                                  ? "text-ink-primary translate-x-2"
                                  : "text-ink-muted group-hover:text-ink-primary"
                              }`}
                            >
                              {item.label}
                            </span>
                            <ArrowUpRight className="h-6 w-6 text-brand-lavender opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                          </div>
                          <p className="text-xs tracking-wide text-ink-muted">
                            {item.subtitle}
                          </p>
                        </div>
                      </Link>
                    </motion.li>
                  );
                })}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      triggerOpenConcierge();
                    }}
                    className="group flex items-baseline gap-5 py-2 text-left focus-visible:outline-none"
                  >
                    <span className="font-sans text-xs tracking-[0.2em] text-brand-lavender/80 transition-colors group-hover:text-brand-lavender">
                      06
                    </span>
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-3xl sm:text-5xl xl:text-6xl tracking-tight text-ink-muted transition-all duration-300 group-hover:text-ink-primary group-hover:translate-x-2">
                          AI Concierge
                        </span>
                        <ArrowUpRight className="h-6 w-6 text-brand-lavender opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                      </div>
                      <p className="text-xs tracking-wide text-ink-muted">
                        Open Interactive Voice, Chat &amp; Optional Avatar Popup
                      </p>
                    </div>
                  </button>
                </li>
              </ul>
            </nav>

            {/* Interactive Image Preview Panel (Desktop) */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="violet-card-hover relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-card">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeItem.preview}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 1.06 }
                    }
                    animate={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
                    }
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeItem.preview}
                      alt={activeItem.label}
                      fill
                      sizes="40vw"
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
                <div className="absolute bottom-6 left-6 right-6 z-10 space-y-1">
                  <div className="text-[10px] uppercase tracking-[0.22em] text-brand-lavender">
                    Chapter {activeItem.number}
                  </div>
                  <div className="font-serif text-2xl text-ink-primary">
                    {activeItem.label}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="container-fluid-luxury relative z-10 flex flex-col gap-3 border-t border-line-subtle py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <span>{RESORT_BRAND.tagline}</span>
            <div className="flex items-center gap-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-brand-lavender">
                Powered by
              </span>
              <span className="inline-flex items-center rounded-sm bg-[#F2EFE8] px-2 py-0.5">
                <Image
                  src="/images/10xdslogoo.png"
                  alt={CORPORATE_10XDS.brandName}
                  width={80}
                  height={22}
                  className="h-4 w-auto object-contain"
                />
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
