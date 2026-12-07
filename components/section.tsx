import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  /** Folio numeral shown in the left rail, e.g. "01". */
  folio?: string;
  /** Short label shown in the left rail. */
  label: string;
  /** Heading as two clauses; the second one is set in the muted tone. */
  title: readonly [string, string?];
  note?: string;
  tone?: "default" | "alt" | "accent";
  children?: ReactNode;
};

/**
 * Shared section shell: hairline rule, left rail (folio + label) and a content column.
 * Renders exactly one <h2> per section so the document outline stays hierarchical.
 */
export function Section({ id, folio, label, title, note, tone = "default", children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section id={id} className="section" data-tone={tone} data-spy aria-labelledby={headingId}>
      <div className="container">
        <div className="section-grid">
          <p className="section-label">
            {folio ? (
              <span className="folio" aria-hidden="true">
                {folio}
              </span>
            ) : null}
            <span>{label}</span>
          </p>
          <div className="section-body">
            <div className="section-head" data-reveal>
              <h2 id={headingId} className="section-title">
                <span>{title[0]}</span>
                {title[1] ? (
                  <>
                    {" "}
                    <span className="muted">{title[1]}</span>
                  </>
                ) : null}
              </h2>
              {note ? <p className="section-note">{note}</p> : null}
            </div>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="tags" aria-label="Skills used">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
