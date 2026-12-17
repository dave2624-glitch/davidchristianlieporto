import type { CSSProperties } from "react";
import { Section } from "@/components/section";
import { skillGroups, tools } from "@/lib/content";

export function Skills() {
  return (
    <Section
      id="skills"
      folio="05"
      label="Capabilities"
      title={["Skills shaped by", "real experience"]}
    >
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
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
        <span className="tools-bento-label">Tools</span>
        <ul className="tools-bento-list">
          {tools.split(",").map((tool) => (
            <li key={tool.trim()}>{tool.trim()}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
