"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/language-provider";
import { Section } from "@/components/section";

function RuleList({ title, items, numbered = false }: { title: string; items: readonly string[]; numbered?: boolean }) {
  return (
    <div data-reveal>
      <h3 className="list-title">{title}</h3>
      <ul className="rule-list">
        {items.map((item, index) => (
          <li key={item}>
            {numbered ? (
              <span className="rule-list-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            ) : null}
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function About() {
  const { t } = useLanguage();

  return (
    <Section
      id="about"
      folio="01"
      label={t.sections.about.label}
      title={t.sections.about.title}
    >
      <div className="about-copy" data-reveal>
        <p className="about-lead">{t.about.lead}</p>
        <p className="prose">{t.about.body}</p>
      </div>

      <div className="about-lists">
        <RuleList title={t.ui.focusAreasTitle} items={t.about.focusAreas} />
        <RuleList title={t.ui.traitsTitle} items={t.about.traits} numbered />
      </div>

      <dl className="fact-list" data-reveal style={{ "--i": 0 } as CSSProperties}>
        {t.about.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
