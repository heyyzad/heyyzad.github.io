// The two crossing ribbons: skills one way, tools the other, a little faster
// while the page scrolls. The scroll listener reads only scrollY.

import { clamp } from '@/lib/format';
import { onFrame } from './frame';

type Track = { el: HTMLElement; dir: 1 | -1; x: number; w: number };

export function startRibbons(els: { el: HTMLElement; dir: 1 | -1 }[], area: HTMLElement): () => void {
  const tracks: Track[] = els.map((t) => ({ ...t, x: 0, w: 0 }));
  const measure = () => tracks.forEach((t) => (t.w = t.el.scrollWidth / 2));
  let push = 0;
  let lastY = scrollY;
  let visible = true;

  const onScroll = () => {
    push = clamp(push + (scrollY - lastY) * 7, -1500, 1500);
    lastY = scrollY;
  };
  const seen = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '120px' });
  seen.observe(area);
  measure();
  addEventListener('resize', measure);
  addEventListener('scroll', onScroll, { passive: true });
  document.fonts?.ready.then(measure);

  const stop = onFrame((_, dt) => {
    push *= Math.exp(-dt * 3.5);
    if (!visible) return;
    for (const t of tracks) {
      if (!t.w) continue;
      t.x += t.dir * (42 + Math.abs(push)) * dt;
      t.x = ((t.x % t.w) - t.w) % t.w;
      t.el.style.transform = `translate3d(${t.x.toFixed(1)}px,0,0)`;
    }
  });

  return () => {
    stop();
    seen.disconnect();
    removeEventListener('resize', measure);
    removeEventListener('scroll', onScroll);
  };
}
