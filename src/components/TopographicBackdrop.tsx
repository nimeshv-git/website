import React from "react";

export function TopographicBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-midnight-grid opacity-80" />

      {/* Deep Forest Green ambient radial light */}
      <div
        className="absolute -top-32 left-1/5 h-[480px] w-[600px] rounded-full blur-[130px]"
        style={{ background: "var(--mist-forest)" }}
      />

      {/* Atmospheric Purple-Blue Gradient Mist Fog diffusing everywhere without affecting content */}
      <div
        className="animate-fog-drift absolute top-[12%] -left-24 h-[440px] w-[680px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle at 35% 45%, var(--mist-violet), var(--mist-blue) 55%, transparent 80%)",
        }}
      />
      <div
        className="animate-fog-drift-reverse absolute -bottom-24 right-[8%] h-[420px] w-[640px] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(circle at 60% 50%, var(--mist-blue), var(--mist-violet) 55%, transparent 80%)",
        }}
      />

      {/* Understated curved topographic contour lines */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-[0.14]"
      >
        <path
          d="M-80 220 C 260 120, 520 340, 880 210 C 1150 110, 1340 240, 1520 180"
          stroke="var(--accent-moss)"
          strokeWidth="1"
        />
        <path
          d="M-60 360 C 290 250, 580 470, 920 330 C 1180 220, 1350 360, 1520 290"
          stroke="var(--accent-moss)"
          strokeWidth="0.9"
        />
        <path
          d="M-100 540 C 240 430, 540 620, 900 490 C 1180 390, 1360 510, 1520 450"
          stroke="var(--accent-lavender)"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
        <path
          d="M-40 720 C 310 610, 620 790, 960 660 C 1220 560, 1380 680, 1520 620"
          stroke="var(--accent-moss)"
          strokeWidth="0.9"
        />
      </svg>
    </div>
  );
}
