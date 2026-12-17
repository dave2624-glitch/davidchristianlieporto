"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/language-provider";
import { Section } from "@/components/section";

export function Highlights() {
  const { t } = useLanguage();

  return (
    <Section
      id="highlights"
      folio="06"
      label={t.sections.highlights.label}
      tone="alt"
      title={t.sections.highlights.title}
    >
      <div className="statement-block" data-reveal>
        <p className="statement-label">{t.highlights.label}</p>
        <p className="statement">{t.highlights.statement}</p>
        <p className="prose">{t.highlights.text}</p>
      </div>
      <ul className="highlight-grid">
        {t.highlights.items.map((item, index) => (
          <li key={item.title} data-reveal style={{ "--i": index % 2 } as CSSProperties}>
            <p className="highlight-num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="highlight-title">{item.title}</h3>
            <p className="highlight-text">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
