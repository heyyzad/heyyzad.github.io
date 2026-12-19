'use client';

import { useEffect, useRef } from 'react';
import { preload } from 'react-dom';
import { Picture } from '@/components/Picture';
import type { Strip } from '@/content/types';
import { NARROW, WIDE } from '@/lib/media';
import { imageSrc } from '@/lib/paths';
import { type Device, useViewer } from './viewer-state';

export type CapturePage = { key: string; label: string; d: Strip; m: Strip };
type Labels = { alt: string; endCut: string; endFull: string; openLive: string };

const WIDTH: Record<Device, number> = { d: 1440, m: 390 };

/**
 * The page capture of a public project, in tall slices. Both device versions
 * are in the page; CSS shows the phone one on phones and the chosen one from
 * 900px, and lazy loading fetches only what is shown.
 */
export function Captures({ pages, name, link, labels }: { pages: CapturePage[]; name: string; link?: string; labels: Labels }) {
  const { dev, page, info, setInfo } = useViewer();
  const scroller = useRef<HTMLDivElement>(null);
  const p = pages.find((x) => x.key === page) ?? pages[0];

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 });
  }, [page, dev]);

  // On a phone the facts fold away as soon as the visitor starts reading the capture.
  const onScroll = () => {
    if (info && scroller.current!.scrollTop > 30 && !matchMedia(WIDE).matches) setInfo(false);
  };

  // The first slice each screen shows is its largest paint: named in the page head, high priority, and only on
  // the screen width that shows it (the pictures themselves stay lazy, so the hidden device is never fetched).
  const first = pages[0];
  preload(imageSrc(first.d.files[0].f), { as: 'image', fetchPriority: 'high', media: WIDE });
  preload(imageSrc(first.m.files[0].f), { as: 'image', fetchPriority: 'high', media: NARROW });

  return (
    <div className="v-scroll" id="vScroll" tabIndex={0} ref={scroller} onScroll={onScroll}>
      {(['d', 'm'] as const).map((d) => (
        <div className="v-cap" data-for={d} key={d}>
          <div className="v-page">
            {p[d].files.map((s, k) => (
              <Picture
                key={s.f}
                file={s.f}
                width={WIDTH[d]}
                height={s.h}
                alt={k ? '' : `${labels.alt}${name}, ${p.label}`}
              />
            ))}
          </div>
          <p className="v-end">
            {p[d].cut ? labels.endCut : labels.endFull}
            {link && (
              <>
                {' '}
                <a href={link} target="_blank" rel="noopener">
                  {labels.openLive}
                </a>
              </>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}
