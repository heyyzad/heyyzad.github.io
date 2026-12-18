'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/media';

type Labels = { a: string; b: string; chips: string[]; stop: string; start: string; capUp: string; capDown: string; note: string };

/** The three machines that move when server A stops. */
const MOVING = [0, 1, 2];

/** The two-server demo: stop server A and its virtual machines restart on server B. */
export function VmDemo({ labels }: { labels: Labels }) {
  const [down, setDown] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const before = useRef<Map<number, DOMRect> | null>(null);
  const chip = (k: number) => root.current!.querySelector<HTMLElement>(`.vm-chip[data-k="${k}"]`)!;

  // The moved machines glide from where they were to their new host.
  useLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    if (!from || prefersReducedMotion()) return;
    MOVING.forEach((k, n) => {
      const c = chip(k);
      const to = c.getBoundingClientRect();
      const f = from.get(k)!;
      c.classList.add('is-moving');
      const run = c.animate([{ transform: `translate(${f.left - to.left}px,${f.top - to.top}px)` }, { transform: 'none' }], {
        duration: 640,
        delay: n * 110,
        easing: 'cubic-bezier(.3,.8,.2,1)',
        fill: 'backwards',
      });
      run.onfinish = () => c.classList.remove('is-moving');
    });
  }, [down]);

  const toggle = () => {
    before.current = new Map(MOVING.map((k) => [k, chip(k).getBoundingClientRect()]));
    setDown((d) => !d);
  };

  const onA = down ? [] : MOVING;
  const onB = down ? [3, 4, 5, ...MOVING] : [3, 4, 5];
  const chips = (ks: number[]) =>
    ks.map((k) => (
      <i className="vm-chip" data-k={k} key={k}>
        {labels.chips[k]}
      </i>
    ));

  return (
    <div className="vm-wrap" ref={root}>
      <div className="vm">
        <div className={down ? 'vm-host is-down' : 'vm-host'} id="vmA">
          <div className="vm-h">{labels.a}</div>
          <div className="vm-slots">{chips(onA)}</div>
        </div>
        <div className="vm-host" id="vmB">
          <div className="vm-h">{labels.b}</div>
          <div className="vm-slots">{chips(onB)}</div>
        </div>
      </div>
      <p className="vm-cap" id="vmCap" aria-live="polite">
        {down ? labels.capDown : labels.capUp}
      </p>
      <button type="button" className="btn ghost vm-btn" id="vmBtn" onClick={toggle}>
        {down ? labels.start : labels.stop}
      </button>
      <p className="vm-note">{labels.note}</p>
    </div>
  );
}
