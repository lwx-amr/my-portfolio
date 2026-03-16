"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { useState } from "react";

import { TabBar } from "@/components/TabBar";
import { ExperienceTab } from "@/components/tabs/ExperienceTab";
import { HomeTab } from "@/components/tabs/HomeTab";
import { ProjectsTab } from "@/components/tabs/ProjectsTab";
import { WritingTab } from "@/components/tabs/WritingTab";
import type { TabId } from "@/data/tabs";
import { tabs } from "@/data/tabs";

const panelMap: Record<TabId, ReactNode> = {
  home: <HomeTab />,
  experience: <ExperienceTab />,
  writing: <WritingTab />,
  projects: <ProjectsTab />,
};

export function TabContainer() {
  const [activeTab, setActiveTab] = useState<TabId>("home");

  return (
    <section className="space-y-5">
      <TabBar activeTab={activeTab} onChange={setActiveTab} />
      <div className="space-y-5">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;

          return (
            <section
              key={tab.id}
              id={`panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${tab.id}`}
              aria-hidden={!isActive}
              hidden={!isActive}
              className="tab-panel"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isActive ? (
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0, y: 16, filter: "blur(4px)", scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                    exit={{ opacity: 0, y: 12, filter: "blur(4px)", scale: 0.98 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                  >
                    {panelMap[tab.id]}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </section>
          );
        })}
      </div>
    </section>
  );
}
