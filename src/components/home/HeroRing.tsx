'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from '@/components/icons';
import { Picture } from '@/components/Picture';
import type { Status } from '@/content/types';
import { pad2 } from '@/lib/format';
import { prefersReducedMotion } from '@/lib/media';
import { leaveHome } from '@/lib/return-home';
import { updateHome } from './home-state';
import { Orbit } from './orbit';

export type HeroItem = {
  href: string;
  name: string;
  kind: string;
  status: Status;
  statusLabel: string;
  tint: string;
  card: string;
  wide: string;
};

export type HeroLabels = { ring: string; prev: string; next: string; hint: string; lede: string; open: string; all: string };

const ECHOES = 3;
/** The two faded screens on the floor (phones only) show these projects. */
const FAR = [1, 3];

/** The hero: six real screens turning round the name, and a caption for the one in front. */
export function HeroRing({ items, labels, fullName }: { items: HeroItem[]; labels: HeroLabels; fullName: string }) {
  const root = useRef<HTMLElement>(null);
  // The big word is his first name, one letter per span so each can swing.
  const letters = [...fullName.split(' ')[0]];
  const orbit = useRef<Orbit | null>(null);
  const caption = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const [front, setFront] = useState(0);
  const item = items[front];

  useEffect(() => {
    const o = new Orbit(root.current!, items.length, { reduced: prefersReducedMotion() });
    o.onFront = setFront;
    o.onOpen = (i) => {
      leaveHome(scrollY);
      router.push(items[i].href);
    };
    orbit.current = o;
    return () => {
      o.destroy();
      orbit.current = null;
    };
  }, [items, router]);

  // A new project in front: tell the page's background, and lift the caption in.
  const first = useRef(true);
  useEffect(() => {
    updateHome({ heroTint: items[front].tint });
    if (first.current) {
      first.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    caption.current?.querySelectorAll('.cap-name,.cap-kind').forEach((el) =>
      el.animate([{ opacity: 0, transform: 'translateY(60%)' }, { opacity: 1, transform: 'none' }], {
        duration: 450,
        easing: 'cubic-bezier(.2,.9,.25,1)',
      }),
    );
  }, [front, items]);

  return (
    <section className="hero" id="top" ref={root}>
      <div
        className="scene"
        id="scene"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={labels.ring}
        style={{ '--tint': item.tint } as CSSProperties}
      >
        <div className="glow" aria-hidden="true" style={{ color: item.tint }} />
        <div className="floor" aria-hidden="true">
          <i />
        </div>
        <div className="world">
          <div className="far" aria-hidden="true">
            {FAR.map((k) => (
              <div className="f-card" key={k}>
                <Picture file={items[k].wide} width={960} height={1200} />
                <i className="o-shade" />
              </div>
            ))}
          </div>
          <div className="name-wrap">
            {Array.from({ length: ECHOES }, (_, q) => (
              <div className="echo" aria-hidden="true" key={q}>
                {letters.map((ch, k) => (
                  <span key={k}>{ch}</span>
                ))}
              </div>
            ))}
            <h1 className="name" id="name">
              {/* The space keeps the name a separate word for search engines, which ignore aria-hidden. */}
              <span className="sr">{fullName} </span>
              <span aria-hidden="true">
                {letters.map((ch, k) => (
                  <span className="l" style={{ '--i': k } as CSSProperties} key={k}>
                    <b>{ch}</b>
                  </span>
                ))}
              </span>
            </h1>
          </div>
          <div className="ring" aria-hidden="true">
            {items.map((it, i) => (
              <div className="o-card" data-i={i} key={it.href}>
                <div className="o-scr">
                  <Picture file={it.card} wide={it.wide} eager />
                  <i className="o-shade" />
                  <i className="o-sheen" />
                </div>
                <i className="o-base" />
              </div>
            ))}
          </div>
        </div>
        <button type="button" className="arrow arrow-prev" id="orbitPrev" aria-label={labels.prev} onClick={() => orbit.current?.step(-1)}>
          <ArrowLeft size={20} />
        </button>
        <button type="button" className="arrow arrow-next" id="orbitNext" aria-label={labels.next} onClick={() => orbit.current?.step(1)}>
          <ArrowRight size={20} />
        </button>
        <p className="hint" id="hint">
          {labels.hint}
        </p>
      </div>

      <div className="hero-foot">
        <div className="cap" ref={caption}>
          <span className="cap-n" id="capN">
            {pad2(front + 1)}/{pad2(items.length)}
          </span>
          <div className="cap-main">
            <strong className="cap-name" id="capName">
              {item.name}
            </strong>
            <span className="cap-kind" id="capKind">
              {item.kind}
            </span>
          </div>
          <span className="st" id="capSt" data-st={item.status}>
            {item.statusLabel}
          </span>
        </div>
        <p className="lede">{labels.lede}</p>
        <div className="cta">
          <Link className="btn" id="openTop" href={item.href} prefetch={false}>
            <span>{labels.open}</span>
            <ArrowUpRight size={18} />
          </Link>
          <a className="btn ghost" href="#work">
            <span>{labels.all}</span>
            <ArrowDown size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
