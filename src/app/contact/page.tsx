"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Info, CheckCircle2 } from "lucide-react";
import {
  CORPORATE_10XDS,
  DEMO_RESORT_CONTACT,
  RESORT_BRAND,
} from "@/data/resort-data";
import { PageTransition } from "@/components/MotionPrimitives";
import { ScrollReveal } from "@/components/ScrollReveal";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";
import { SubpageHeroBackdrop } from "@/components/SubpageHeroBackdrop";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Editorial Hero with Official 10xDS Logo */}
      <section className="relative overflow-hidden bg-surface-base pt-36 pb-16 text-ink-primary md:pt-44 md:pb-20">
        <SubpageHeroBackdrop />
        <TopographicBackdrop />
        <div className="container-fluid-luxury relative z-10">
          <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-brand-lavender">
                {DEMO_RESORT_CONTACT.cta}
              </p>
              <h1 className="heading-display mt-4 font-serif font-normal text-ink-primary">
                Contact &amp;{" "}
                <span className="italic text-brand-lavender">Demo Enquiry</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-secondary">
                This website is a demo showcase for{" "}
                <strong>{RESORT_BRAND.name}</strong>, powered by{" "}
                <strong>{CORPORATE_10XDS.brandName}</strong>. Below you will
                find verified corporate contact details for 10xDS alongside
                clearly labelled fictional resort placeholders.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={CORPORATE_10XDS.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit 10xDS Official Website"
                className="violet-card-hover inline-flex flex-col items-start md:items-end gap-3 rounded-sm bg-surface-card p-6 backdrop-blur-sm"
              >
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                  Powered by
                </span>
                <span className="inline-flex items-center rounded-sm bg-[#F2EFE8] px-4 py-2.5">
                  <Image
                    src="/images/10xdslogoo.png"
                    alt="10xDS Official Logo"
                    width={148}
                    height={42}
                    className="h-9 w-auto object-contain"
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

      {/* Main Content */}
      <section className="relative bg-surface-elevated text-ink-primary py-20 md:py-24">
        <div className="container-fluid-luxury">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Column: Verified 10xDS + Demo Placeholders */}
            <div className="lg:col-span-5 space-y-8">
              <ScrollReveal
                variant="fadeUp"
                className="rounded-sm border border-line-subtle bg-surface-card p-7 space-y-5 shadow-xl"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line-subtle pb-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center rounded-sm bg-[#F2EFE8] px-2.5 py-1">
                      <Image
                        src="/images/10xdslogoo.png"
                        alt="10xDS Official Logo"
                        width={96}
                        height={28}
                        className="h-5 w-auto object-contain"
                      />
                    </span>
                    <h2 className="font-serif text-2xl text-ink-primary">
                      Corporate Contact
                    </h2>
                  </div>
                  <span className="rounded-full bg-brand-purple/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-brand-lavender">
                    Verified
                  </span>
                </div>

                <div className="space-y-4 text-sm text-ink-secondary">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-brand-lavender shrink-0" />
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                        Official Email
                      </div>
                      <a
                        href={`mailto:${CORPORATE_10XDS.email}`}
                        className="font-semibold text-ink-primary underline-offset-4 hover:text-brand-lavender hover:underline"
                      >
                        {CORPORATE_10XDS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 text-brand-lavender shrink-0" />
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                        Official Phone Lines
                      </div>
                      {CORPORATE_10XDS.phones.map((p) => (
                        <div key={p.number} className="text-xs">
                          <span className="text-ink-muted">{p.region}: </span>
                          <a
                            href={p.href}
                            className="font-semibold text-ink-primary hover:text-brand-lavender hover:underline"
                          >
                            {p.number}
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-brand-lavender shrink-0" />
                    <div className="space-y-2">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                        Global Office Locations
                      </div>
                      {CORPORATE_10XDS.globalOffices.map((office) => (
                        <div key={office.country} className="text-xs leading-relaxed">
                          <span className="font-semibold text-ink-primary">
                            {office.country}:{" "}
                          </span>
                          <span className="text-ink-muted">{office.address}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Fictional Resort Demo Placeholders */}
              <ScrollReveal
                variant="fadeUp"
                delay={0.1}
                className="rounded-sm border border-moss/35 bg-surface-forest/70 p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-serif text-xl text-ink-primary">
                    10xResort Demo Details
                  </h2>
                  <span className="rounded-full bg-moss/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-primary">
                    Placeholder
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  The resort details below are fictional placeholders from the
                  demo content file and not an operating property.
                </p>
                <dl className="space-y-2 text-xs text-ink-secondary">
                  <div>
                    <dt className="font-semibold text-ink-primary">Demo Phone:</dt>
                    <dd>{DEMO_RESORT_CONTACT.phone}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink-primary">Demo Email:</dt>
                    <dd>{DEMO_RESORT_CONTACT.email}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-ink-primary">
                      Check-in / Check-out:
                    </dt>
                    <dd>
                      {DEMO_RESORT_CONTACT.checkIn} ·{" "}
                      {DEMO_RESORT_CONTACT.checkOut}
                    </dd>
                  </div>
                </dl>
              </ScrollReveal>
            </div>

            {/* Right Column: Frontend Demo Contact Form */}
            <div className="lg:col-span-7">
              <ScrollReveal
                variant="fadeUp"
                delay={0.08}
                className="rounded-sm border border-line-subtle bg-surface-card p-8 md:p-10 shadow-xl"
              >
                <h2 className="font-serif text-3xl text-ink-primary">
                  Send a Demo Enquiry
                </h2>
                <p className="mt-2 flex items-start gap-2 text-xs text-ink-muted">
                  <Info className="mt-0.5 h-4 w-4 text-brand-lavender shrink-0" />
                  <span>
                    Frontend demo form only: submissions are validated in your
                    browser and are not sent to a backend server.
                  </span>
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-sm border border-brand-lavender/35 bg-surface-forest/60 p-6 text-ink-primary space-y-3">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="h-5 w-5 text-brand-lavender" />
                      <span>Demo Form Validated</span>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-secondary">
                      Thank you, <strong>{name}</strong>. This is a
                      frontend-only demo, so no message was transmitted. For
                      real enquiries, please email{" "}
                      <a
                        href={`mailto:${CORPORATE_10XDS.email}`}
                        className="text-brand-lavender underline font-medium"
                      >
                        {CORPORATE_10XDS.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setSubject("");
                        setMessage("");
                      }}
                      className="rounded-full border border-brand-lavender/50 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-lavender hover:bg-brand-lavender hover:text-[#0B0D0C] transition-colors"
                    >
                      Reset Demo Form
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8 space-y-6"
                  >
                    {error && (
                      <div
                        role="alert"
                        className="rounded-sm border border-red-400/40 bg-red-950/30 px-4 py-3 text-xs font-medium text-red-400"
                      >
                        {error}
                      </div>
                    )}

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-secondary"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-2 w-full rounded-sm border border-line-subtle bg-surface-base px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-brand-lavender focus:outline-none focus:ring-1 focus:ring-brand-lavender"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-secondary"
                        >
                          Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-2 w-full rounded-sm border border-line-subtle bg-surface-base px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-brand-lavender focus:outline-none focus:ring-1 focus:ring-brand-lavender"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-secondary"
                      >
                        Subject *
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Mistwood Canopy Treehouse Enquiry (Demo)"
                        className="mt-2 w-full rounded-sm border border-line-subtle bg-surface-base px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-brand-lavender focus:outline-none focus:ring-1 focus:ring-brand-lavender"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-secondary"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your questions or feedback..."
                        className="mt-2 w-full rounded-sm border border-line-subtle bg-surface-base px-4 py-3 text-sm text-ink-primary placeholder:text-ink-muted/60 focus:border-brand-lavender focus:outline-none focus:ring-1 focus:ring-brand-lavender"
                      />
                    </div>

                    <button
                      type="submit"
                      className="rounded-full bg-ink-primary px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-surface-base transition-colors hover:bg-brand-lavender hover:text-[#0B0D0C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
                    >
                      Validate Demo Enquiry
                    </button>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
