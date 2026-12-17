"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal with Soft Stagger + Blur Reveal.
 * Content is fully visible by default (no JavaScript, reduced motion, print).
 * Once mounted, elements below the fold reveal smoothly with opacity, vertical slide,
 * subtle blur-clear, and automatic per-batch stagger.
 */
export function ScrollEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (items.length === 0) return;

    const viewportHeight = window.innerHeight;
    const pending: HTMLElement[] = [];
    for (const el of items) {
      // Anything already on or above the screen is shown immediately without transition.
      if (el.getBoundingClientRect().top < viewportHeight * 0.96) {
        el.setAttribute("data-revealed", "");
      } else {
        pending.push(el);
      }
    }

    const root = document.documentElement;
    root.setAttribute("data-reveal-ready", "");

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          if (!target.style.getPropertyValue("--i")) {
            target.style.setProperty("--i", String(Math.min(batchIdx, 5)));
            batchIdx += 1;
          }
          target.setAttribute("data-revealed", "");
          observer.unobserve(target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.08 },
    );
    pending.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.removeAttribute("data-reveal-ready");
    };
  }, []);

  return null;
}
