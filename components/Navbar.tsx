"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";

import type { PageId } from "@/components/PageShell";

const navLinks: Array<{ label: string; id: PageId }> = [
  { label: "home", id: "home" },
  { label: "experience", id: "experience" },
  { label: "projects", id: "projects" },
  { label: "blog", id: "writing" },
];

type NavbarProps = {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
};

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigate = useCallback(
    (id: PageId) => {
      onNavigate(id);
      setMenuOpen(false);
    },
    [onNavigate],
  );

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
          : ""
      }`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between px-6 py-5 sm:px-10 lg:px-16">
        <button
          type="button"
          onClick={() => handleNavigate("home")}
          className="terminal-label cursor-pointer text-lg font-bold text-text-primary tracking-tight"
        >
          amr<span className="text-accent">.</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-20 md:flex">
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavigate(link.id)}
              className={`terminal-label cursor-pointer group relative text-sm transition ${
                activePage === link.id
                  ? "text-accent"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                  activePage === link.id ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="flex cursor-pointer flex-col gap-1.5 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-6 bg-text-primary transition-all duration-300 ${
              menuOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-text-primary transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-text-primary transition-all duration-300 ${
              menuOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>

        <div className="hidden w-16 md:block" />
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="border-t border-border/20 bg-white px-6 pb-6 md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
            <div className="flex flex-col gap-1 pt-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  className={`cursor-pointer rounded-xl px-4 py-3 text-left text-sm transition ${
                    activePage === link.id
                      ? "bg-accent-soft text-accent font-semibold"
                      : "text-text-muted hover:bg-surface hover:text-text-primary"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
