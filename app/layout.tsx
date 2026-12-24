import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import "@/styles/main.scss";

const sans = localFont({
  src: "./fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-sans",
});

const serif = localFont({
  src: "./fonts/newsreader.woff2",
  weight: "200 800",
  variable: "--font-serif",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://mtnsounds.com"),
  title: {
    default: "Zack Sawyer | Senior full-stack engineer and climber",
    template: "%s | Zack Sawyer",
  },
  description:
    "I’m Zack Sawyer, a senior full-stack engineer at HubSpot and a former climbing guide from Vermont. Here’s what I build after work.",
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply a saved choice before the browser paints the page. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              const theme = localStorage.getItem("theme");
              if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
            } catch {}`,
          }}
        />
      </head>
      <body className={`${sans.variable} ${serif.variable}`}>{children}</body>
    </html>
  );
}
