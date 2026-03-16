"use client";

import { useEffect, useState } from "react";

import { BlinkingCursor } from "@/components/BlinkingCursor";

const TYPING_DELAY = 50;
const DELETING_DELAY = 30;
const HOLD_DELAY = 2000;

export function TypingAnimation({ items }: { items: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = items[index] ?? "";

    if (!isDeleting && displayed === current) {
      const timeout = window.setTimeout(() => setIsDeleting(true), HOLD_DELAY);
      return () => window.clearTimeout(timeout);
    }

    if (isDeleting && displayed === "") {
      setIsDeleting(false);
      setIndex((value) => (value + 1) % items.length);
      return;
    }

    const timeout = window.setTimeout(
      () => {
        setDisplayed((value) =>
          isDeleting
            ? current.slice(0, Math.max(value.length - 1, 0))
            : current.slice(0, value.length + 1),
        );
      },
      isDeleting ? DELETING_DELAY : TYPING_DELAY,
    );

    return () => window.clearTimeout(timeout);
  }, [displayed, index, isDeleting, items]);

  return (
    <p className="terminal-label min-h-7 text-sm text-accent sm:text-base">
      {displayed}
      <BlinkingCursor className="ml-1 text-accent" />
    </p>
  );
}
