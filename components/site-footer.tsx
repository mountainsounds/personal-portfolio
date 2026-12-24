import Link from "next/link";

import SocialLinks from "@/components/social-links";
import { Arrow } from "@/components/icons";

export default function SiteFooter({
  onContactPage,
}: {
  onContactPage: boolean;
}) {
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} Zack Sawyer</p>
      <SocialLinks />
      {onContactPage ? (
        <Link href="/" className="text-link">
          <Arrow direction="left" /> Back home
        </Link>
      ) : (
        <Link href="/contact" className="text-link">
          Get in touch <Arrow direction="up-right" />
        </Link>
      )}
    </footer>
  );
}
