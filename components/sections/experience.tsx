import { ArrowUpRight, Film } from "lucide-react";
import { Bullets, Section, Tags } from "@/components/section";
import { experiences } from "@/lib/content";

export function Experience() {
  return (
    <Section
      id="experience"
      folio="02"
      label="Experience"
      tone="alt"
      title={["Learning through", "doing the work"]}
      note="A mix of customer-facing work, entrepreneurship, and hands-on business operations."
    >
      <div className="exp-list">
        {experiences.map((exp) => (
          <article key={exp.id} className="exp-row" data-reveal>
            <p className="exp-period">{exp.period}</p>
            <div className="exp-main">
              <p className="exp-company">{exp.company}</p>
              <h3 className="exp-role">{exp.role}</h3>
              <p className="exp-desc">{exp.description}</p>
              <Bullets items={exp.highlights} />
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
                      {item.label}
                      <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : null}
              <Tags items={exp.tags} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
