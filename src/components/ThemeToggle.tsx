"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      className="group inline-flex h-9 w-9 items-center justify-center rounded-full border border-line-subtle bg-surface-elevated/70 text-ink-primary transition-all duration-300 hover:border-brand-lavender hover:text-brand-lavender focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lavender"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-brand-lavender transition-transform duration-300 group-hover:rotate-45" />
      ) : (
        <Moon className="h-4 w-4 text-brand-purple transition-transform duration-300 group-hover:-rotate-12" />
      )}
    </button>
  );
}
