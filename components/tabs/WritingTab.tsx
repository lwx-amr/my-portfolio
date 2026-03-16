import Image from "next/image";

import { GlowCard } from "@/components/GlowCard";
import { posts } from "@/data/writing";

export function WritingTab() {
  return (
    <section>
      <h2 className="mb-8 text-3xl font-bold text-text-primary">Blog</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {posts.map((post) => (
          <GlowCard
            key={post.url}
            as="a"
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="group block overflow-hidden rounded-2xl border border-border/40 bg-surface/60 transition hover:-translate-y-1 hover:border-accent hover:shadow-lg"
          >
            <div className="relative aspect-[2/1] overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="space-y-3 p-5">
              <div className="flex items-center gap-3">
                <span className="text-xs text-text-muted">{post.date}</span>
                <div className="flex gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-0.5 text-[10px] text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-text-primary transition group-hover:text-accent">
                {post.title}
              </h3>
              <p className="text-sm leading-6 text-text-muted">
                {post.summary}
              </p>
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
}
