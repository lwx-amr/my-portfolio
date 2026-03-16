"use client";

import { motion } from "framer-motion";

import { GlowCard } from "@/components/GlowCard";
import { experience } from "@/data/experience";

export function Timeline() {
  return (
    <div className="relative">
      {/* Center line */}
      <div className="absolute left-[7px] top-0 h-full w-0.5 bg-gradient-to-b from-accent via-border to-transparent sm:left-1/2 sm:-translate-x-px" />

      <div className="space-y-12">
        {experience.map((item, index) => {
          const isLeft = index % 2 === 0;

          return (
            <motion.div
              key={item.slug}
              className="relative"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
            >
              {/* Dot on the line */}
              <div className="absolute left-0 top-6 z-10 sm:left-1/2 sm:-translate-x-1/2">
                <span
                  className={`block h-4 w-4 rounded-full border-[3px] ${
                    item.current
                      ? "border-accent bg-accent-soft shadow-[0_0_12px_var(--accent-soft)]"
                      : "border-border bg-surface"
                  }`}
                  style={item.current ? { animation: "pulseGlow 2s ease-in-out infinite" } : undefined}
                />
              </div>

              {/* Horizontal connector — hidden on mobile */}
              <div
                className={`absolute top-[1.65rem] hidden h-px bg-border sm:block ${
                  isLeft
                    ? "right-1/2 w-8 mr-2"
                    : "left-1/2 w-8 ml-2"
                }`}
              />

              {/* Card */}
              <div
                className={`ml-8 sm:ml-0 sm:w-[calc(50%-2.5rem)] ${
                  isLeft ? "sm:mr-auto" : "sm:ml-auto"
                }`}
              >
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface/60 px-3 py-1">
                  <span className={`h-2 w-2 rounded-full ${item.current ? "bg-accent" : "bg-text-muted/40"}`} />
                  <span className="terminal-label text-xs text-text-muted">{item.period}</span>
                </div>

                <GlowCard className="glass-panel rounded-2xl p-5">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-text-primary">{item.company}</h3>
                      <p className="terminal-label mt-1 text-sm text-accent">
                        {item.role} · {item.location}
                      </p>
                    </div>

                    <ul className="space-y-2 text-sm leading-7 text-text-body">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent/60" />
                          {highlight}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {item.tech.map((tag) => (
                        <span
                          key={tag}
                          className="terminal-label rounded-full border border-border px-3 py-1 text-xs text-text-muted transition hover:border-accent hover:bg-accent-soft hover:text-accent"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlowCard>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
