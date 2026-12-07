"use client";

import React from "react";
import { useTheme } from "@/components/ThemeProvider";

interface ResortLogoProps {
  variant?: "auto" | "dark" | "light";
  size?: "sm" | "md" | "lg";
  showPoweredBy?: boolean;
  className?: string;
}

export function ResortLogo({
  variant = "auto",
  size = "md",
  showPoweredBy = false,
  className = "",
}: ResortLogoProps) {
  const { theme } = useTheme();
  const isDarkBg = variant === "auto" ? theme === "dark" : variant === "dark";

  const textColor = isDarkBg ? "text-[#F5F0E5]" : "text-[#101915]";
  const aiColor = isDarkBg ? "text-[#E5B45B]" : "text-[#9A6118]";
  const subColor = isDarkBg ? "text-[#A8B3A0]" : "text-[#526758]";

  const sizeClasses =
    size === "lg"
      ? "text-3xl sm:text-4xl"
      : size === "sm"
      ? "text-lg sm:text-xl"
      : "text-xl sm:text-2xl";

  const svgWidth = size === "lg" ? 196 : size === "sm" ? 128 : 154;

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="relative inline-flex items-baseline leading-none">
        <svg
          width={svgWidth}
          height={size === "lg" ? 42 : 28}
          viewBox="0 0 180 40"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2 -left-1.5 overflow-visible"
        >
          <defs>
            <linearGradient id="resortStaticWave" x1="0%" y1="50%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C98A35" />
              <stop offset="55%" stopColor="#E5B45B" />
              <stop offset="100%" stopColor="#304B3A" />
            </linearGradient>
          </defs>
          <path
            d="M 4 30 C 26 36, 40 12, 58 22 C 74 31, 98 33, 134 28 C 154 25, 168 20, 176 16"
            stroke="url(#resortStaticWave)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 18 24 C 34 8, 52 34, 78 24"
            stroke="#C98A35"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>

        <span
          className={`relative z-10 font-serif font-medium tracking-tight ${sizeClasses} ${textColor}`}
        >
          <span className="font-semibold tracking-[-0.03em]">10x</span>
          <span className="font-normal">Resort</span>
          <span className={`italic font-semibold ${aiColor}`}>.Ai</span>
        </span>
      </div>

      {showPoweredBy && (
        <span
          className={`mt-2.5 text-[9px] font-medium uppercase tracking-[0.26em] ${subColor}`}
        >
          Powered by <span className={aiColor}>10xDS</span>
        </span>
      )}
    </div>
  );
}
