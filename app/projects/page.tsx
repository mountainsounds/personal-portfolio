import type { Metadata } from "next";

import ProjectCard from "@/components/project-card";
import SiteShell from "@/components/site-shell";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Mareva Millarc’s gallery, a Vermont Senate campaign, five animated algorithms, and the history of mtnsounds.com.",
};

export default function ProjectsPage() {
  return (
    <SiteShell page="projects">
      <header className="page-heading">
        <h1>
          Projects<span className="period">.</span>
        </h1>
        <p>Things I’ve built outside of HubSpot.</p>
      </header>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </SiteShell>
  );
}
