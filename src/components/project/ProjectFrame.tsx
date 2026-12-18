'use client';

import { type CSSProperties, type ReactNode, useMemo, useState } from 'react';
import { useHydrated } from '@/lib/media';
import { useProjectKeys } from './keys';
import { type Device, ViewerContext } from './viewer-state';

type Props = {
  internal: boolean;
  tint: string;
  /** First page tab of a public project. */
  firstPage: string;
  links: { prev: string; next: string; home: string };
  children: ReactNode;
};

/**
 * The project page's frame (the mockup's viewer, as a page of its own). Holds
 * the state its client parts share and the keyboard shortcuts. On phones the
 * facts of a public project start open, as in the mockup.
 */
export function ProjectFrame({ internal, tint, firstPage, links, children }: Props) {
  const [dev, setDev] = useState<Device>('d');
  const [page, setPage] = useState(firstPage);
  const [info, setInfo] = useState(!internal);
  const live = useHydrated();
  // False while hydrating a fresh load, true when React renders the page after an in-site link:
  // only then play the entrance, so a fresh load paints its content at once.
  const [enter] = useState(live);
  useProjectKeys(links);

  const state = useMemo(() => ({ dev, setDev, page, setPage, info, setInfo }), [dev, page, info]);
  const cls = ['viewer', internal && 'is-priv', info && 'is-info', live && 'is-live', enter && 'is-enter'].filter(Boolean).join(' ');
  return (
    <ViewerContext.Provider value={state}>
      <div className={cls} data-dev={dev} style={{ '--vt': tint } as CSSProperties}>
        {children}
      </div>
    </ViewerContext.Provider>
  );
}
