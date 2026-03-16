"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { ExperienceTab } from "@/components/tabs/ExperienceTab";
import { ProjectsTab } from "@/components/tabs/ProjectsTab";
import { WritingTab } from "@/components/tabs/WritingTab";

export type PageId = "home" | "experience" | "projects" | "writing";

const pageContent: Record<Exclude<PageId, "home">, React.ReactNode> = {
  experience: <ExperienceTab />,
  projects: <ProjectsTab />,
  writing: <WritingTab />,
};

export function PageShell() {
  const [activePage, setActivePage] = useState<PageId>("home");

  return (
    <>
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      <AnimatePresence mode="wait">
        {activePage === "home" ? (
          <motion.section
            key="home"
            className="relative flex min-h-screen flex-col justify-center px-6 py-4 pb-32 sm:pb-4 sm:px-10 lg:px-16"
            initial={{ opacity: 0, filter: "blur(4px)", scale: 0.98 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, filter: "blur(4px)", scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="mx-auto w-full max-w-7xl">
              <Hero />
            </div>
          </motion.section>
        ) : (
          <motion.div
            key={activePage}
            className="relative mx-auto min-h-screen w-full max-w-6xl px-4 pt-24 pb-32 sm:pb-16 sm:px-6 lg:px-8"
            initial={{ opacity: 0, filter: "blur(4px)", scale: 0.98 }}
            animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
            exit={{ opacity: 0, filter: "blur(4px)", scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {pageContent[activePage]}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
