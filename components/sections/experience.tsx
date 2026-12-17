"use client";

import { ArrowUpRight, Film } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Bullets, Section, Tags } from "@/components/section";
import { experiences } from "@/lib/content";

export function Experience() {
  const { t } = useLanguage();

  return (
    <Section
      id="experience"
      folio="02"
      label={t.sections.experience.label}
      tone="alt"
      title={t.sections.experience.title}
      note={t.sections.experience.note}
    >
      <div className="exp-list">
        {experiences.map((exp, index) => {
          const tr = t.experiences[index] ?? exp;
          return (
            <article key={exp.id} className="exp-row" data-reveal>
              <p className="exp-period">{tr.period}</p>
              <div className="exp-main">
                <p className="exp-company">{tr.company}</p>
                <h3 className="exp-role">{tr.role}</h3>
                <p className="exp-desc">{tr.description}</p>
                <Bullets items={tr.highlights} />
                {exp.media?.length ? (
                  <div className="exp-media">
                    {exp.media.map((item) => (
                      <a
                        key={item.href}
                        className="btn btn-secondary btn-sm"
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Film size={16} strokeWidth={1.75} aria-hidden="true" />
                        {"mediaLabel" in tr && tr.mediaLabel ? tr.mediaLabel : item.label}
                        <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : null}
                <Tags items={tr.tags} />
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
