import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, Users, Check } from "lucide-react";
import { ROOMS } from "@/data/resort-data";
import { PageTransition, ClipRevealImage } from "@/components/MotionPrimitives";
import { ScrollReveal } from "@/components/ScrollReveal";
import { AccommodationsHero } from "@/components/AccommodationsHero";
import { AccommodationsScrollExpansion } from "@/components/AccommodationsScrollExpansion";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";

export const metadata = {
  title: "Accommodations | 10xResort.Ai (Demo)",
  description:
    "Explore Mistwood Canopy Treehouse, Azure Private Pool Villa, Spicewood Heritage Villa, TerraStone Cave Suite, and Highland Serenity Cottage.",
};

export default function AccommodationsPage() {
  return (
    <PageTransition>
      {/* Multi-Image Infinite Cinematic Hero Showcase */}
      <AccommodationsHero />

      {/* Scroll-Driven Image Expansion Transition */}
      <AccommodationsScrollExpansion />

      {/* Alternating Editorial Room Sections */}
      <section className="relative bg-surface-elevated text-ink-primary py-20 md:py-28">
        <TopographicBackdrop className="opacity-55" />

        <div className="container-fluid-luxury relative z-10 space-y-24 md:space-y-32">
          {ROOMS.map((room, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={room.id}
                id={room.slug}
                className="scroll-mt-28 grid items-center gap-10 border-t border-line-subtle pt-16 lg:grid-cols-12 lg:gap-16 first:border-t-0 first:pt-0"
              >
                {/* Image Column with Consistent Sitewide Violet Hover */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ClipRevealImage className="violet-card-hover group relative aspect-[4/3] w-full rounded-sm bg-surface-card">
                    <Image
                      src={room.image}
                      alt={room.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="violet-card-img object-cover"
                    />
                  </ClipRevealImage>
                </div>

                {/* Details Column */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ScrollReveal variant="fadeUp">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                      <span>0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>Demo Rate: {room.rate}</span>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.06}>
                    <h2 className="heading-sub font-serif text-ink-primary">
                      {room.name}
                    </h2>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.1}>
                    <div className="flex flex-wrap gap-6 border-y border-line-subtle py-3.5 text-xs text-ink-secondary">
                      <div className="flex items-center gap-2">
                        <Maximize2 className="h-4 w-4 text-brand-lavender" />
                        <span>
                          <strong>Area:</strong> {room.area}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-brand-lavender" />
                        <span>
                          <strong>Occupancy:</strong> {room.occupancy}
                        </span>
                      </div>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.14}>
                    <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {room.description}
                    </p>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.18}>
                    <div className="space-y-2.5">
                      <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                        Features &amp; Amenities
                      </h3>
                      <ul className="grid grid-cols-1 gap-1.5 text-xs text-ink-secondary sm:grid-cols-2">
                        {room.features.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 text-moss shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.22}>
                    <p className="text-xs text-ink-muted">
                      <strong className="text-ink-primary">Ideal for:</strong>{" "}
                      {room.idealFor}
                    </p>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.25}>
                    <div className="pt-2">
                      <Link
                        href={`/contact?enquiry=${encodeURIComponent(room.name)}`}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-ink-primary px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-surface-base transition-colors hover:bg-brand-lavender hover:text-[#0B0D0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
                      >
                        <span>Enquire / Contact Us</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </ScrollReveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
}
