"use client";

import { useEffect } from "react";

function isDark() {
  return getComputedStyle(document.documentElement).colorScheme === "dark";
}

function syncFavicon() {
  const icon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
  const path = isDark() ? "/icon-dark.svg" : "/icon.svg";
  if (icon && new URL(icon.href).pathname !== path) icon.href = path;
}

function toggleTheme() {
  const theme = isDark() ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  syncFavicon();
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The choice still works in this tab when storage is blocked.
  }
}

export default function ThemeToggle() {
  useEffect(() => {
    function syncTabs(event: StorageEvent) {
      if (event.key !== "theme" && event.key !== null) return;
      if (event.newValue === "light" || event.newValue === "dark") {
        document.documentElement.dataset.theme = event.newValue;
      } else {
        delete document.documentElement.dataset.theme;
      }
      syncFavicon();
    }
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    syncFavicon();
    preference.addEventListener("change", syncFavicon);
    window.addEventListener("storage", syncTabs);
    return () => {
      preference.removeEventListener("change", syncFavicon);
      window.removeEventListener("storage", syncTabs);
    };
  }, []);

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      <span className="theme-toggle__label">
        Switch to <span className="day-only">dark</span>
        <span className="night-only">light</span> mode
      </span>
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <mask id="lunar-shadow">
          <rect width="32" height="32" fill="white" />
          <circle className="shadow" cx="21" cy="11" r="10" />
        </mask>
        <circle
          className="disk"
          cx="16"
          cy="16"
          r="11"
          fill="currentColor"
          mask="url(#lunar-shadow)"
        />
        <path
          className="rays"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          d="M16 2v3m0 22v3M2 16h3m22 0h3M6 6l2.3 2.3m15.4 15.4L26 26M6 26l2.3-2.3M23.7 8.3 26 6"
        />
        <path
          className="spark"
          d="M22 3q.5 5.6 5 6-4.5.4-5 6-.5-5.6-5-6 4.5-.4 5-6"
          fill="var(--accent)"
        />
      </svg>
    </button>
  );
}
