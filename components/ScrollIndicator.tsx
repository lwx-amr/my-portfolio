"use client";

import { motion } from "framer-motion";

export function ScrollIndicator() {
  return (
    <div className="flex justify-center pb-8">
      <a
        href="#content"
        aria-label="Scroll to content"
        className="flex flex-col items-center gap-2 text-text-muted transition hover:text-accent"
      >
        <span className="terminal-label text-xs">scroll</span>
        <motion.div
          className="h-8 w-5 rounded-full border border-border/60"
          initial={{ opacity: 0.6 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
        >
          <motion.div
            className="mx-auto mt-1.5 h-2 w-1 rounded-full bg-accent"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </a>
    </div>
  );
}
