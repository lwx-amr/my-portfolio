"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

import type { TabId } from "@/data/tabs";
import { tabs } from "@/data/tabs";

type TabBarProps = {
  activeTab: TabId;
  onChange: (tab: TabId) => void;
};

type PillPosition = {
  left: number;
  width: number;
};

export function TabBar({ activeTab, onChange }: TabBarProps) {
  const buttonRefs = useRef<Map<TabId, HTMLButtonElement>>(new Map());
  const [pill, setPill] = useState<PillPosition>({ left: 0, width: 0 });

  const measurePill = useCallback(() => {
    const el = buttonRefs.current.get(activeTab);
    if (!el) return;
    setPill({ left: el.offsetLeft, width: el.offsetWidth });
  }, [activeTab]);

  useEffect(() => {
    measurePill();
    window.addEventListener("resize", measurePill);
    return () => window.removeEventListener("resize", measurePill);
  }, [measurePill]);

  return (
    <nav
      aria-label="Portfolio sections"
      className="glass-panel sticky top-4 z-20 overflow-x-auto rounded-full px-2 py-2"
    >
      <div className="relative flex min-w-max items-center gap-2">
        {pill.width > 0 && (
          <motion.div
            className="absolute top-0 h-full rounded-full bg-accent-soft shadow-[0_0_12px_var(--accent-soft)]"
            initial={false}
            animate={{ left: pill.left, width: pill.width }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
          />
        )}
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <button
              key={tab.id}
              ref={(el) => {
                if (el) buttonRefs.current.set(tab.id, el);
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => onChange(tab.id)}
              className={`terminal-label relative z-10 rounded-full px-4 py-2 text-sm transition ${
                isActive
                  ? "text-accent"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
