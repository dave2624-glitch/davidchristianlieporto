"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { navItems } from "@/lib/content";

const PILL_ITEMS = [{ id: "home", label: "Home" }, ...navItems] as const;

type IndicatorState = {
  left: number;
  width: number;
  height: number;
  ready: boolean;
};

export function SiteHeader() {
  const [activeId, setActiveId] = useState<string>("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [indicator, setIndicator] = useState<IndicatorState>({
    left: 0,
    width: 0,
    height: 34,
    ready: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const targetId = hoveredId ?? activeId;

  const measureIndicator = useCallback((id: string) => {
    const el = linkRefs.current[id];
    if (!el) return;
    setIndicator({
      left: el.offsetLeft,
      width: el.offsetWidth,
      height: el.offsetHeight,
      ready: true,
    });
  }, []);

  useLayoutEffect(() => {
    measureIndicator(targetId);
  }, [targetId, measureIndicator]);

  useEffect(() => {
    const handleResize = () => measureIndicator(targetId);
    window.addEventListener("resize", handleResize);
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => measureIndicator(targetId)).catch(() => {});
    }
    return () => window.removeEventListener("resize", handleResize);
  }, [targetId, measureIndicator]);

  // Keep the active item centered horizontally inside the pill on narrow viewports.
  useEffect(() => {
    if (hoveredId) return;
    const nav = navRef.current;
    const el = linkRefs.current[activeId];
    if (!nav || !el || nav.scrollWidth <= nav.clientWidth) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targetScrollLeft = el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [activeId, hoveredId]);

  // Scroll-spy using IntersectionObserver across Home and all [data-spy] sections.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const spyIds = new Set(PILL_ITEMS.map((item) => item.id));
    const elements = Array.from(document.querySelectorAll<HTMLElement>("#home, [data-spy]")).filter((el) =>
      spyIds.has(el.id),
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 48) {
          setActiveId("home");
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting && spyIds.has(entry.target.id)) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -52% 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    const onScrollTop = () => {
      if (window.scrollY < 48) setActiveId("home");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setActiveId(id);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

    if (id === "home") {
      window.scrollTo({ top: 0, behavior });
      window.history.replaceState(null, "", "#home");
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior, block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <header className="site-header">
      <nav
        ref={navRef}
        className="floating-pill"
        aria-label="Primary"
        onMouseLeave={() => setHoveredId(null)}
      >
        <ul className="floating-pill-list">
          <span
            className="nav-pill-indicator"
            aria-hidden="true"
            data-ready={indicator.ready ? "true" : "false"}
            style={{
              width: `${indicator.width}px`,
              height: `${indicator.height}px`,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
            }}
          />
          {PILL_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            const isHighlighted = targetId === item.id;
            return (
              <li key={item.id}>
                <a
                  ref={(node) => {
                    linkRefs.current[item.id] = node;
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  data-highlighted={isHighlighted ? "true" : "false"}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={(event) => handleClick(event, item.id)}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
