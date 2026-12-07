import { ScrollEffects } from "@/components/scroll-effects";
import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Certifications } from "@/components/sections/certifications";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { Metrics } from "@/components/sections/metrics";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { about } from "@/lib/content";
import { mailtoHref, site } from "@/lib/site";
import { getSiteUrl } from "@/lib/site-url";

function structuredData() {
  const url = getSiteUrl();
  const sameAs = [site.instagram.url, site.linkedin].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url,
    image: `${url}${site.photo.src}`,
    email: mailtoHref,
    jobTitle: "Communication Science student",
    description: site.description,
    affiliation: { "@type": "CollegeOrUniversity", name: site.university },
    homeLocation: { "@type": "Place", name: site.location },
    knowsAbout: about.focusAreas,
    sameAs,
  };
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Metrics />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Skills />
        <Highlights />
        <Contact />
      </main>
      <Footer />
      <ScrollEffects />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
