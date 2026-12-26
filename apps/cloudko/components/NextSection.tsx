'use client';

import { useEffect, useState } from 'react';
import type { Cue } from '@/lib/content';

const BAR_PX = 44;

/**
 * Names the first section still below the screen and jumps to it, so the bottom edge never reads as the end.
 * Mount it last in the column that holds the sections. It takes the same room when it has nothing to say.
 */
export default function NextSection({ cues }: { cues: readonly Cue[] }) {
  const [next, setNext] = useState<Cue | null>(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const below = new Set(cues.map((cue) => cue.id));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) below.delete(target.id);
          else below.add(target.id);
        }
        setNext(cues.find((cue) => below.has(cue.id)) ?? null);
      },
      // Everything above the bar counts as reached, so a jump past several sections still reports each one.
      { rootMargin: `9999999px 0px -${BAR_PX}px 0px` },
    );

    for (const { id } of cues) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [cues]);

  return (
    <div className="pointer-events-none sticky bottom-0 z-10" style={{ height: BAR_PX }}>
      {next && (
        <a
          href={`#${next.id}`}
          className="pointer-events-auto flex h-full items-center gap-3 bg-ink font-[family-name:var(--font-jetbrains-mono)] text-[11px] uppercase tracking-[0.08em] outline-none focus-visible:underline"
        >
          <span aria-hidden className="text-[15px]">
            ↓
          </span>
          {next.label}
          <span className="text-muted">{next.detail}</span>
        </a>
      )}
    </div>
  );
}
