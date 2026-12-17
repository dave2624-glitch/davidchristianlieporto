"use client";

import { ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Section } from "@/components/section";
import { mailtoHref, site, whatsappHref } from "@/lib/site";

type ContactLink = { label: string; href: string; icon: typeof Mail; external: boolean };

export function Contact() {
  const { t } = useLanguage();

  const links: ContactLink[] = [
    { label: site.email, href: mailtoHref, icon: Mail, external: false },
    ...(site.linkedin
      ? [{ label: t.ui.linkedInLabel, href: site.linkedin, icon: Linkedin, external: true }]
      : []),
    { label: site.instagram.handle, href: site.instagram.url, icon: Instagram, external: true },
    { label: t.ui.whatsappLabel, href: whatsappHref, icon: MessageCircle, external: true },
  ];

  return (
    <Section
      id="contact"
      folio="07"
      label={t.sections.contact.label}
      tone="accent"
      title={t.sections.contact.title}
    >
      <p className="contact-lead" data-reveal>
        {t.contact.lead}
      </p>
      <ul className="contact-list" data-reveal>
        {links.map(({ label, href, icon: Icon, external }) => (
          <li key={href}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              <span className="contact-label">{label}</span>
              {external ? <span className="visually-hidden">(opens in a new tab)</span> : null}
              <ArrowUpRight className="contact-arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <div className="contact-cta" data-reveal>
        <p>{t.contact.cta}</p>
        <a className="btn btn-inverse" href={mailtoHref}>
          {t.ui.getInTouch}
          <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
