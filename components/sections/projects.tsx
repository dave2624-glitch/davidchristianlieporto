import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Bullets, Section, Tags } from "@/components/section";
import { projects, type Project } from "@/lib/content";

function ProjectCard({ project }: { project: Project }) {
  const headingId = `${project.id}-title`;
  return (
    <article id={project.id} className="project" aria-labelledby={headingId} data-reveal>
      <p className="project-folio" aria-hidden="true">
        {project.number}
      </p>
      <div className="project-main">
        <p className="project-category">{project.category}</p>
        <h3 id={headingId} className="project-title">
          {project.title}
        </h3>
        {project.localTitle ? <p className="project-local">{project.localTitle}</p> : null}
        {project.meta ? <p className="project-meta">{project.meta}</p> : null}
        <p className="project-role">{project.role}</p>

        {project.images?.length ? (
          <div
            className="project-gallery"
            data-count={project.images.length}
            aria-label={`Event documentation for ${project.title}`}
          >
            {project.images.map((image) => (
              <figure key={image.src} className="project-photo">
                <Image
                  className="project-image"
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 680px, 100vw"
                />
              </figure>
            ))}
          </div>
        ) : null}

        <p className="project-desc">{project.description}</p>

        {project.figures ? (
          <ul
            className="figures"
            data-count={project.figures.length}
            aria-label={`Key figures for ${project.title}`}
          >
            {project.figures.map((figure) => (
              <li key={figure.label}>
                <p className="figure-value">{figure.value}</p>
                <p className="figure-label">{figure.label}</p>
              </li>
            ))}
          </ul>
        ) : null}

        {project.details ? <Bullets items={project.details} /> : null}

        <dl className="contribution">
          <dt>Contribution</dt>
          <dd>{project.contribution}</dd>
        </dl>

        {project.coverage?.length ? (
          <div className="coverage">
            <p className="coverage-label">Media coverage</p>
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

        <Tags items={project.skills} />
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      folio="03"
      label="Selected projects"
      title={["Ideas made", "tangible"]}
      note="Selected experiences that reflect how I approach communication, leadership, and execution."
    >
      <div className="project-list">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
