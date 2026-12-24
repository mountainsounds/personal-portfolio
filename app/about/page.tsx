import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Arrow } from "@/components/icons";
import SiteShell from "@/components/site-shell";
import climbingProfile from "@/public/climbingprofile.jpeg";

export const metadata: Metadata = {
  title: "About",
  description:
    "I grew up in Vermont, studied philosophy, and taught people to climb. The first apps I built were for climbers.",
};

export default function AboutPage() {
  return (
    <SiteShell page="about">
      <article className="about">
        <h1>
          About me<span className="period">.</span>
        </h1>
        <Image
          className="about__photo"
          src={climbingProfile}
          alt="Zack, barefoot on a sandstone ledge next to a coil of bright green rope."
          sizes="(max-width: 800px) 100vw, (max-width: 1365px) 68vw, 920px"
          placeholder="blur"
          preload
        />
        <div className="about__story prose">
          <p>
            I grew up in rural Vermont, within easy reach of granite cliffs and
            more maple syrup than was probably good for me. Somehow it took
            moving away to study philosophy for me to take up climbing.
          </p>
          <p>
            After college I pursued training and certification with the American
            Mountain Guides Association. I guided and coached climbers across
            the U.S. I got to watch people do things they’d been sure they
            couldn’t do. Eventually I thought I ought to try that myself.
          </p>
          <p>
            I started learning to code. My first apps were for climbers, and I
            found I already knew a thing or two about getting stuck. Try the
            move a little differently. Watch how somebody else does it.
            Sometimes the best thing you can do is go home and get some sleep.
          </p>
          <p>
            These days I’m a full-stack engineer at{" "}
            <Link className="inline-link" href="/skills">
              HubSpot
            </Link>
            . I still climb, and I’m always happy to talk about a good stretch
            of warm rock.
          </p>
          <Link className="button" href="/contact">
            Get in touch <Arrow />
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}
