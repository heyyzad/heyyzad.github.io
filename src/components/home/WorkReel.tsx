'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from '@/components/icons';
import { Picture } from '@/components/Picture';
import type { Status } from '@/content/types';
import { pad2 } from '@/lib/format';
import { prefersReducedMotion } from '@/lib/media';
import { leaveHome } from '@/lib/return-home';
import { updateHome } from './home-state';
import { fitName, Reel } from './reel';

export type ReelItem = {
  slug: string;
  href: string;
  name: string;
  kind: string;
  status: Status;
  statusLabel: string;
  tint: string;
  desc: string;
  facts: string[];
  card: string;
  wide: string;
};

export type ReelLabels = { section: string; goTo: string; explore: string };

const lift = (els: Iterable<Element>, ms: number, from = '60%') => {
  for (const el of els)
    el.animate([{ opacity: 0, transform: `translateY(${from})` }, { opacity: 1, transform: 'none' }], {
      duration: ms,
      easing: 'cubic-bezier(.2,.9,.25,1)',
    });
};

/** Section "Work": scrolling turns from one public project to the next. */
export function WorkReel({ items, labels }: { items: ReelItem[]; labels: ReelLabels }) {
  const section = useRef<HTMLElement>(null);
  const reel = useRef<Reel | null>(null);
  const router = useRouter();
  const [active, setActive] = useState(0);
  const item = items[active];

  useEffect(() => {
    const r = new Reel(section.current!, items.length, { reduced: prefersReducedMotion() });
    r.onChange = setActive;
    reel.current = r;
    const fit = () => fitName(section.current!.querySelector<HTMLElement>('.reel-name')!);
    addEventListener('resize', fit);
    return () => {
      removeEventListener('resize', fit);
      r.destroy();
      reel.current = null;
    };
  }, [items.length]);

  // A new project in view: the bar label and the background follow, the name fits, the text lifts in.
  const first = useRef(true);
  useEffect(() => {
    const root = section.current!;
    updateHome({ reelIndex: active, reelTint: items[active].tint });
    fitName(root.querySelector<HTMLElement>('.reel-name')!);
    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    lift(root.querySelectorAll('.reel-name, .reel-kind, .reel-desc, .reel-facts'), 500);
    lift(root.querySelectorAll('.reel-ghost'), 600, '16%');
  }, [active, items]);

  return (
    <section className="reel" id="work" aria-label={labels.section} ref={section} style={{ '--n': items.length } as CSSProperties}>
      {/* Where #work-<slug> lands: the scroll position at which that project is in front. */}
      {items.map((it, i) => (
        <span className="reel-at" id={`work-${it.slug}`} style={{ '--k': i } as CSSProperties} key={it.slug} />
      ))}
      <div className="reel-stage" id="reelStage">
        <div className="reel-head" id="reelHead">
          <div className="reel-top">
            <p className="reel-count">
              <span id="reelN">{pad2(active + 1)}</span>/{pad2(items.length)}
            </p>
            <div className="reel-ticks" id="reelTicks">
              {items.map((it, i) => (
                <button
                  type="button"
                  key={it.href}
                  aria-label={labels.goTo + it.name}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => reel.current?.go(i)}
                >
                  {pad2(i + 1)}
                </button>
              ))}
            </div>
          </div>
          <h2 className="reel-name" id="reelName">
            <span>{item.name}</span>
          </h2>
          <p className="reel-kind">
            <span id="reelKind">{item.kind}</span>
            <span className="st" id="reelSt" data-st={item.status}>
              {item.statusLabel}
            </span>
          </p>
        </div>

        {/* A click on the screens is a shortcut for the button below, which is the keyboard path. */}
        <div className="reel-view" id="reelView" onClick={() => {
            leaveHome(scrollY);
            router.push(item.href);
          }}>
          <i className="tl reel-glow" data-l="0" />
          <i className="tl reel-glow" data-l="1" />
          <span className="reel-ghost" aria-hidden="true">
            {pad2(active + 1)}
          </span>
          {items.map((it) => (
            <div className="set" key={it.href} aria-hidden="true">
              <div className="desk">
                <div className="scr">
                  <Picture file={it.wide} imgClass="pan" />
                </div>
              </div>
              <div className="phone">
                <Picture file={it.card} imgClass="pan" />
              </div>
            </div>
          ))}
        </div>

        <div className="reel-foot" id="reelFoot">
          <p className="reel-desc" id="reelDesc">
            {item.desc}
          </p>
          <ul className="reel-facts" id="reelFacts">
            {item.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <Link className="btn" id="reelOpen" href={item.href} prefetch={false}>
            <span>{labels.explore}</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
