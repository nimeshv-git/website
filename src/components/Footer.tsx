import React from "react";
import Link from "next/link";
import Image from "next/image";
import { RESORT_BRAND, CORPORATE_10XDS } from "@/data/resort-data";
import { ResortLogo } from "@/components/ResortLogo";
import { TopographicBackdrop } from "@/components/TopographicBackdrop";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line-subtle bg-surface-base text-ink-secondary">
      <TopographicBackdrop className="opacity-60" />

      <div className="container-fluid-luxury relative z-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand & Demo Note */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="inline-block py-1">
              <ResortLogo variant="auto" size="md" showPoweredBy={true} />
            </Link>
            <p className="font-serif text-lg italic text-ink-primary">
              {RESORT_BRAND.tagline}
            </p>
            <p className="text-xs leading-relaxed text-ink-muted">
              {RESORT_BRAND.demoDisclaimer}
            </p>

            {/* 10xDS Logo Attribution */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-lavender">
                Powered by 10xDS
              </span>
              <a
                href={CORPORATE_10XDS.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit 10xDS official website"
                className="inline-flex items-center rounded-sm bg-[#F2EFE8] px-2.5 py-1 transition-transform hover:scale-105"
              >
                <Image
                  src="/images/10xdslogoo.png"
                  alt="10xDS Official Logo"
                  width={84}
                  height={24}
                  className="h-5 w-auto object-contain"
                />
              </a>
            </div>
          </div>

          {/* Four-Route Navigation */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
              Explore
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/"
                  className="group relative inline-block text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none"
                >
                  <span>Home — The Sanctuary</span>
                  <span className="block h-px w-0 bg-brand-lavender transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link
                  href="/accommodations"
                  className="group relative inline-block text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none"
                >
                  <span>Accommodations</span>
                  <span className="block h-px w-0 bg-brand-lavender transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="group relative inline-block text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none"
                >
                  <span>10xDS Products</span>
                  <span className="block h-px w-0 bg-brand-lavender transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link
                  href="/settings"
                  className="group relative inline-block text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none"
                >
                  <span>Voice Settings</span>
                  <span className="block h-px w-0 bg-brand-lavender transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="group relative inline-block text-ink-secondary transition-colors hover:text-ink-primary focus-visible:outline-none"
                >
                  <span>Contact &amp; Enquiry</span>
                  <span className="block h-px w-0 bg-brand-lavender transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified 10xDS Corporate Contact & Offices */}
          <div className="md:col-span-5 space-y-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-brand-lavender">
              {CORPORATE_10XDS.brandName}
            </h2>
            <p className="text-sm text-ink-secondary">
              Official Corporate Email:{" "}
              <a
                href={`mailto:${CORPORATE_10XDS.email}`}
                className="text-brand-lavender underline-offset-4 hover:underline"
              >
                {CORPORATE_10XDS.email}
              </a>
            </p>
            <div className="grid gap-3.5 sm:grid-cols-2 text-xs text-ink-muted">
              {CORPORATE_10XDS.globalOffices.slice(0, 4).map((office) => (
                <div key={office.country} className="space-y-1">
                  <div className="font-semibold text-ink-primary">
                    {office.country}
                  </div>
                  <p className="leading-relaxed">{office.address}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-2 text-[11px]">
              {CORPORATE_10XDS.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink-muted transition-colors hover:text-brand-lavender"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line-subtle pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>{CORPORATE_10XDS.copyright}</p>
          <p>
            Demo Resort Experience ·{" "}
            <a
              href={CORPORATE_10XDS.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-lavender hover:underline underline-offset-4"
            >
              10xds.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
