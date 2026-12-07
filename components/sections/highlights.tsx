import type { CSSProperties } from "react";
import { Section } from "@/components/section";
import { highlights } from "@/lib/content";

export function Highlights() {
  return (
    <Section
      id="highlights"
      folio="06"
      label="Highlights"
      tone="alt"
      title={["Experience that", "moves things forward."]}
    >
      <div className="statement-block" data-reveal>
        <p className="statement-label">{highlights.label}</p>
        <p className="statement">{highlights.statement}</p>
        <p className="prose">{highlights.text}</p>
      </div>
      <ul className="highlight-grid">
        {highlights.items.map((item, index) => (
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
