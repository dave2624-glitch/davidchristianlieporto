import type { CSSProperties } from "react";
import { Section } from "@/components/section";
import { about } from "@/lib/content";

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
  return (
    <Section
      id="about"
      folio="01"
      label="About"
      title={["Curious by nature.", "Business-minded by practice."]}
    >
      <div className="about-copy" data-reveal>
        <p className="about-lead">{about.lead}</p>
        <p className="prose">{about.body}</p>
      </div>

      <div className="about-lists">
        <RuleList title="Focus areas" items={about.focusAreas} />
        <RuleList title="Strengths" items={about.traits} numbered />
      </div>

      <dl className="fact-list" data-reveal style={{ "--i": 0 } as CSSProperties}>
        {about.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
