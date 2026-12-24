import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Arrow } from "@/components/icons";
import SiteShell from "@/components/site-shell";
import climbingProfile from "@/public/climbingprofile.jpeg";

export const metadata: Metadata = {
  title: "About",
  description:
    "I grew up in Vermont and worked as a climbing guide before I learned to write software. These days I’m an engineer at HubSpot.",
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
            I grew up in rural Vermont with granite cliffs close by and a steady
            supply of maple syrup. I didn’t take up climbing until I went off to
            study philosophy, a long way from the mountains back home.
          </p>
          <p>
            After college I pursued training and certification with the American
            Mountain Guides Association. I helped build and coach the adult team
            at{" "}
            <a
              className="inline-link"
              href="https://www.saltpumpclimbing.com/coaching-adult-team-a-final-gladness-part-i/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Salt Pump Climbing Co. (my essay on coaching the adult team)"
            >
              Salt Pump Climbing&nbsp;Co.
            </a>{" "}
            I also guided around the U.S., spending my summers in Acadia.
          </p>
          <p>
            One of the things I liked about teaching was watching people
            surprise themselves. With some guidance and time to practice, they’d
            get up a climb they’d been sure was out of reach.
          </p>
          <p>
            Seeing that happen made the idea of changing careers less daunting.
            When I started learning to code, climbing gave me plenty of ideas
            for things to build.
          </p>
          <p>
            These days I’m a full-stack engineer at{" "}
            <Link className="inline-link" href="/skills">
              HubSpot
            </Link>
            . I still climb. Whether I’m stuck on a move or chasing down a bug,
            I’m getting better at calling it a day. The problem usually feels a
            little more doable the next morning.
          </p>
          <Link className="button" href="/contact">
            Get in touch <Arrow />
          </Link>
        </div>
      </article>
    </SiteShell>
  );
}
