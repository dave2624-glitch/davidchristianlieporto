import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { hero } from "@/lib/content";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="hero" data-spy aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow rise">
            <span className="status-dot" aria-hidden="true" />
            {hero.status}
          </p>
          <p className="hero-intro rise" style={{ animationDelay: "60ms" }}>
            {hero.intro} <strong translate="no">{site.name}</strong>
          </p>
          <h1 id="hero-title" className="hero-title rise" style={{ animationDelay: "100ms" }}>
            {hero.headline}
          </h1>
          <p className="lead rise" style={{ animationDelay: "160ms" }}>
            {hero.summary}
          </p>
          <div className="actions rise" style={{ animationDelay: "220ms" }}>
            <a className="btn btn-primary" href="#projects">
              Explore my work
              <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a className="btn btn-secondary" href={site.cv.href} download={site.cv.filename}>
              Download CV
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="hero-photo rise" style={{ animationDelay: "140ms" }}>
          <Image
            src={site.photo.src}
            alt={site.photo.alt}
            width={site.photo.width}
            height={site.photo.height}
            priority
            quality={80}
            sizes="(min-width: 1024px) 440px, (min-width: 640px) 60vw, 100vw"
          />
        </figure>

        <dl className="hero-facts rise" style={{ animationDelay: "260ms" }}>
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
