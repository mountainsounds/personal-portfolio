import type { Metadata } from "next";
import Link from "next/link";

import { Arrow } from "@/components/icons";
import SiteShell from "@/components/site-shell";
import { personalStack, pipelineStages } from "@/content/skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The software I work on at HubSpot and the tools I use on my own projects.",
};

export default function SkillsPage() {
  return (
    <SiteShell page="skills">
      <header className="page-heading">
        <h1>
          Skills<span className="period">.</span>
        </h1>
        <p>
          I’ve spent more than four years as a full-stack engineer at HubSpot. I
          build the interface you see in the browser and take my turn on call
          for the services behind it.
        </p>
      </header>

      <section className="skills">
        <h2>At HubSpot</h2>
        <dl>
          {pipelineStages.map(({ name, blurb, techs }) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>
                <p>{blurb}</p>
                <p className="tools">{techs.join(" · ")}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="skills">
        <h2>After work</h2>
        <div>
          <dl>
            {personalStack.map(({ label, techs }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{techs.join(" · ")}</dd>
              </div>
            ))}
          </dl>
          <Link href="/projects" className="text-link">
            See the projects <Arrow />
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
