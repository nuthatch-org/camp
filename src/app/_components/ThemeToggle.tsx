"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "olive-theme";
type Theme = "night" | "day";

// Dark olive ("night") is the default. "day" is the paper theme, opted into here only.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("night");

  useEffect(() => {
    setTheme(
      document.documentElement.getAttribute("data-olive-theme") === "day"
        ? "day"
        : "night",
    );
  }, []);

  function choose(next: Theme) {
    const root = document.documentElement;
    if (next === "day") {
      root.setAttribute("data-olive-theme", "day");
    } else {
      root.removeAttribute("data-olive-theme");
    }
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // storage unavailable (private mode): the switch still applies for this visit
    }
    setTheme(next);
  }

  const next: Theme = theme === "day" ? "night" : "day";
  const label = next === "day" ? "Paper theme" : "Olive theme";

  return (
    <button
      type="button"
      className="theme-toggle"
      data-theme-toggle
      aria-label={`Switch to ${label.toLowerCase()}`}
      onClick={() => choose(next)}
    >
      Switch to {label.toLowerCase()}
    </button>
  );
}
