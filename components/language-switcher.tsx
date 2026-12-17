"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import type { Language } from "@/lib/i18n";

function FlagIcon({ lang }: { lang: Language }) {
  if (lang === "id") {
    return (
      <svg viewBox="0 0 24 24" className="flag-svg" aria-hidden="true">
        <clipPath id="flag-id-clip">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath="url(#flag-id-clip)">
          <rect width="24" height="12" y="0" fill="#CE1126" />
          <rect width="24" height="12" y="12" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  if (lang === "zh") {
    return (
      <svg viewBox="0 0 24 24" className="flag-svg" aria-hidden="true">
        <clipPath id="flag-zh-clip">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath="url(#flag-zh-clip)">
          <rect width="24" height="24" fill="#DE2910" />
          <polygon points="6.5,3.2 7.3,5.6 9.8,5.6 7.8,7.1 8.5,9.5 6.5,8.0 4.5,9.5 5.2,7.1 3.2,5.6 5.7,5.6" fill="#FFDE00" />
          <circle cx="11.2" cy="3.8" r="0.85" fill="#FFDE00" />
          <circle cx="12.6" cy="5.5" r="0.85" fill="#FFDE00" />
          <circle cx="12.4" cy="7.7" r="0.85" fill="#FFDE00" />
          <circle cx="10.8" cy="9.2" r="0.85" fill="#FFDE00" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="flag-svg" aria-hidden="true">
      <clipPath id="flag-en-clip">
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath="url(#flag-en-clip)">
        <rect width="24" height="24" fill="#012169" />
        <path d="M0 0 L24 24 M24 0 L0 24" stroke="#FFFFFF" strokeWidth="4.4" />
        <path d="M0 0 L24 24 M24 0 L0 24" stroke="#C8102E" strokeWidth="2.2" />
        <path d="M12 0 V24 M0 12 H24" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M12 0 V24 M0 12 H24" stroke="#C8102E" strokeWidth="3.4" />
      </g>
    </svg>
  );
}

export function LanguageSwitcher({ hidden = false }: { hidden?: boolean }) {
  const { lang, t, cycleLanguage } = useLanguage();
  const [fading, setFading] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSwitch = () => {
    if (fading) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      cycleLanguage();
      return;
    }

    setFading(true);
    timerRef.current = window.setTimeout(() => {
      cycleLanguage();
      setFading(false);
      timerRef.current = null;
    }, 140);
  };

  return (
    <button
      type="button"
      className="lang-circle-btn"
      data-hidden={hidden ? "true" : "false"}
      onClick={handleSwitch}
      aria-label={t.ui.switchLanguageAria}
      title={lang.toUpperCase()}
    >
      <span className="flag-badge" data-fading={fading ? "true" : "false"}>
        <FlagIcon lang={lang} />
      </span>
    </button>
  );
}
