import Image from "next/image";
import Link from "next/link";

import { Arrow } from "@/components/icons";
import type { Project } from "@/content/projects";

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const { slug, title, tagline, cardImage, cardAlt } = project;
  const Heading = featured ? "h3" : "h2";
  return (
    <Link href={`/projects/${slug}`} className="project-card">
      <div className={`project-card__art project-card__art--${slug}`}>
        <div className="project-card__window">
          <span aria-hidden="true" />
          <Image
            src={cardImage}
            alt={cardAlt}
            loading={featured ? "lazy" : "eager"}
            sizes={
              featured
                ? "(max-width: 740px) 80vw, (max-width: 1365px) 38vw, 495px"
                : "(max-width: 740px) 80vw, (max-width: 1079px) 38vw, 325px"
            }
          />
        </div>
      </div>
      <Heading>
        {title} <Arrow direction="up-right" />
      </Heading>
      <p>{tagline}</p>
    </Link>
  );
}
