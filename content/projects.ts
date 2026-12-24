import type { StaticImageData } from "next/image";

import algoSearchFound from "@/public/projects/algo-search-found.jpg";
import algoSearchNotebook from "@/public/projects/algo-search-notebook.jpg";
import algoSieve from "@/public/projects/algo-sieve.jpg";
import millarcFrame from "@/public/projects/millarc-frame.jpg";
import millarcHome from "@/public/projects/millarc-home.jpg";
import millarcScale from "@/public/projects/millarc-scale.jpg";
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
};

export const projects: Project[] = [
  {
    slug: "mareva-millarc",
    featured: true,
    title: "Mareva Millarc",
    tagline:
      "A gallery of Mareva’s abstract paintings. You can try out a frame and see how a piece would look above a sofa.",
    year: "2026",
    role: "Design and development",
    cardImage: millarcHome,
    cardAlt:
      "A row of abstract paintings beneath Mareva Millarc’s name on the gallery home page.",
    overview: [
      "Mareva paints in Middletown Springs, Vermont. I built a site where you can browse her work by year, see what’s available and ask her about a particular painting.",
      "It’s easy to lose track of size when you’re looking at art on a phone. A small study on paper can fill just as much of the screen as a large canvas.",
    ],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "Neon Postgres",
      "Vercel Blob",
      "Vitest",
      "Playwright",
    ],
    highlights: [
      {
        title: "A sofa for scale",
        body: "In the first version, the paintings hung over a bench. Mareva suggested a sofa instead. The preview uses the dimensions of each piece, including the frame if you’ve chosen one. Taller paintings hang a little higher so the bottom edge clears the back of the sofa.",
      },
      {
        title: "Keeping the gallery up to date",
        body: "Mareva has a private side of the site where she can add a painting, move it next to another one or mark it sold. She can also read the notes people send about her work.",
      },
    ],
    gallery: [
      {
        src: millarcFrame,
        alt: "Mareva’s painting Saudade in a natural wood frame beside the painting’s dimensions.",
        caption: "Saudade in a wood frame. The canvas is 24 by 20 inches.",
      },
      {
        src: millarcScale,
        alt: "The same framed painting shown to scale on a wall above a sofa.",
        caption: "The same piece with a little more of the room in view.",
      },
    ],
    liveUrl: "https://marevamillarc.com/",
  },
  {
    slug: "wolk-for-senate",
    featured: true,
    title: "Wolk for Senate",
    tagline:
      "A site for Dave Wolk’s Vermont Senate campaign, from his introduction to the fine print on the donation form.",
    year: "2026",
    role: "Design and full-stack development",
    cardImage: wolkHome,
    cardAlt:
      "Dave Wolk’s portrait beside the headline “A steady hand for Rutland.”",
    overview: [
      "Dave Wolk had more than fifty years of public service behind him when he ran for Vermont State Senate in 2026. Rutland County voters could read through his record or go straight to the three issues he wanted to tackle first.",
      "On the home page, Dave explains in his own words why he ran as an Independent. The green behind his initials comes from Castleton University, where he served as president. I paired it with serif headlines on a warm white background and checked each page against WCAG.",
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
        title: "Making a donation",
        body: "At the $100 threshold, the form requires the donor’s name and address. Before charging the card, the server checks the $1,940 limit per person and makes sure the donor has agreed to all three statements on the form.",
      },
      {
        title: "When it’s time to file",
        body: "The campaign team can download a CSV of contributions from a password-protected page. The columns follow the order on Vermont’s filing form, so nobody has to type all those names and addresses a second time.",
      },
    ],
    gallery: [
      {
        src: wolkPriorities,
        alt: "Dave talking with two people outside a brick building on the Priorities page.",
        caption: "Dave’s introduction to the Priorities page.",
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
    title: "algo.",
    tagline:
      "Five algorithms you can pause and step through, with the exact line of code behind each move.",
    year: "2021–2026",
    role: "Design and development",
    cardImage: algoSieve,
    cardAlt:
      "Highlighted code beside a number grid as the Sieve of Eratosthenes crosses out multiples of two.",
    overview: [
      "It’s hard to watch an animation and read the code at the same time. Pause the Sieve of Eratosthenes as it crosses out 24 and you can see both the calculation (2 × 12) and the line of code that did the work.",
      "In 2021, the sieve was the whole project. The 2026 rewrite uses TypeScript and Vite without a framework. You can now follow binary search, insertion sort, merge sort and quicksort the same way, with a short explanation at each step.",
    ],
    stack: ["Vite 7", "TypeScript", "PrismJS", "Vitest", "Vercel"],
    highlights: [
      {
        title: "The sieve that wouldn’t stop",
        body: "In the original JavaScript demo, Reset cleared the grid but left the loop running. After a short pause, the old sieve would carry on crossing out numbers on the new grid. Now each algorithm returns a list of steps. A separate player handles the timing, so you can stop at any step.",
      },
      {
        title: "Keeping your place",
        body: "A swap might take one line in Python and three in Java. Each listing maps the same step to its own lines, so you can switch between JavaScript, Python and Java without losing your place.",
      },
      {
        title: "The lonely brace",
        body: "On a phone, the browser would sometimes leave a closing brace all alone on the next line. I wrote a small line breaker that scores the possible places to wrap the code and keeps related pieces together.",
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
  },
  {
    slug: "personal-portfolio",
    title: "mtnsounds.com",
    tagline:
      "This site started as a single page of handwritten HTML in 2021. Here’s how it’s changed since then.",
    year: "2021–2026",
    role: "Design and development",
    cardImage: portfolioCurrent,
    cardAlt:
      "The current home page, with an ink drawing of a climber reaching for a hold.",
    overview: [
      "When I was learning to code, the site itself was the project. These days, the home page gives you a couple of examples of my work and a way to get in touch.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Sass", "Resend", "Vercel"],
    highlights: [
      {
        title: "Climber, coder, coach",
        body: "The old home page typed those words one letter at a time. If you came looking for a software engineer, you had to wait for “Climber” to finish. Turns out two sentences do the job.",
      },
      {
        title: "After dark",
        body: "The day and night scenes on the home page share a single drawing. A cutout along the ridge lets the sun slip behind the peaks. An SVG filter turns the granite blue and leaves the rope orange. If your device is set to reduce motion, the scene changes instantly.",
      },
      {
        title: "Back to HTML",
        body: "That first page grew into a React app. The 2026 version uses the Next.js App Router with React 19 and TypeScript. Next.js builds each page ahead of time, so your browser still gets a page of HTML.",
      },
      {
        title: "Straight to my inbox",
        body: "Resend emails me your note from the contact form with your address in the reply field. From there it’s an ordinary email conversation. The site doesn’t need a database.",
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
          "The old Skills page followed a feature through the systems behind it at HubSpot.",
      },
    ],
    liveUrl: "https://mtnsounds.com/",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
