"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export function VioletCursorCubes() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setSize();

    const target = { x: width * 0.5, y: height * 0.4, active: false };
    const current = { x: width * 0.5, y: height * 0.4, alpha: 0 };
    let rafId = 0;
    let visible = document.visibilityState === "visible";

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = true;
    };

    const onPointerLeave = () => {
      target.active = false;
    };

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
    };

    const cellSize = 72;

    const draw = () => {
      if (!visible) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      current.x += (target.x - current.x) * 0.11;
      current.y += (target.y - current.y) * 0.11;
      const targetAlpha = target.active ? 1 : 0;
      current.alpha += (targetAlpha - current.alpha) * 0.06;

      ctx.clearRect(0, 0, width, height);

      if (current.alpha > 0.01) {
        const isLight =
          document.documentElement.getAttribute("data-theme") === "light";

        const baseCol = Math.floor(current.x / cellSize);
        const baseRow = Math.floor(current.y / cellSize);

        for (let dx = -2; dx <= 2; dx++) {
          for (let dy = -2; dy <= 2; dy++) {
            const col = baseCol + dx;
            const row = baseRow + dy;
            const cx = col * cellSize + cellSize / 2;
            const cy = row * cellSize + cellSize / 2;

            const dist = Math.hypot(cx - current.x, cy - current.y);
            const falloff = Math.max(0, 1 - dist / (cellSize * 2.5));
            if (falloff <= 0) continue;

            const intensity = falloff * falloff * current.alpha;
            const fillAlpha = (isLight ? 0.08 : 0.11) * intensity;
            const strokeAlpha = (isLight ? 0.18 : 0.24) * intensity;

            ctx.fillStyle = `rgba(118, 82, 165, ${fillAlpha})`;
            ctx.strokeStyle = `rgba(183, 160, 218, ${strokeAlpha})`;
            ctx.lineWidth = 1;

            const pad = 3;
            const rx = col * cellSize + pad;
            const ry = row * cellSize + pad;
            const rw = cellSize - pad * 2;

            ctx.beginPath();
            ctx.roundRect(rx, ry, rw, rw, 4);
            ctx.fill();
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("resize", setSize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("resize", setSize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 hidden md:block h-full w-full"
    />
  );
}
