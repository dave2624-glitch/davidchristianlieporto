"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { LANGUAGE_ORDER, translations, type Language, type TranslationBundle } from "@/lib/i18n";

type LanguageContextValue = {
  lang: Language;
  t: TranslationBundle;
  cycleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : lang;
  }, [lang]);

  const cycleLanguage = useCallback(() => {
    setLang((current) => {
      const idx = LANGUAGE_ORDER.indexOf(current);
      return LANGUAGE_ORDER[(idx + 1) % LANGUAGE_ORDER.length];
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      t: translations[lang],
      cycleLanguage,
    }),
    [lang, cycleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
