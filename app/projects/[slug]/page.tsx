import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Arrow } from "@/components/icons";
import SiteShell from "@/components/site-shell";
import { getProject, projects } from "@/content/projects";

type ProjectDetailProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Projects" };
  return { title: project.title, description: project.tagline };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <SiteShell page="projects-detail">
      <article className="project">
        <Link href="/projects" className="text-link">
          <Arrow direction="left" /> All projects
        </Link>
        <header className="project__intro">
          <div>
            <p className="project__meta">
              {project.year} · {project.role}
            </p>
            <h1>{project.title}</h1>
            <p className="project__tagline">{project.tagline}</p>
            <div className="project__links">
              <a
                className="button"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit site <Arrow direction="up-right" />
              </a>
              {project.sourceUrl && (
                <a
                  className="text-link"
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source code <Arrow direction="up-right" />
                </a>
              )}
            </div>
          </div>
          <a
            className="screenshot"
            href={project.cardImage.src}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src={project.cardImage}
              alt={project.cardAlt}
              sizes="(max-width: 850px) 90vw, (max-width: 1365px) 46vw, 615px"
              preload
            />
          </a>
        </header>
        <div className="project__story">
          <div className="prose">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {project.highlights.map(({ title, body }) => (
              <section key={title}>
                <h2>{title}</h2>
                <p>{body}</p>
              </section>
            ))}
          </div>
          <section className="project__tools">
            <h2>Tools</h2>
            <ul>
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </section>
        </div>
        <div className="project-grid">
          {project.gallery.map(({ src, alt, caption }) => (
            <figure key={src.src}>
              <a
                className="screenshot"
                href={src.src}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={src}
                  alt={alt}
                  sizes="(max-width: 740px) 90vw, (max-width: 1365px) 44vw, 582px"
                  placeholder="blur"
                />
              </a>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </article>
    </SiteShell>
  );
}
