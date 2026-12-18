'use client';

import Link from 'next/link';
import { useState } from 'react';
import { pad2 } from '@/lib/format';
import { WIDE, useMedia } from '@/lib/media';

export type LaneView = {
  id: string;
  name: string;
  line: string;
  tools: string;
  items: { href: string; n: number; name: string; kind: string; internal: boolean }[];
};

type Props = { lanes: LaneView[]; labels: { project: string; projects: string; internal: string } };

/**
 * The four kinds of work. On a phone each one opens and closes; from 900px wide
 * every list is shown beside its lane (CSS shows them before this script runs).
 */
export function Lanes({ lanes, labels }: Props) {
  const wide = useMedia(WIDE);
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <ol className="lanes" id="lanes">
      {lanes.map((lane, i) => {
        const on = wide || !!open[lane.id];
        const head = (
          <>
            <span className="lane-n">{pad2(i + 1)}</span>
            <span className="lane-main">
              <span className="lane-name">{lane.name}</span>
              <span className="lane-line">{lane.line}</span>
            </span>
            <span className="lane-tools">{lane.tools}</span>
          </>
        );
        return (
          <li key={lane.id} className={on ? 'lane is-open' : 'lane'}>
            {wide ? (
              <div className="lane-b">{head}</div>
            ) : (
              <button
                type="button"
                className="lane-b"
                aria-expanded={on}
                aria-controls={`lane-${lane.id}`}
                onClick={() => setOpen((o) => ({ ...o, [lane.id]: !o[lane.id] }))}
              >
                {head}
                <span className="lane-go">
                  <b>{lane.items.length}</b>
                  <span className="sr"> {lane.items.length === 1 ? labels.project : labels.projects}</span>
                  <i className="row-plus" aria-hidden="true" />
                </span>
              </button>
            )}
            <ul className="lane-list" id={`lane-${lane.id}`}>
              {lane.items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} prefetch={false}>
                    <span className="lane-i">{pad2(it.n)}</span>
                    <span className="lane-w">{it.name}</span>
                    <span className="lane-k">{it.kind}</span>
                    {it.internal && <span className="lane-p">{labels.internal}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}
