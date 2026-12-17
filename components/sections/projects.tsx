"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Bullets, Section, Tags } from "@/components/section";
import { projects, type Project } from "@/lib/content";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLanguage();
  const tr = t.projects[index] ?? project;
  const headingId = `${project.id}-title`;

  return (
    <article id={project.id} className="project" aria-labelledby={headingId} data-reveal>
      <div className="project-header">
        <p className="project-folio" aria-hidden="true">
          {project.number}
        </p>
        <div className="project-heading">
          <p className="project-category">{tr.category}</p>
          <h3 id={headingId} className="project-title">
            {tr.title}
          </h3>
          {tr.localTitle ? <p className="project-local">{tr.localTitle}</p> : null}
          {tr.meta ? <p className="project-meta">{tr.meta}</p> : null}
          <p className="project-role">{tr.role}</p>
        </div>
      </div>

      {project.images?.length ? (
        <div
          className="project-gallery"
          data-count={project.images.length}
          aria-label={`Event documentation for ${tr.title}`}
        >
          {project.images.map((image) => (
            <figure key={image.src} className="project-photo">
              <Image
                className="project-image"
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 240px, 45vw"
              />
            </figure>
          ))}
        </div>
      ) : null}

      <p className="project-desc">{tr.description}</p>

      {tr.figures ? (
        <ul
          className="figures"
          data-count={tr.figures.length}
          aria-label={`Key figures for ${tr.title}`}
        >
          {tr.figures.map((figure) => (
            <li key={figure.label}>
              <p className="figure-value">{figure.value}</p>
              <p className="figure-label">{figure.label}</p>
            </li>
          ))}
        </ul>
      ) : null}

      {tr.details ? <Bullets items={tr.details} /> : null}

      <dl className="contribution">
        <dt>{t.ui.contribution}</dt>
        <dd>{tr.contribution}</dd>
      </dl>

      {project.coverage?.length ? (
        <div className="coverage">
          <p className="coverage-label">{t.ui.mediaCoverage}</p>
          <ul className="coverage-list">
            {project.coverage.map((item) => (
              <li key={item.href}>
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="coverage-meta">
                    <span className="coverage-outlet">{item.outlet}</span>
                    <span className="coverage-format">{item.format}</span>
                  </span>
                  <ArrowUpRight className="coverage-arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <Tags items={tr.skills} />
    </article>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.max(320, Math.round(track.clientWidth * 0.78));
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <Section
      id="projects"
      folio="03"
      label={t.sections.projects.label}
      title={t.sections.projects.title}
      note={t.sections.projects.note}
    >
      <div className="projects-controls">
        <span className="projects-hint">{t.sections.projects.note}</span>
        <div className="projects-nav">
          <button
            type="button"
            className="btn btn-secondary btn-icon"
            aria-label={t.ui.previousProject}
            onClick={() => scrollTrack("prev")}
          >
            <ChevronLeft size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-icon"
            aria-label={t.ui.nextProject}
            onClick={() => scrollTrack("next")}
          >
            <ChevronRight size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="project-list"
        tabIndex={0}
        role="region"
        aria-label="Selected projects horizontal list"
      >
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  );
}
