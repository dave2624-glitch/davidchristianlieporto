import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { hero } from "@/lib/content";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="hero" data-spy aria-labelledby="hero-title">
      <div className="container hero-stage">
        <h1 id="hero-title" className="hero-display rise">
          {site.name}
        </h1>

        <div className="hero-columns">
          <div className="hero-copy rise" style={{ animationDelay: "60ms" }}>
            <p className="hero-subhead">{hero.headline}</p>
            <p className="hero-summary">{hero.summary}</p>
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              {hero.status}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="#projects">
                Explore my work
                <ArrowUpRight className="arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="hero-cutout rise" style={{ animationDelay: "120ms" }}>
            <Image
              src={site.cutout.src}
              alt={site.cutout.alt}
              width={site.cutout.width}
              height={site.cutout.height}
              priority
              sizes="(min-width: 1024px) 440px, (min-width: 640px) 60vw, 88vw"
            />
          </figure>

          <aside className="hero-card rise" style={{ animationDelay: "160ms" }} aria-label="Profile highlights">
            <div className="hero-card-top">
              <span className="hero-card-mark" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </span>
              <span className="hero-card-loc">Semarang, Indonesia</span>
            </div>
            <p className="hero-card-badge">5th Semester · UDINUS</p>
            <p className="hero-card-title">Communication, Business &amp; Innovation</p>
            <p className="hero-card-meta">Bachelor of Communication Science · GPA 3.47</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
