import Link from "next/link";

import { Arrow } from "@/components/icons";
import type { PageId } from "@/components/site-shell";
import ThemeToggle from "@/components/theme-toggle";

const pages = [
  { id: "projects", title: "Projects" },
  { id: "about", title: "About" },
  { id: "skills", title: "Skills" },
  { id: "contact", title: "Contact" },
] as const;

export default function Header({ page }: { page: PageId }) {
  return (
    <header className="header">
      <Link href="/" className="wordmark" aria-label="mtnsounds home">
        <svg viewBox="0 0 62 41" width="49" height="33" aria-hidden="true">
          <mask id="wordmark-phase">
            <rect width="62" height="41" fill="white" />
            <circle
              className="wordmark__shadow"
              cx="50"
              cy="6"
              r="8.2"
              fill="black"
            />
          </mask>
          <circle
            className="wordmark__sun"
            cx="45"
            cy="10"
            r="9"
            mask="url(#wordmark-phase)"
          />
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M0 38 10 24l2-1L23 4l8 13 3 3 3 5 6-9 8 10 2 1 9 11H0Zm10-4 10-8 3 1 4 4-4-20-13 23Zm24 0 8-4 9 3-8-11-9 12Z"
          />
        </svg>
        <span>mtnsounds</span>
      </Link>
      <nav aria-label="Main">
        {pages.map(({ id, title }) => (
          <Link
            href={`/${id}`}
            key={id}
            aria-current={
              page === id
                ? "page"
                : page === "projects-detail" && id === "projects"
                  ? "location"
                  : undefined
            }
            className={id === "contact" ? "contact-link" : undefined}
          >
            {title}
            {id === "contact" && <Arrow direction="up-right" />}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
