// What the hero and the work reel tell the rest of the home page: the colour of
// the project in front and which reel project is showing. No React state: the
// scroll controller listens and writes straight to the page.

export const homeState = { heroTint: '#3D6FD9', reelTint: '#3D6FD9', reelIndex: 0 };

const listeners = new Set<() => void>();

export function updateHome(patch: Partial<typeof homeState>) {
  Object.assign(homeState, patch);
  listeners.forEach((l) => l());
}

export function onHomeChange(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
