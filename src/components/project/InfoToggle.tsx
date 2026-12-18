'use client';

import { useViewer } from './viewer-state';

/** Phones: opens and closes the facts sheet. */
export function InfoToggle({ label }: { label: string }) {
  const { info, setInfo } = useViewer();
  return (
    <button type="button" className="v-info" aria-expanded={info} aria-controls="vMore" onClick={() => setInfo(!info)}>
      {label}
    </button>
  );
}
