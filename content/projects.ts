import type { StaticImageData } from "next/image";

import algoSearchFound from "@/public/projects/algo-search-found.jpg";
import algoSearchNotebook from "@/public/projects/algo-search-notebook.jpg";
import algoSieve from "@/public/projects/algo-sieve.jpg";
import portfolioCurrent from "@/public/projects/portfolio-current.jpg";
import portfolioHome from "@/public/projects/portfolio-home.jpg";
import portfolioSkills from "@/public/projects/portfolio-skills.jpg";
import wolkDonate from "@/public/projects/wolk-donate.jpg";
import wolkHome from "@/public/projects/wolk-home.jpg";
import wolkPriorities from "@/public/projects/wolk-priorities.jpg";

export type Project = {
  slug: string;
  featured?: boolean;
  title: string;
  tagline: string;
  year: string;
  role: string;
  cardImage: StaticImageData;
  cardAlt: string;
  overview: string[];
  stack: string[];
  highlights: { title: string; body: string }[];
  gallery: { src: StaticImageData; alt: string; caption: string }[];
  liveUrl: string;
  sourceUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "wolk-for-senate",
    featured: true,
    title: "Wolk for Senate",
    tagline:
      "A website for Dave Wolk’s Vermont Senate campaign, with a little less paperwork for the people counting donations.",
    year: "2026",
    role: "Design and full-stack development",
    cardImage: wolkHome,
    cardAlt:
      "Dave Wolk’s portrait beside the headline “A steady hand for Rutland.”",
    overview: [
      "Dave Wolk ran for Vermont State Senate as an Independent in Rutland County in 2026. I designed and built his campaign site.",
      "The green is Castleton green. Dave was president of the university, and I wanted that bit of his history on the page. I paired it with warm white paper and serif headlines and kept the copy in Dave’s own voice. I checked every page against WCAG.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Neon Postgres",
      "Stripe Checkout",
      "Resend",
      "Vercel",
      "Vitest",
      "Playwright",
    ],
    highlights: [
      {
        title: "Before the charge",
        body: "The server checks the $1,940 cap per person before charging a card. At the $100 threshold, it requires the donor’s name and address. It also checks that every donor has agreed to all three statements on the form.",
      },
      {
        title: "After the charge",
        body: "Someone on the campaign has to account for every dollar. I gave the team a password-protected page where they can download a CSV with the columns in the exact order Vermont’s filing uses. No one has to type a donor’s address twice.",
      },
    ],
    gallery: [
      {
        src: wolkPriorities,
        alt: "Dave talking with two people outside a brick building on the Priorities page.",
        caption: "Dave opens with the three issues he wants to tackle first.",
      },
      {
        src: wolkDonate,
        alt: "A row of donation amounts on a green background.",
        caption: "Donors choose an amount before filling in their details.",
      },
    ],
    liveUrl: "https://wolkforsenate.com/",
  },
  {
    slug: "algo",
    featured: true,
    title: "algo.",
    tagline:
      "Five algorithms you can pause and step through, with the exact line of code behind each move.",
    year: "2021–2026",
    role: "Design and development",
    cardImage: algoSieve,
    cardAlt:
      "Highlighted code beside a number grid as the Sieve of Eratosthenes crosses out multiples of two.",
    overview: [
      "In 2021 I wrote a little JavaScript animation of the Sieve of Eratosthenes. It had a peculiar bug. If you hit Reset halfway through, the old sieve kept crossing out numbers on the new grid.",
      "I rebuilt it in 2026 with TypeScript, Vite and no framework. Binary search, insertion sort, merge sort and quicksort have since joined the sieve. Each move gets a short explanation and a highlight in the code.",
    ],
    stack: ["Vite 7", "TypeScript", "PrismJS", "Vitest", "Vercel"],
    highlights: [
      {
        title: "Getting Reset to work",
        body: "The first version slept between trips around the loop. Reset cleared the screen, but it couldn’t stop the loop. Now each algorithm writes out a list of steps. A small player takes care of the timing, so you can pause on a single comparison or start over whenever you like.",
      },
      {
        title: "One step, three languages",
        body: "A swap might take one line in Python and three in Java. Each listing maps the same step to its own lines, so you can switch between JavaScript, Python and Java without losing your place.",
      },
      {
        title: "The lonely brace",
        body: "On a phone, the browser would sometimes wrap a single closing brace onto a line of its own. I wrote a small line breaker that scores the possible breaks and keeps related pieces of code together.",
      },
    ],
    gallery: [
      {
        src: algoSearchNotebook,
        alt: "Pencil-shaded bars and a red dashed target line on graph paper.",
        caption:
          "In Notebook, binary search scratches out the bars it can rule out.",
      },
      {
        src: algoSearchFound,
        alt: "One bar turns green where it meets the target line in the dark theme.",
        caption: "The same search in Signal, just as it finds the target.",
      },
    ],
    liveUrl: "https://algo.mtnsounds.com/",
    sourceUrl: "https://github.com/mountainsounds/sieveAlgoDemo",
  },
  {
    slug: "personal-portfolio",
    title: "mtnsounds.com",
    tagline:
      "I started this site while learning to code in 2021. Here’s what’s changed since that first page.",
    year: "2021–2026",
    role: "Design and development",
    cardImage: portfolioCurrent,
    cardAlt:
      "The current home page, with an ink drawing of a climber reaching for a hold.",
    overview: [
      "The first version was a single page of HTML I wrote by hand. Somewhere along the way it became a React app. In 2026 I rebuilt it with the Next.js App Router, React 19 and TypeScript.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Sass", "Resend", "Vercel"],
    highlights: [
      {
        title: "Climber, coder, coach",
        body: "The old home page typed those words one letter at a time. You had to wait around to get the whole story. Turns out two sentences do the job, and there’s room for a couple of projects underneath.",
      },
      {
        title: "Straight to my inbox",
        body: "Next.js builds each page ahead of time. The contact form is the only component that needs its own client-side code. Resend emails me your note with your address in the reply field. I can hit Reply, and the site doesn’t need a database.",
      },
    ],
    gallery: [
      {
        src: portfolioHome,
        alt: "The previous home page with Zack’s name over a photograph of two climbers on a snowy ridge.",
        caption: "The previous home page, caught on “Climber.”",
      },
      {
        src: portfolioSkills,
        alt: "The previous Skills page with four stages from interface to analytics on a dark teal background.",
        caption:
          "The old Skills page followed a feature through the systems I work on at HubSpot.",
      },
    ],
    liveUrl: "https://mtnsounds.com/",
    sourceUrl: "https://github.com/mountainsounds/personal-portfolio",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
