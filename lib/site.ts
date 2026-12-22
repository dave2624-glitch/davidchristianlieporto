/**
 * Single source of truth for identity, contact details and site-wide metadata.
 * Edit values here; every section and the SEO metadata read from this file.
 */
export const site = {
  name: "David Christian Lie",
  title: "David Christian Lie | Communication, Business & Innovation",
  description:
    "Communication Science student at Universitas Dian Nuswantoro combining strategic communication, business thinking, leadership, project management, and AI innovation.",
  tagline: "Communication · Business · Innovation",
  location: "Semarang, Indonesia",
  university: "Universitas Dian Nuswantoro",
  field: "Communication Science",
  email: "davidchristianliee@gmail.com",
  /** International format without “+” or leading zero (wa.me requirement). */
  whatsapp: "6289676353566",
  instagram: { handle: "@viddchrist", url: "https://www.instagram.com/viddchrist/" },
  /**
   * TODO: paste the full LinkedIn profile URL here (for example
   * "https://www.linkedin.com/in/your-handle/"). While this is empty the
   * LinkedIn link is hidden everywhere instead of pointing to a placeholder.
   */
  linkedin: "https://www.linkedin.com/in/davidchristianlie/" as string,
  cv: { href: "/David-Christian-Lie-CV-EN.pdf", filename: "David-Christian-Lie-CV-EN.pdf" },
  cvEn: { href: "/David-Christian-Lie-CV-EN.pdf", filename: "David-Christian-Lie-CV-EN.pdf" },
  cvId: { href: "/David-Christian-Lie-CV-ID.pdf", filename: "David-Christian-Lie-CV-ID.pdf" },
  photo: {
    src: "/images/profile.jpeg",
    width: 1086,
    height: 1448,
    alt: "David Christian Lie in a black suit and tie, photographed against a light grey wall",
  },
  cutout: {
    src: "/images/profile-cutout.png",
    width: 768,
    height: 1024,
    alt: "David Christian Lie in a black suit and tie",
  },
} as const;

export const mailtoHref = `mailto:${site.email}`;
export const whatsappHref = `https://wa.me/${site.whatsapp}`;
