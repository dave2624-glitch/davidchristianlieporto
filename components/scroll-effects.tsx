"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal.
 * Content is fully visible by default (no JavaScript, reduced motion, print).
 * Once mounted, elements that are still below the fold are hidden and then
 * revealed with a short opacity/transform transition as they enter the viewport.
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
      // Anything already on (or above) the screen is shown immediately, without a transition.
      if (el.getBoundingClientRect().top < viewportHeight) {
        el.setAttribute("data-revealed", "");
      } else {
        pending.push(el);
      }
    }

    const root = document.documentElement;
    root.setAttribute("data-reveal-ready", "");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    pending.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.removeAttribute("data-reveal-ready");
    };
  }, []);

  return null;
}
