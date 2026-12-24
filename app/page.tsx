import Link from "next/link";

import ClimbingPrint from "@/components/climbing-print";
import { Arrow } from "@/components/icons";
import ProjectCard from "@/components/project-card";
import SiteShell from "@/components/site-shell";
import SocialLinks from "@/components/social-links";
import { projects } from "@/content/projects";

export default function HomePage() {
  return (
    <SiteShell page="home">
      <section className="hero">
        <div className="hero__intro">
          <h1>
            Zack Sawyer<span className="period">.</span>
          </h1>
          <p>
            I’m a senior full-stack engineer at{" "}
            <Link href="/skills" className="inline-link">
              HubSpot
            </Link>
            . Before I wrote code for a living, I taught people to climb.
          </p>
          <div className="hero__links">
            <Link href="/about" className="button">
              More about me <Arrow />
            </Link>
            <SocialLinks />
          </div>
        </div>
        <ClimbingPrint />
      </section>

      <section className="selected" aria-labelledby="selected-title">
        <div className="selected__heading">
          <h2 id="selected-title">Selected work</h2>
          <Link className="text-link" href="/projects">
            All projects <Arrow />
          </Link>
        </div>
        <div className="project-grid">
          {projects
            .filter((project) => project.featured)
            .map((project) => (
              <ProjectCard key={project.slug} project={project} onHomePage />
            ))}
        </div>
      </section>
    </SiteShell>
  );
}
