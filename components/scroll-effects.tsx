"use client";

import { useEffect } from "react";
import { useLanguage } from "@/components/language-provider";

/**
 * Progressive-enhancement scroll reveal with repeatable Soft Stagger + Blur Reveal.
 * Elements animate in whenever they enter the viewport and reset cleanly once they
 * scroll completely out of view, so scrolling down (or back up) replays the reveal.
 * Re-subscribes when the active language changes so newly rendered nodes are never stuck hidden.
 */
export function ScrollEffects() {
  const { lang } = useLanguage();

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (items.length === 0) return;

    const viewportHeight = window.innerHeight;
    for (const el of items) {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportHeight * 0.96 && rect.bottom > 0) {
        el.setAttribute("data-revealed", "");
      }
    }

    const root = document.documentElement;
    root.setAttribute("data-reveal-ready", "");

    const observer = new IntersectionObserver(
      (entries) => {
        let batchIdx = 0;
        const vh = window.innerHeight;
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            if (!target.style.getPropertyValue("--i")) {
              target.style.setProperty("--i", String(Math.min(batchIdx, 4)));
              batchIdx += 1;
            }
            target.setAttribute("data-revealed", "");
          } else {
            const rect = entry.boundingClientRect;
            // Reset only when completely outside the viewport so visible cards never flicker.
            if (rect.top >= vh || rect.bottom <= 0) {
              target.removeAttribute("data-revealed");
            }
          }
        }
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.04 },
    );

    items.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      root.removeAttribute("data-reveal-ready");
    };
  }, [lang]);

  return null;
}
