import type { Variants, Transition } from "framer-motion";

export const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const CINEMATIC_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const LUXURY_TRANSITION: Transition = {
  duration: 0.9,
  ease: LUXURY_EASE,
};

export const CINEMATIC_TRANSITION: Transition = {
  duration: 1.05,
  ease: CINEMATIC_EASE,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.18,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: LUXURY_EASE },
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: LUXURY_EASE },
  },
};

export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: CINEMATIC_EASE },
  },
};

export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: CINEMATIC_EASE },
  },
};

export const imageScaleReveal: Variants = {
  hidden: {
    opacity: 0.25,
    scale: 1.09,
    clipPath: "inset(10% 0% 10% 0%)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.15, ease: CINEMATIC_EASE },
  },
};

export const splitLineReveal: Variants = {
  hidden: { y: "105%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: LUXURY_EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};
