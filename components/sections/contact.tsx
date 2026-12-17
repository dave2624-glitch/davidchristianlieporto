import { ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import { Section } from "@/components/section";
import { contact } from "@/lib/content";
import { mailtoHref, site, whatsappHref } from "@/lib/site";

type ContactLink = { label: string; href: string; icon: typeof Mail; external: boolean };

export function Contact() {
  const links: ContactLink[] = [
    { label: site.email, href: mailtoHref, icon: Mail, external: false },
    // Hidden until a real profile URL is set in lib/site.ts.
    ...(site.linkedin
      ? [{ label: "LinkedIn profile", href: site.linkedin, icon: Linkedin, external: true }]
      : []),
    { label: site.instagram.handle, href: site.instagram.url, icon: Instagram, external: true },
    { label: "WhatsApp", href: whatsappHref, icon: MessageCircle, external: true },
  ];

  return (
    <Section
      id="contact"
      folio="07"
      label="Contact"
      tone="accent"
      title={["Let’s create", "something meaningful"]}
    >
      <p className="contact-lead" data-reveal>
        {contact.lead}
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
        <p>{contact.cta}</p>
        <a className="btn btn-inverse" href={mailtoHref}>
          Get in touch
          <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
}
