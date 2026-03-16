"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const STORAGE_KEY = "amr-portfolio-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const stored = localStorage.getItem(STORAGE_KEY);
    const current = root.dataset.theme === "light" || stored === "light" ? "light" : "dark";
    setTheme(current);
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextTheme = theme === "dark" ? "light" : "dark";

    document.body.classList.add("flicker-transition");
    window.setTimeout(() => {
      root.classList.toggle("dark", nextTheme === "dark");
      root.dataset.theme = nextTheme;
      localStorage.setItem(STORAGE_KEY, nextTheme);
      setTheme(nextTheme);
    }, 120);
    window.setTimeout(() => document.body.classList.remove("flicker-transition"), 340);
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="terminal-label inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-2 text-xs text-text-muted transition hover:border-accent hover:text-accent"
      aria-label="Toggle color theme"
    >
      <span>{mounted ? (isDark ? "dark" : "light") : "theme"}</span>
      {mounted && (
        <div
          className="relative flex h-4 w-8 items-center rounded-full bg-border/60 transition"
          style={isDark ? { backgroundColor: "var(--accent-soft)" } : undefined}
        >
          <motion.div
            className="absolute h-3 w-3 rounded-full bg-accent shadow-[0_0_6px_var(--accent-soft)]"
            layout
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            style={{ left: isDark ? "calc(100% - 14px)" : "2px" }}
          />
        </div>
      )}
    </button>
  );
}
