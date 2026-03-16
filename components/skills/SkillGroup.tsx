"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

import type { SkillGroup as SkillGroupType } from "@/data/skills";

export function SkillGroup({
  group,
  delay = 0,
}: {
  group: SkillGroupType;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.section
      ref={ref}
      className="rounded-[1.5rem] border border-border/80 bg-surface/60 p-4"
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: 0.4, delay: delay / 1000, ease: "easeOut" }}
    >
      {delay === 0 && (
        <motion.p
          className="terminal-label mb-2 text-xs text-text-muted"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          [INIT] loading modules...
        </motion.p>
      )}
      <h3 className="terminal-label text-sm text-accent">{group.name}</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {group.items.map((skill, index) => (
          <motion.span
            key={skill}
            className="terminal-label rounded-full border border-border px-3 py-1.5 text-xs text-text-body transition hover:-translate-y-0.5 hover:border-accent hover:bg-accent-soft hover:text-accent hover:shadow-[0_4px_12px_var(--accent-soft)]"
            initial={{ opacity: 0, y: 6 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{
              duration: 0.25,
              delay: delay / 1000 + 0.15 + index * 0.03,
              ease: "easeOut",
            }}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.section>
  );
}
