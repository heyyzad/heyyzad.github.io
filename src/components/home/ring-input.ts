// Pointer and key input for the hero ring: mouse parallax, drag to turn, tap a
// device to open it, arrow keys and Enter. Turns input into RingMotion calls;
// Orbit does the drawing.

import type { RingMotion } from './ring-motion';

type Press = { id: number; x: number; y: number; lx: number; lt: number; v: number; on: boolean; card: number };

export type RingInput = {
  scene: HTMLElement;
  m: RingMotion;
  reduced: boolean;
  /** Where the mouse is over the scene, -1 to 1 each way; Orbit reads it for the parallax. */
  look: { tx: number; ty: number };
  /** Degrees of turn per pixel of drag, for the current screen size. */
  k: () => number;
  front: () => number;
  step: (dir: 1 | -1) => void;
  open: (i: number) => void;
  hideHint: () => void;
};

/** Starts listening; returns a function that stops. */
export function listenRingInput({ scene, m, reduced, look, k, front, step, open, hideHint }: RingInput): () => void {
  const off: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(t: Window | HTMLElement, type: K, fn: (e: WindowEventMap[K]) => void) => {
    t.addEventListener(type, fn as EventListener);
    off.push(() => t.removeEventListener(type, fn as EventListener));
  };
  let press: Press | null = null;

  // Mouse parallax (none with reduced motion).
  on(scene, 'pointermove', (e) => {
    if (e.pointerType !== 'mouse' || reduced) return;
    const r = scene.getBoundingClientRect();
    look.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    look.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  });
  on(scene, 'pointerleave', () => {
    look.tx = 0;
    look.ty = 0;
  });

  // Drag to turn; a tap without a drag opens the device tapped.
  on(scene, 'pointerdown', (e) => {
    const target = e.target as Element;
    if (e.button > 0 || target.closest('.arrow')) return;
    const card = target.closest<HTMLElement>('.o-card');
    press = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, lt: performance.now(), v: 0, on: false, card: card ? Number(card.dataset.i) : -1 };
    m.grab();
  });
  on(window, 'pointermove', (e) => {
    const d = press;
    if (!d || e.pointerId !== d.id) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.on) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        d.on = true;
        scene.classList.add('is-drag');
        hideHint();
        try {
          scene.setPointerCapture(d.id);
        } catch {
          // The pointer may already be gone; the drag still works without capture.
        }
      } else if (Math.abs(dy) > 14) {
        // A scroll, not a drag.
        press = null;
        m.cancel();
        return;
      } else return;
    }
    m.dragTo(dx * k());
    const t = performance.now();
    if (t > d.lt) {
      d.v += (((e.clientX - d.lx) * k()) / ((t - d.lt) / 1000) - d.v) * 0.5;
      d.lx = e.clientX;
      d.lt = t;
    }
  });
  const end = (e: PointerEvent) => {
    const d = press;
    if (!d || e.pointerId !== d.id) return;
    press = null;
    scene.classList.remove('is-drag');
    if (!d.on) {
      m.cancel();
      const still = Math.abs(e.clientX - d.x) < 8 && Math.abs(e.clientY - d.y) < 8;
      if (e.type === 'pointerup' && d.card > -1 && still) {
        hideHint();
        open(d.card);
      }
      return;
    }
    m.release(performance.now() - d.lt > 90 ? 0 : d.v);
  };
  on(window, 'pointerup', end);
  on(window, 'pointercancel', end);

  on(scene, 'keydown', (e) => {
    if (e.target !== scene) return;
    if (e.key === 'ArrowRight') step(1);
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'Enter' || e.key === ' ') open(front());
    else return;
    e.preventDefault();
  });

  return () => off.forEach((f) => f());
}
