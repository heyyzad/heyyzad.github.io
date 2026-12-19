'use client';

import { useViewer } from './viewer-state';

/** The pages of a public project's capture, when it has more than one. Toggle buttons, not tabs: arrow keys here go to the next project. */
export function PageTabs({ pages }: { pages: { key: string; label: string }[] }) {
  const { page, setPage } = useViewer();
  if (pages.length < 2) return null;
  return (
    <div className="v-tabs">
      {pages.map((p) => (
        <button type="button" key={p.key} aria-pressed={p.key === page} onClick={() => setPage(p.key)}>
          {p.label}
        </button>
      ))}
    </div>
  );
}
