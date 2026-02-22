"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "theme";

type ThemeMode = "light" | "dark";

function getInitialTheme(): ThemeMode {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeToggle() {
  const [mode, setMode] = React.useState<ThemeMode | null>(null);

  React.useEffect(() => {
    const initial = getInitialTheme();
    setMode(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  function toggleTheme() {
    if (!mode) return;
    const next = mode === "dark" ? "light" : "dark";
    setMode(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    window.localStorage.setItem(STORAGE_KEY, next);
  }

  if (!mode) {
    return (
      <Button
        variant="outline"
        aria-label="Toggle theme"
        disabled
        className="h-9 w-9 p-0"
      >
        <ThemeIcon mode="dark" />
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      onClick={toggleTheme}
      aria-label={mode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="h-9 w-9 p-0"
    >
      <ThemeIcon mode={mode} />
    </Button>
  );
}

function ThemeIcon({ mode }: { mode: ThemeMode }) {
  if (mode === "dark") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 stroke-current"
        fill="none"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 fill-current"
    >
      <path d="M21 15.5A9 9 0 1 1 8.5 3a7.5 7.5 0 1 0 12.5 12.5Z" />
    </svg>
  );
}
