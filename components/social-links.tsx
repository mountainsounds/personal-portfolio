import { GitHubIcon, LinkedInIcon, YouTubeIcon } from "@/components/icons";

const socialLinks = [
  {
    href: "https://github.com/mountainsounds",
    label: "GitHub",
    Icon: GitHubIcon,
  },
  {
    href: "https://www.linkedin.com/in/zack-sawyer-mountain-sounds/",
    label: "LinkedIn",
    Icon: LinkedInIcon,
  },
  {
    href: "https://www.youtube.com/channel/UC-t1xXxxGfnFZEpR-2PprwA",
    label: "YouTube",
    Icon: YouTubeIcon,
  },
];

export default function SocialLinks() {
  return (
    <div className="social">
      {socialLinks.map(({ href, label, Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
        >
          <Icon />
        </a>
      ))}
    </div>
  );
}
