import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import {
  PRODUCTS_PAGE_COPY,
  PRODUCT_SLOTS,
  ABOUT_10XDS,
  SERVICES_10XDS,
  SOLUTIONS_INDUSTRIES_10XDS,
  SOLUTIONS_FUNCTIONS_10XDS,
} from "@/data/products-data";
import { CORPORATE_10XDS } from "@/data/resort-data";
import { PageTransition, ClipRevealImage } from "@/components/MotionPrimitives";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { SubpageHeroBackdrop } from "@/components/SubpageHeroBackdrop";

export const metadata = {
  title: "10xDS Products & Solutions | 10xResort.Ai",
  description:
    "Explore Exponential Digital Solutions (10xDS) services, industry & functional solutions, and extensible product showcase slots.",
};

export default function ProductsPage() {
  return (
    <PageTransition>
      {/* Editorial Hero with Continuous Ambient Image Motion */}
      <section className="relative overflow-hidden bg-surface-base pt-36 pb-16 text-ink-primary md:pt-44 md:pb-24">
        <SubpageHeroBackdrop />
        <TopographicBackdrop />

        <div className="container-fluid-luxury relative z-10">
          <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl space-y-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
                {PRODUCTS_PAGE_COPY.eyebrow}
              </p>

              <h1 className="heading-display font-serif font-normal text-ink-primary">
                {PRODUCTS_PAGE_COPY.headlineTop}{" "}
                <span className="italic text-brand-lavender">
                  {PRODUCTS_PAGE_COPY.headlineAccent}
                </span>
              </h1>

              <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {PRODUCTS_PAGE_COPY.intro}
              </p>
            </div>

            {/* Official 10xDS Brand Card */}
            <div className="shrink-0">
              <a
                href={CORPORATE_10XDS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="violet-card-hover inline-flex flex-col items-start md:items-end gap-3 rounded-sm bg-surface-card p-6 backdrop-blur-sm"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                  Presented by
                </span>
                <span className="inline-flex items-center rounded-sm bg-[#F2EFE8] px-4 py-2.5">
                  <Image
                    src="/images/10xdslogoo.png"
                    alt="10xDS Official Logo"
                    width={140}
                    height={40}
                    className="h-8 w-auto object-contain"
                  />
                </span>
                <span className="text-xs text-ink-muted">
                  {CORPORATE_10XDS.brandName}
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Official 10xDS About, Services & Solutions Directory */}
      <section className="relative bg-surface-elevated py-20 text-ink-primary md:py-28">
        <TopographicBackdrop className="opacity-55" />

        <div className="container-fluid-luxury relative z-10 space-y-20">
          {/* About 10xDS Editorial Feature */}
          <ScrollReveal
            variant="fadeUp"
            className="grid gap-10 border-b border-line-subtle pb-16 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-5 space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
                Corporate Overview
              </p>
              <h2 className="heading-editorial font-serif text-ink-primary">
                {ABOUT_10XDS.heading}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
                {ABOUT_10XDS.description}
              </p>
              <a
                href={ABOUT_10XDS.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-lavender transition-colors hover:text-ink-primary"
              >
                <span>{ABOUT_10XDS.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </ScrollReveal>

          {/* Services, Industries & Functions Editorial Columns */}
          <div className="grid gap-12 md:grid-cols-3">
            {/* Our Services */}
            <ScrollReveal variant="fadeUp" className="space-y-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
                Our Services
              </h3>
              <ul className="space-y-3 border-t border-line-subtle pt-5">
                {SERVICES_10XDS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-1 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-brand-lavender opacity-60 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Solutions — Industries */}
            <ScrollReveal variant="fadeUp" delay={0.08} className="space-y-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
                Solutions — Industries
              </h3>
              <ul className="space-y-3 border-t border-line-subtle pt-5">
                {SOLUTIONS_INDUSTRIES_10XDS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-1 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-brand-lavender opacity-60 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            {/* Solutions — Functions */}
            <ScrollReveal variant="fadeUp" delay={0.16} className="space-y-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
                Solutions — Functions
              </h3>
              <ul className="space-y-3 border-t border-line-subtle pt-5">
                {SOLUTIONS_FUNCTIONS_10XDS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-1 text-sm text-ink-secondary transition-colors hover:text-ink-primary"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-brand-lavender opacity-60 transition-all group-hover:opacity-100 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Extensible Product Showcase Slots */}
      <section className="relative bg-surface-base py-20 text-ink-primary md:py-28">
        <TopographicBackdrop className="opacity-45" />

        <div className="container-fluid-luxury relative z-10 space-y-16 md:space-y-24">
          <div className="rounded-sm border border-brand-purple/35 bg-surface-elevated/85 px-5 py-3.5 text-xs leading-relaxed text-ink-secondary">
            <strong className="text-brand-lavender">Extensible Showcase:</strong>{" "}
            {PRODUCTS_PAGE_COPY.placeholderBanner}
          </div>

          {PRODUCT_SLOTS.map((slot, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={slot.id}
                className="grid items-center gap-10 border-t border-line-subtle pt-16 lg:grid-cols-12 lg:gap-16 first:border-t-0 first:pt-0"
              >
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ClipRevealImage className="violet-card-hover group relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface-card">
                    <Image
                      src={slot.previewImage}
                      alt={slot.previewAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="violet-card-img object-cover opacity-80"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, var(--scrim-to) 0%, transparent 65%)",
                      }}
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                      <span>Screenshot / Demo Frame {slot.slotNumber}</span>
                      <span>{slot.statusLabel}</span>
                    </div>
                  </ClipRevealImage>
                </div>

                <div
                  className={`lg:col-span-6 space-y-5 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ScrollReveal variant="fadeUp">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-lavender">
                      <span>{slot.slotNumber}</span>
                      <span aria-hidden="true">·</span>
                      <span>{slot.categoryPlaceholder}</span>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.06}>
                    <h2 className="heading-sub font-serif text-ink-primary">
                      {slot.titlePlaceholder}
                    </h2>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.12}>
                    <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                      {slot.summaryPlaceholder}
                    </p>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.18}>
                    <div className="space-y-2.5 border-y border-line-subtle py-4">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted">
                        <Layers className="h-3.5 w-3.5 text-brand-lavender" />
                        <span>Reserved Feature &amp; Capability Slots</span>
                      </div>
                      <ul className="grid grid-cols-1 gap-2 text-xs text-ink-secondary sm:grid-cols-2">
                        {slot.featureSlots.map((feat) => (
                          <li key={feat} className="flex items-center gap-2">
                            <Sparkles className="h-3 w-3 text-brand-lavender shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal variant="fadeUp" delay={0.22}>
                    <div className="flex flex-wrap items-center gap-6 pt-1">
                      <Link
                        href={slot.ctaHref}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-ink-primary px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-surface-base transition-colors hover:bg-brand-lavender hover:text-[#0B0D0C]"
                      >
                        <span>Enquire with 10xDS</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <span className="text-xs text-ink-muted">
                        {slot.demoLinkLabel}
                      </span>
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
