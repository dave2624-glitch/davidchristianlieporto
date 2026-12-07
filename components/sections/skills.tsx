import type { CSSProperties } from "react";
import { Section } from "@/components/section";
import { skillGroups, tools } from "@/lib/content";

export function Skills() {
  return (
    <Section
      id="skills"
      folio="04"
      label="Capabilities"
      tone="alt"
      title={["Skills shaped by", "real experience."]}
    >
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <article key={group.title} className="skill" data-reveal style={{ "--i": index % 2 } as CSSProperties}>
            <p className="skill-num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="skill-title">{group.title}</h3>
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
      <dl className="fact-list" data-reveal>
        <div>
          <dt>Tools</dt>
          <dd>{tools}</dd>
        </div>
      </dl>
    </Section>
  );
}
