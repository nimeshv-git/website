import React from "react";
import Image from "next/image";
import { Compass, Utensils, Sparkles } from "lucide-react";
import { ACTIVITIES, DINING, FACILITIES } from "@/data/resort-data";
import { ScrollReveal } from "@/components/ScrollReveal";
import { InfiniteMotionCanvas } from "@/components/InfiniteMotionCanvas";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";

export function ResortChroniclesGallery() {
  return (
    <>
      {/* Experiences, Dining & Facilities Editorial Pillars */}
      <section className="relative bg-surface-elevated text-ink-primary py-24 md:py-32">
        <TopographicBackdrop className="opacity-50" />

        <div className="container-fluid-luxury relative z-10">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Activities */}
            <ScrollReveal variant="fadeUp" className="space-y-6">
              <div className="violet-card-hover group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface-card">
                <Image
                  src="/images/Gemini_Generated_Image_xs5xgcxs5xgcxs5x (1).png"
                  alt="Jeep safari and misty forest nature trails"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="violet-card-img object-cover"
                />
              </div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                <Compass className="h-4 w-4" />
                <span>Activities</span>
              </div>
              <h3 className="font-serif text-3xl text-ink-primary">
                Nature-Led Experiences
              </h3>
              <ul className="space-y-2 text-sm text-ink-secondary">
                {ACTIVITIES.map((act) => (
                  <li key={act} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-moss shrink-0" />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Dining */}
            <ScrollReveal variant="fadeUp" delay={0.1} className="space-y-6">
              <div className="violet-card-hover group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface-card">
                <Image
                  src="/images/Gemini_Generated_Image_gt91dugt91dugt91.png"
                  alt="Regional flavours and dining at The Spice Table"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="violet-card-img object-cover"
                />
              </div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                <Utensils className="h-4 w-4" />
                <span>Dining</span>
              </div>
              <h3 className="font-serif text-3xl text-ink-primary">{DINING.name}</h3>
              <p className="text-sm leading-relaxed text-ink-secondary">
                {DINING.shortDescription}
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                {DINING.fullDescription}
              </p>
            </ScrollReveal>

            {/* Facilities */}
            <ScrollReveal variant="fadeUp" delay={0.2} className="space-y-6">
              <div className="violet-card-hover group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface-card">
                <Image
                  src="/images/exp-wellness-bonfire.jpg"
                  alt="Serene wellness sanctuary and lounge facilities"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="violet-card-img object-cover"
                />
              </div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                <Sparkles className="h-4 w-4" />
                <span>Facilities</span>
              </div>
              <h3 className="font-serif text-3xl text-ink-primary">
                Thoughtful Amenities
              </h3>
              <ul className="space-y-2 text-sm text-ink-secondary">
                {FACILITIES.map((fac) => (
                  <li key={fac} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-moss shrink-0" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Continuous Multidirectional Infinite-Moving Photographic Universe */}
      <InfiniteMotionCanvas />
    </>
  );
}
