'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/media';
import { startRibbons } from './ribbon-motion';

/** Four copies of the words, so the loop never shows a gap. */
function Words({ words }: { words: readonly string[] }) {
  return [0, 1, 2, 3].map((copy) =>
    words.map((w, i) => [<span key={`${copy}-${i}`}>{w}</span>, <i key={`${copy}-${i}-dot`} />]),
  );
}

export function Ribbons({ skills, tools }: { skills: readonly string[]; tools: readonly string[] }) {
  const area = useRef<HTMLDivElement>(null);
  const a = useRef<HTMLDivElement>(null);
  const b = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    return startRibbons([{ el: a.current!, dir: -1 }, { el: b.current!, dir: 1 }], area.current!);
  }, []);

  return (
    <div className="ribbons" id="ribbons" ref={area} aria-hidden="true">
      <div className="rib rib-b">
        <div className="ticker-track" ref={b}>
          <Words words={tools} />
        </div>
      </div>
      <div className="rib rib-a">
        <div className="ticker-track" ref={a}>
          <Words words={skills} />
        </div>
      </div>
    </div>
  );
}
