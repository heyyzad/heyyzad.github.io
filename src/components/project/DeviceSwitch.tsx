'use client';

import { type Device, useViewer } from './viewer-state';

/** Desktop or phone capture (shown from 900px; phones always see the phone capture). */
export function DeviceSwitch({ label, names }: { label: string; names: Record<Device, string> }) {
  const { dev, setDev } = useViewer();
  return (
    <div className="v-dev" role="group" aria-label={label}>
      {(['d', 'm'] as const).map((d) => (
        <button type="button" key={d} data-dev={d} aria-pressed={dev === d} onClick={() => setDev(d)}>
          {names[d]}
        </button>
      ))}
    </div>
  );
}
