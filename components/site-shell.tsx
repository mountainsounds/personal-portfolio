import type { ReactNode } from "react";

import Header from "@/components/header";
import SiteFooter from "@/components/site-footer";

export type PageId =
  "home" | "about" | "skills" | "projects" | "projects-detail" | "contact";

type SiteShellProps = {
  page: PageId;
  children: ReactNode;
};

export default function SiteShell({ page, children }: SiteShellProps) {
  return (
    <div className="site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main">{children}</main>
      <SiteFooter onContactPage={page === "contact"} />
    </div>
  );
}
