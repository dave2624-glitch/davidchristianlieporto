import { Bullets, Section, Tags } from "@/components/section";
import { experiences } from "@/lib/content";

export function Experience() {
  return (
    <Section
      id="experience"
      folio="02"
      label="Experience"
      tone="alt"
      title={["Learning through", "doing the work."]}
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
              <Tags items={exp.tags} />
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
