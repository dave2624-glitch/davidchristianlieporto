import { ArrowUpRight, Award, Download } from "lucide-react";
import { Section } from "@/components/section";
import { certifications } from "@/lib/content";

export function Certifications() {
  return (
    <Section
      id="certifications"
      folio="04"
      label="Certifications"
      tone="alt"
      title={["Verified training", "& credentials"]}
      note="Formal certifications reflecting applied AI literacy and continuous learning."
    >
      <div className="cert-list">
        {certifications.map((cert) => (
          <article key={cert.id} className="cert-card" data-reveal>
            <div className="cert-head">
              <p className="cert-issuer">
                <Award size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>
                  {cert.issuer}
                  {cert.level ? ` · ${cert.level}` : ""}
                </span>
              </p>
              <h3 className="cert-title">{cert.title}</h3>
              {cert.localTitle ? <p className="cert-local">{cert.localTitle}</p> : null}
            </div>

            <p className="cert-desc">{cert.description}</p>

            <dl className="cert-dates">
              <div>
                <dt>Issued</dt>
                <dd>{cert.issued}</dd>
              </div>
              {cert.validUntil ? (
                <div>
                  <dt>Valid until</dt>
                  <dd>{cert.validUntil}</dd>
                </div>
              ) : null}
            </dl>

            <div className="cert-actions">
              <a
                className="btn btn-primary btn-sm"
                href={cert.fileHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Certificate (PDF)
                <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a className="btn btn-secondary btn-sm" href={cert.fileHref} download={cert.fileName}>
                <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                Download PDF
              </a>
              {cert.verifyHref ? (
                <a
                  className="btn btn-secondary btn-sm"
                  href={cert.verifyHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify Badge
                  <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
