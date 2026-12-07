import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RESORT_BRAND } from "@/data/resort-data";
import { PageTransition } from "@/components/MotionPrimitives";
import { HeroSlider } from "@/components/HeroSlider";
import { WelcomeSection } from "@/components/WelcomeSection";
import { CinematicImageShowcase } from "@/components/CinematicImageShowcase";
import { ResortChroniclesGallery } from "@/components/ResortChroniclesGallery";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { ResortLogo } from "@/components/ResortLogo";

export default function HomePage() {
  return (
    <PageTransition>
      {/* Chapter 01: Cinematic Hero with Floating Depth Cards */}
      <HeroSlider />

      {/* Chapter 02 & 03: Framed Image Expansion into Fullscreen + Horizontal Sanctuaries */}
      <WelcomeSection />

      {/* Chapter 04: 3D Depth Autoplay Showcase */}
      <CinematicImageShowcase />

      {/* Experiences, Dining, Facilities & Infinite Multidirectional Canvas */}
      <ResortChroniclesGallery />

      {/* Chapter 05: Concluding Atmospheric Invitation */}
      <section className="relative overflow-hidden bg-surface-base py-28 text-ink-primary md:py-36">
        <div className="absolute inset-0 opacity-24">
          <Image
            src="/images/Gemini_Generated_Image_92vtmh92vtmh92vt.png"
            alt="Illuminated hillside villas in misty highlands at 10xResort.Ai"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--scrim-to), var(--scrim-via), var(--scrim-from))",
          }}
        />
        <TopographicBackdrop />

        <div className="container-fluid-luxury relative z-10 flex flex-col items-center text-center">
          <ScrollReveal variant="fadeUp" className="max-w-3xl space-y-7">
            <div className="mx-auto flex flex-col items-center gap-3">
              <ResortLogo variant="auto" size="md" showPoweredBy={true} />
            </div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brand-lavender">
              Chapter 05 · The Invitation
            </p>

            <h2 className="heading-editorial font-serif text-ink-primary">
              Step Into the{" "}
              <span className="italic text-brand-lavender">Misty Highlands</span>
            </h2>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-ink-secondary">
              {RESORT_BRAND.story}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-3">
              <Link
                href="/accommodations"
                className="group inline-flex items-center gap-3 rounded-full bg-ink-primary px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-surface-base transition-all hover:bg-brand-lavender hover:text-[#0B0D0C]"
              >
                <span>Explore Accommodations</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="group relative py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-secondary transition-colors hover:text-ink-primary"
              >
                <span>Contact 10xDS</span>
                <span className="mt-1 block h-px w-full origin-left scale-x-50 bg-brand-lavender transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
