"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Download } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { LanguageSwitcher } from "@/components/language-switcher";
import { navItems } from "@/lib/content";
import { site } from "@/lib/site";

const PILL_IDS = ["home", ...navItems.map((item) => item.id)] as const;
type PillId = keyof ReturnType<typeof useLanguage>["t"]["nav"];

type IndicatorState = {
  left: number;
  width: number;
  height: number;
  ready: boolean;
};

export function SiteHeader() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [shimmerKey, setShimmerKey] = useState(0);
  const [indicator, setIndicator] = useState<IndicatorState>({
    left: 0,
    width: 0,
    height: 34,
    ready: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const cvWrapRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lastScrollYRef = useRef(0);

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
  }, [targetId, t, measureIndicator]);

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

    const spyIds = new Set<string>(PILL_IDS);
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

    lastScrollYRef.current = window.scrollY;

    const onScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY < 48) setActiveId("home");

      if (currentY < 80) {
        setHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      const delta = currentY - lastScrollYRef.current;
      if (delta > 8) {
        setHidden(true);
        setCvOpen(false);
        lastScrollYRef.current = currentY;
      } else if (delta < -6) {
        setHidden(false);
        lastScrollYRef.current = currentY;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!cvOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (cvWrapRef.current && !cvWrapRef.current.contains(event.target as Node)) {
        setCvOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCvOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [cvOpen]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setActiveId(id);
    setShimmerKey((k) => k + 1);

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
    <>
      <header className="site-header" data-hidden={hidden ? "true" : "false"}>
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
            >
              {shimmerKey > 0 ? <span key={shimmerKey} className="nav-pill-shimmer" /> : null}
            </span>
            {PILL_IDS.map((id) => {
              const isActive = activeId === id;
              const isHighlighted = targetId === id;
              return (
                <li key={id}>
                  <a
                    ref={(node) => {
                      linkRefs.current[id] = node;
                    }}
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    data-highlighted={isHighlighted ? "true" : "false"}
                    onMouseEnter={() => setHoveredId(id)}
                    onFocus={() => setHoveredId(id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={(event) => handleClick(event, id)}
                  >
                    {t.nav[id as PillId]}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>
      <LanguageSwitcher hidden={hidden} />
      <div ref={cvWrapRef} className="floating-cv-wrap" data-hidden={hidden ? "true" : "false"}>
        {cvOpen ? (
          <div className="floating-cv-menu" role="menu" aria-label="Choose CV language">
            <a
              role="menuitem"
              href={site.cvEn.href}
              download={site.cvEn.filename}
              onClick={() => setCvOpen(false)}
            >
              <span className="floating-cv-code">EN</span>
              <span>English</span>
              <Download size={13} strokeWidth={2} aria-hidden="true" />
            </a>
            <a
              role="menuitem"
              href={site.cvId.href}
              download={site.cvId.filename}
              onClick={() => setCvOpen(false)}
            >
              <span className="floating-cv-code">ID</span>
              <span>Indonesia</span>
              <Download size={13} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        ) : null}
        <button
          type="button"
          className="floating-cv-btn"
          aria-expanded={cvOpen}
          aria-haspopup="menu"
          onClick={() => setCvOpen((open) => !open)}
        >
          <Download size={14} strokeWidth={2} aria-hidden="true" />
          <span>{t.ui.downloadCv}</span>
        </button>
      </div>
    </>
  );
}
