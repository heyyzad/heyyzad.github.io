'use client';

import { useViewer } from './viewer-state';

/** The pages of a public project's capture, when it has more than one. */
export function PageTabs({ pages }: { pages: { key: string; label: string }[] }) {
  const { page, setPage } = useViewer();
  if (pages.length < 2) return null;
  return (
    <div className="v-tabs" role="tablist">
      {pages.map((p) => (
        <button type="button" role="tab" key={p.key} aria-selected={p.key === page} onClick={() => setPage(p.key)}>
          {p.label}
        </button>
      ))}
    </div>
  );
}
