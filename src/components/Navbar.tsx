"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { Menu } from "lucide-react";
import { FullscreenNav } from "@/components/FullscreenNav";
import { ResortLogo } from "@/components/ResortLogo";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LUXURY_EASE } from "@/lib/motion";
import { triggerOpenConcierge } from "@/components/concierge/FloatingAIConcierge";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/accommodations", label: "Accommodations" },
  { href: "/products", label: "10xDS Products" },
  { href: "/settings", label: "Settings" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHeroTop = pathname === "/" && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isHeroTop
            ? "bg-gradient-to-b from-surface-base/75 via-surface-base/25 to-transparent"
            : "bg-surface-base/88 backdrop-blur-xl border-b border-line-subtle shadow-[0_12px_36px_-18px_rgba(0,0,0,0.35)]"
        }`}
      >
        <div className="container-fluid-luxury flex items-center justify-between py-4">
          {/* Left: Static Adaptive 10xResort.Ai Logo */}
          <Link
            href="/"
            aria-label="10xResort.Ai Home"
            className="group rounded-sm py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
          >
            <ResortLogo variant="auto" size="sm" />
          </Link>

          {/* Right: Borderless Navigation Links + Theme Toggle + Index */}
          <div className="flex items-center gap-5 lg:gap-7">
            <nav
              aria-label="Primary Navigation"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden md:flex items-center gap-6 lg:gap-8"
            >
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                const isHighlighted = hoveredHref ? hoveredHref === link.href : isActive;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHoveredHref(link.href)}
                    onFocus={() => setHoveredHref(link.href)}
                    onBlur={() => setHoveredHref(null)}
                    className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender rounded-sm"
                  >
                    <motion.span
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { y: hoveredHref === link.href ? -2 : 0 }
                      }
                      transition={{ duration: 0.25, ease: LUXURY_EASE }}
                      className={`inline-block transition-colors duration-300 ${
                        isActive
                          ? "text-ink-primary"
                          : "text-ink-secondary/75 group-hover:text-ink-primary"
                      }`}
                    >
                      {link.label}
                    </motion.span>

                    {isHighlighted && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : "navbar-underline"}
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-brand-purple via-brand-lavender to-moss"
                      />
                    )}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={triggerOpenConcierge}
                className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-secondary/75 transition-colors hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender rounded-sm"
              >
                <span>AI Concierge</span>
                <span className="mt-0.5 block h-[1.5px] w-0 bg-gradient-to-r from-brand-purple via-brand-lavender to-moss transition-all duration-300 group-hover:w-full" />
              </button>
            </nav>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOverlayOpen(true)}
              aria-label="Open navigation menu"
              className="group inline-flex h-9 w-9 items-center justify-center rounded-full text-brand-lavender transition-colors duration-300 hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
            >
              <Menu className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            </button>
          </div>
        </div>
      </header>

      <FullscreenNav isOpen={overlayOpen} onClose={() => setOverlayOpen(false)} />
    </>
  );
}
