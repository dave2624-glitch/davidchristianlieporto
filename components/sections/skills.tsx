"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/components/language-provider";
import { Section } from "@/components/section";

export function Skills() {
  const { t } = useLanguage();

  return (
    <Section
      id="skills"
      folio="05"
      label={t.sections.skills.label}
      title={t.sections.skills.title}
    >
      <div className="skills-grid">
        {t.skillGroups.map((group, index) => (
          <article key={group.title} className="skill skill-bento" data-reveal style={{ "--i": index % 2 } as CSSProperties}>
            <div className="skill-head">
              <h3 className="skill-title">{group.title}</h3>
              <p className="skill-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
            </div>
            <ul className="rule-list">
              {group.items.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="tools-bento" data-reveal>
        <span className="tools-bento-label">{t.ui.tools}</span>
        <ul className="tools-bento-list">
          {t.tools.split(",").map((tool) => (
            <li key={tool.trim()}>{tool.trim()}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
