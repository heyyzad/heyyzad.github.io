// One requestAnimationFrame loop shared by everything that moves on the home
// page. It stops while the tab is hidden and when nothing is subscribed.

type Tick = (now: number, dt: number) => void;

const ticks = new Set<Tick>();
let raf = 0;
let last = 0;

function loop(now: number) {
  const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
  last = now;
  ticks.forEach((t) => t(now, dt));
  raf = ticks.size && !document.hidden ? requestAnimationFrame(loop) : 0;
}

function start() {
  if (!raf && ticks.size && !document.hidden) {
    last = performance.now();
    raf = requestAnimationFrame(loop);
  }
}

if (typeof document !== 'undefined') document.addEventListener('visibilitychange', start);

/** Calls fn once per frame with the time and seconds since the last frame. Returns the unsubscribe. */
export function onFrame(fn: Tick): () => void {
  ticks.add(fn);
  start();
  return () => {
    ticks.delete(fn);
  };
}
