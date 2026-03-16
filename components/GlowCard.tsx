"use client";

import type { ElementType, MouseEvent, ReactNode } from "react";
import { useCallback, useRef } from "react";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  [key: string]: unknown;
};

export function GlowCard({
  children,
  className = "",
  as: Tag = "div",
  ...rest
}: GlowCardProps) {
  const ref = useRef<HTMLElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--glow-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--glow-y", `${e.clientY - rect.top}px`);
  }, []);

  const handleMouseLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--glow-x");
    el.style.removeProperty("--glow-y");
  }, []);

  return (
    <Tag
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glow-card ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
