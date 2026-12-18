'use client';

import { createContext, useContext } from 'react';

export type Device = 'd' | 'm';

/** What the project page's client parts share: device, page tab and whether the facts sheet is open. */
export type ViewerState = {
  dev: Device;
  setDev: (d: Device) => void;
  page: string;
  setPage: (p: string) => void;
  info: boolean;
  setInfo: (on: boolean) => void;
};

export const ViewerContext = createContext<ViewerState | null>(null);

export function useViewer(): ViewerState {
  const v = useContext(ViewerContext);
  if (!v) throw new Error('useViewer outside ProjectFrame');
  return v;
}
