"use client";

import { motion } from "framer-motion";

import { GlowCard } from "@/components/GlowCard";
import type { ExperienceItem } from "@/data/experience";

export function ExperienceCard({ item }: { item: ExperienceItem }) {
  return (
    <motion.div whileHover={{ y: -2 }} transition={{ duration: 0.2 }}>
      <GlowCard className="glass-panel rounded-[1.75rem] border-l-2 border-l-transparent p-5 transition-[border-color] hover:border-l-accent">
        <p className="terminal-label text-sm text-accent">{item.path}</p>
        <div className="mt-3 space-y-3">
          <div>
            <h3 className="text-xl font-semibold text-text-primary">{item.company}</h3>
            <p className="terminal-label text-sm text-text-muted">
              {item.role} | {item.period} | {item.location}
            </p>
          </div>
          <ul className="space-y-2 text-sm leading-7 text-text-body">
            {item.highlights.map((highlight) => (
              <li key={highlight}>• {highlight}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {item.tech.map((tag) => (
              <span
                key={tag}
                className="terminal-label rounded-full border border-border px-3 py-1 text-xs text-text-muted transition hover:border-accent hover:bg-accent-soft hover:text-accent hover:shadow-[0_2px_8px_var(--accent-soft)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
}
