"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "cdg-theme";
const CHANGE_EVENT = "cdg-themechange";

const THEME_COLORS: Record<Theme, string> = {
  light: "#f2f0e9",
  dark: "#121311",
};

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function currentTheme(): Theme {
  const value = document.documentElement.dataset.theme;
  return value === "dark" || value === "light" ? value : systemTheme();
}

function applyTheme(theme: Theme, source: "user" | "system") {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.themeSource = source;
  root.style.colorScheme = theme;

  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (meta) meta.content = THEME_COLORS[theme];

  window.dispatchEvent(
    new CustomEvent<Theme>(CHANGE_EVENT, { detail: theme }),
  );
}

export default function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const stored = storedTheme();
    const initial = stored ?? currentTheme();
    setTheme(initial);
    applyTheme(initial, stored ? "user" : "system");

    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const onSystemChange = (event: MediaQueryListEvent) => {
      if (
        document.documentElement.dataset.themeSource === "user" ||
        storedTheme()
      ) {
        return;
      }

      applyTheme(event.matches ? "dark" : "light", "system");
    };

    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;

      if (event.newValue === "light" || event.newValue === "dark") {
        applyTheme(event.newValue, "user");
      } else {
        applyTheme(systemTheme(), "system");
      }
    };

    const onLocalChange = (event: Event) => {
      const next = (event as CustomEvent<Theme>).detail;
      if (next === "light" || next === "dark") setTheme(next);
    };

    media.addEventListener("change", onSystemChange);
    window.addEventListener("storage", onStorage);
    window.addEventListener(CHANGE_EVENT, onLocalChange);

    return () => {
      media.removeEventListener("change", onSystemChange);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener(CHANGE_EVENT, onLocalChange);
    };
  }, []);

  const toggle = () => {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode, blocked cookies); the
      // attribute and in-memory state still switch for this visit.
    }

    applyTheme(next, "user");
    setTheme(next);
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className={`theme-toggle${className ? ` ${className}` : ""}`}
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onClick={toggle}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="theme-toggle__icon theme-toggle__icon--sun"
      >
        <circle cx="8" cy="8" r="2.7" stroke="currentColor" strokeWidth="1.1" />
        <path
          d="M8 1.3v1.4M8 13.3v1.4M1.3 8h1.4M13.3 8h1.4M3.3 3.3l1 1M11.7 11.7l1 1M12.7 3.3l-1 1M4.3 11.7l-1 1"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="square"
        />
      </svg>

      <svg
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="theme-toggle__icon theme-toggle__icon--moon"
      >
        <path
          d="M13.2 9.8A5.7 5.7 0 0 1 6.2 2.8a5.7 5.7 0 1 0 7 7Z"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
