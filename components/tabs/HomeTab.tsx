import { GlowCard } from "@/components/GlowCard";
import { experience } from "@/data/experience";

export function HomeTab() {
  const condensedExperience = experience.map((item) => ({
    slug: item.slug,
    path: item.shortPath,
    title: `${item.role}, ${item.company}`,
    period: item.period,
    summary: item.summary,
  }));

  return (
    <div className="space-y-6">
      {/* About */}
      <GlowCard className="glass-panel rounded-[2rem] p-6">
        <p className="terminal-label text-sm text-accent">amr@portfolio:~$ cat about.md</p>
        <p className="mt-4 max-w-3xl text-base leading-8 text-text-body">
          Backend engineer with 5 years of experience, currently developing microservices
          at Kuwait International Bank. Cut infrastructure costs by 50% at KIB and 15% at
          Camlist through smart cloud optimization on AWS and GCP. Built payment systems,
          serverless architecture, and AI features using RAG models. Most comfortable in
          Node/TypeScript/NestJS, with hands-on experience in Kubernetes, Docker, and
          cloud-native deployments. B.Sc. in Computer Science from Cairo University.
        </p>
      </GlowCard>

      {/* Experience summary — bento grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {condensedExperience.map((item) => (
          <GlowCard key={item.slug} className="glass-panel rounded-[1.5rem] p-5">
            <p className="terminal-label text-sm text-accent">{item.path}</p>
            <h3 className="mt-3 text-lg font-semibold text-text-primary">{item.title}</h3>
            <p className="terminal-label mt-1 text-xs text-text-muted">{item.period}</p>
            <p className="mt-3 text-sm text-text-body">{item.summary}</p>
          </GlowCard>
        ))}
      </div>
    </div>
  );
}
