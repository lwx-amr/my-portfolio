"use client";

import Image from "next/image";

import { AnimatedGradientText } from "@/components/AnimatedGradientText";
import { SkillCloud } from "@/components/skills/SkillCloud";

import { TypingAnimation } from "@/components/TypingAnimation";

const rotatingLines = [
  "> building scalable systems",
  "> built for traffic, designed for growth",
  "> from Cairo to the world",
];

const socialLinks = [
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/amrhussien98",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "github",
    href: "https://github.com/lwx-amr",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
  {
    label: "email",
    href: "mailto:amrhusmohamed@gmail.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
];

export function Hero() {
  return (
    <div className="flex flex-col gap-8 pt-12">
      {/* Main hero: left (image + name + info) | right (skill cloud) */}
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
        {/* Left side: social rail + avatar + identity stacked */}
        <div className="flex flex-1 gap-6">
          {/* Social icons — vertical rail */}
          <nav
            aria-label="Social links"
            className="hidden flex-col items-center gap-4 pt-4 lg:flex"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={link.label}
                className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-text-muted transition hover:border-accent hover:bg-accent-soft hover:text-accent"
              >
                {link.icon}
                <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-md bg-surface px-2 py-1 text-xs text-text-primary opacity-0 shadow-lg transition group-hover:opacity-100">
                  {link.label}
                </span>
              </a>
            ))}
            <div className="h-8 w-px bg-gradient-to-b from-border to-transparent" />
            <a
              href="https://drive.google.com/file/d/1cSWfnSSpBY9-qNhZuuqNXqvxpCZkUpGn/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              aria-label="Download resume"
              className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-text-muted transition hover:border-accent hover:bg-accent-soft hover:text-accent"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-md bg-surface px-2 py-1 text-xs text-text-primary opacity-0 shadow-lg transition group-hover:opacity-100">
                resume
              </span>
            </a>
          </nav>

          {/* Avatar above name + identity */}
          <div className="flex flex-col items-center gap-5 text-center lg:items-center">
            {/* Avatar — full image, fade at bottom */}
            <div className="relative -mb-14 h-72 w-56 sm:h-96 sm:w-72">
              <Image
                src="/images/avatar.png"
                alt="Amr Hussien"
                fill
                priority
                sizes="(max-width: 640px) 224px, 288px"
                className="object-contain object-top"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-1/3"
                style={{ background: "linear-gradient(to bottom, transparent, var(--background))" }}
              />
            </div>

            <h1 className="relative z-10 terminal-label text-5xl font-bold tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              <AnimatedGradientText>Amr</AnimatedGradientText>
              <br />
              <AnimatedGradientText>Hussien</AnimatedGradientText>
            </h1>

            <p className="terminal-label text-lg text-text-muted sm:text-xl">
              Software Engineer
            </p>

            <TypingAnimation items={rotatingLines} />

            <p className="max-w-md text-sm leading-7 text-text-body/80">
              Software Engineer crafting scalable systems across fintech and marketplaces.
              From microservices and cloud infrastructure to seamless payment integrations, I build what users rely on daily.
            </p>

            {/* Mobile social links + resume */}
            <nav aria-label="Social links" className="flex gap-3 lg:hidden">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-text-muted transition hover:border-accent hover:bg-accent-soft hover:text-accent"
                >
                  {link.icon}
                </a>
              ))}
              <a
                href="https://drive.google.com/file/d/1cSWfnSSpBY9-qNhZuuqNXqvxpCZkUpGn/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                aria-label="Download resume"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border/60 text-text-muted transition hover:border-accent hover:bg-accent-soft hover:text-accent"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </nav>
          </div>
        </div>

        {/* Right side: skill cloud */}
        <div className="relative flex-1">
          <SkillCloud />
        </div>
      </div>
    </div>
  );
}
