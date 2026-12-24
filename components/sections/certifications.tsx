"use client";

import { ArrowUpRight, Award, Download } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Section } from "@/components/section";
import { certifications } from "@/lib/content";

export function Certifications() {
  const { t } = useLanguage();

  return (
    <Section
      id="certifications"
      folio="04"
      label={t.sections.certifications.label}
      tone="alt"
      title={t.sections.certifications.title}
      note={t.sections.certifications.note}
    >
      <div className="cert-list">
        {certifications.map((cert, index) => {
          const tr = t.certifications[index] ?? cert;
          return (
            <article key={cert.id} className="cert-card" data-reveal>
              <div className="cert-head">
                <p className="cert-issuer">
                  <Award size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>
                    {tr.issuer}
                    {tr.level ? ` · ${tr.level}` : ""}
                  </span>
                </p>
                <h3 className="cert-title">{tr.title}</h3>
                {tr.localTitle ? <p className="cert-local">{tr.localTitle}</p> : null}
              </div>

              <p className="cert-desc">{tr.description}</p>

              <dl className="cert-dates">
                <div>
                  <dt>{t.ui.issued}</dt>
                  <dd>{tr.issued}</dd>
                </div>
                {tr.validUntil ? (
                  <div>
                    <dt>{t.ui.validUntil}</dt>
                    <dd>{tr.validUntil}</dd>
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
                  {t.ui.viewCertificate}
                  <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
                <a className="btn btn-secondary btn-sm" href={cert.fileHref} download={cert.fileName}>
                  <Download size={16} strokeWidth={1.75} aria-hidden="true" />
                  {t.ui.downloadPdf}
                </a>
                {cert.verifyHref ? (
                  <a
                    className="btn btn-secondary btn-sm"
                    href={cert.verifyHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.ui.verifyBadge}
                    <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : null}
                {cert.transcriptHref ? (
                  <a
                    className="btn btn-secondary btn-sm"
                    href={cert.transcriptHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.ui.viewTranscript}
                    <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
