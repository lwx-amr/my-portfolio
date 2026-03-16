import Image from "next/image";

import { GlowCard } from "@/components/GlowCard";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <GlowCard
      as="a"
      href={project.githubUrl}
      target="_blank"
      rel="noreferrer"
      className="glass-panel group block overflow-hidden rounded-[1.75rem] transition hover:-translate-y-1 hover:border-accent"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/80 transition group-hover:scale-110" />
        <span className="h-3 w-3 rounded-full bg-amber-300/80 transition group-hover:scale-110" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80 transition group-hover:scale-110" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-background/40">
        <Image
          src={project.image}
          alt={project.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {/* Gradient overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
      </div>
      <div className="space-y-3 p-4">
        <h3 className="text-lg font-semibold text-text-primary transition group-hover:text-accent">
          {project.name}
        </h3>
        <p className="text-sm text-text-muted">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </GlowCard>
  );
}
