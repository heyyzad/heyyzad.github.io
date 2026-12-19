// The hero ring on the page: sizes it to the screen, turns pointer and key
// input into RingMotion calls, and writes transforms once a frame. React
// renders the markup once; this class only moves it. Ported from the approved
// mockup (orbitLayout, orbitTick and the drag handlers), numbers unchanged.

import { clamp } from '@/lib/format';
import { WIDE } from '@/lib/media';
import { onFrame } from './frame';
import { watchHold } from './ring-hold';
import { RingMotion } from './ring-motion';

const RAD = Math.PI / 180;
/** Opacity of the three outlined copies standing behind the name. */
const ECHO_A = [0.6, 0.34, 0.16];
/** Two faded desktop screens on the floor (phones only): x and y as parts of the scene, z, then the two tilts. */
const FAR = [
  [-0.44, 0.33, -560, 18, 4],
  [0.4, 0.41, -340, -20, -4],
] as const;

type Card = { el: HTMLElement; shade: HTMLElement; sheen: HTMLElement };
type Press = { id: number; x: number; y: number; lx: number; lt: number; v: number; on: boolean; card: number };

export class Orbit {
  /** A different project has come to the front. */
  onFront?: (i: number) => void;
  /** The visitor tapped a device, or pressed Enter: open that project. */
  onOpen?: (i: number) => void;

  private readonly m: RingMotion;
  private readonly scene: HTMLElement;
  private readonly world: HTMLElement;
  private readonly ring: HTMLElement;
  private readonly nameWrap: HTMLElement;
  private readonly name: HTMLElement;
  private readonly hint: HTMLElement | null;
  private readonly echoes: HTMLElement[];
  private readonly cards: Card[];
  private readonly far: HTMLElement[];

  /** Sizes, from layout(). */
  private g = { R: 220, k: 0.3, sw: 390, sh: 560, tilt: 20, gap: 40, rise: 7, ny: -100, fs: 0.1, heroH: 800 };
  /** Pointer parallax and the name's swing and stretch, all smoothed. */
  private look = { px: 0, py: 0, tx: 0, ty: 0, nry: 0, stretch: 1 };
  /** How far the hero has scrolled away, 0 to 1. */
  private hs = 0;
  private hsDone = -1;
  private front = -1;
  private introShown = false;
  private live = false;
  private visible = true;
  private press: Press | null = null;
  private readonly off: (() => void)[] = [];

  constructor(private readonly root: HTMLElement, count: number, private readonly opts: { reduced: boolean }) {
    this.m = new RingMotion(count, opts.reduced);
    const one = (sel: string) => root.querySelector<HTMLElement>(sel)!;
    this.scene = one('.scene');
    this.world = one('.world');
    this.ring = one('.ring');
    this.nameWrap = one('.name-wrap');
    this.name = one('.name');
    this.hint = root.querySelector('.hint');
    this.echoes = [...root.querySelectorAll<HTMLElement>('.echo')];
    this.cards = [...root.querySelectorAll<HTMLElement>('.o-card')].map((el) => ({
      el,
      shade: el.querySelector<HTMLElement>('.o-shade')!,
      sheen: el.querySelector<HTMLElement>('.o-sheen')!,
    }));
    this.far = [...root.querySelectorAll<HTMLElement>('.f-card')];
    this.setFront(0, true);
    this.layout();
    this.listen();
  }

  go(i: number) {
    this.m.go(i);
  }

  step(dir: 1 | -1) {
    this.m.step(dir);
    this.hideHint();
  }

  destroy() {
    this.off.forEach((f) => f());
  }

  /** Reads the layout. Runs on load, resize and when the fonts arrive; never per frame. */
  layout() {
    const { scene, ring, nameWrap, g } = this;
    g.heroH = this.root.offsetHeight || innerHeight;
    const sw = scene.clientWidth;
    const sh = scene.clientHeight;
    if (!sw || !sh) return;
    const big = matchMedia(WIDE).matches;
    g.sw = sw;
    g.sh = sh;
    g.R = clamp(sw * (big ? 0.53 : 0.61), 170, 1100);
    g.k = (1.25 * 180) / (Math.PI * g.R);
    g.tilt = big ? 7 : 20;
    scene.style.perspective = `${Math.round(g.R * 3.9)}px`;
    g.gap = g.R * (big ? 0.2 : 0.22);
    if (big) {
      // Laptops: the front one stands just above the hint, in front of the lower part of the name.
      const lw = clamp(Math.min(sh * 0.42, sw * 0.24), 190, 520);
      g.fs = clamp((sh - 500) / 1000, 0.05, 0.16);
      scene.style.setProperty('--lw', `${lw.toFixed(1)}px`);
      const pk = 3.9 / (3.9 - Math.cos(g.tilt * RAD));
      const y0 = sh * 0.46;
      const half = (lw * 0.688 * pk * (1 + g.fs)) / 2;
      ring.style.top = `${((sh - 52 - half - y0) / pk + y0 - g.R * Math.sin(g.tilt * RAD)).toFixed(1)}px`;
    } else {
      g.fs = 0.1;
      scene.style.setProperty('--cw', `${clamp(sh * 0.19, 56, 170).toFixed(1)}px`);
      ring.style.top = '42%';
    }
    // The name fills the width: measure it at 200px, then scale.
    nameWrap.style.fontSize = '200px';
    const w = nameWrap.offsetWidth;
    if (w) {
      const fs = Math.floor(Math.min((200 * (sw - (big ? 80 : 32))) / w, sh * (big ? 0.86 : 0.5)));
      const top = Math.round(sh * (big ? 0.44 : 0.305) - fs * 0.4);
      nameWrap.style.fontSize = `${fs}px`;
      nameWrap.style.top = `${top}px`;
      g.rise = clamp(fs * 0.065, 8, 17);
      g.ny = top - sh / 2;
    }
  }

  /** One frame. Writes only transforms, opacity and classes. */
  tick(now: number, dt: number) {
    const { m, g, look, opts } = this;
    const reduced = opts.reduced;
    m.tick(now, dt);
    if (!this.live) {
      // From this frame on the devices carry their own place and opacity (see site/hero.css).
      this.live = true;
      this.root.classList.add('is-live');
    }
    const e = m.ease;
    const hs = this.hs;

    const sway = reduced ? 0 : Math.sin(now / 2300) * 0.35;
    look.px += (look.tx + sway - look.px) * 0.06;
    look.py += (look.ty - look.py) * 0.06;
    this.world.style.transform = `translateY(${(hs * 46).toFixed(1)}px) rotateX(${(-look.py * 3.5).toFixed(2)}deg) rotateY(${(look.px * 5).toFixed(2)}deg)`;
    if (hs !== this.hsDone) {
      this.hsDone = hs;
      this.name.style.opacity = clamp(1 - hs * 1.5, 0, 1).toFixed(3);
    }

    // The name swings with the ring; its copies step back and up, and stretch out when it moves fast.
    const swing = reduced ? 0 : clamp(m.speed * (m.gliding ? 0.025 : 0.07), -11, 11) + Math.sin(now / 2600) * 2.2 * e;
    look.nry += (swing - look.nry) * (1 - Math.exp(-dt * 6));
    look.stretch +=
      (1 + clamp(Math.abs(m.speed) / (m.gliding ? 700 : 260), 0, 1.2) + hs * 1.6 - look.stretch) * (1 - Math.exp(-dt * 5));
    this.nameWrap.style.transform = `translateX(-50%) translateY(${(hs * -36).toFixed(1)}px) scale(${(1 + hs * 0.06).toFixed(3)}) rotateY(${look.nry.toFixed(2)}deg)`;
    const P = g.R * 3.9;
    const st = (reduced ? 1 : look.stretch) * e;
    const fade = clamp(1 - hs * 1.5, 0, 1) * e;
    this.echoes.forEach((el, q) => {
      const dz = g.gap * st * (q + 1);
      const sc = P / (P + dz);
      const dy = g.ny * (1 / sc - 1) - (g.rise * st * (q + 1)) / sc;
      el.style.transform = `translate3d(0,${dy.toFixed(1)}px,${(-dz).toFixed(1)}px)`;
      el.style.opacity = (ECHO_A[q] * fade).toFixed(3);
    });

    const R = g.R * (1 + (1 - e) * 1.5 + hs * 0.55);
    const sheen = clamp(Math.abs(m.speed) / 140, 0, 1).toFixed(2);
    this.ring.style.transform = `translateY(${((1 - e) * 70).toFixed(1)}px) rotateX(${-g.tilt}deg)`;
    this.cards.forEach((c, i) => {
      const a = m.angle(i);
      const abs = Math.abs(a);
      const bob = reduced ? 0 : Math.sin((now / 1000) * 0.8 + i * 1.9) * 5;
      const grow = 1 + g.fs * Math.max(0, Math.cos(a * RAD)) ** 6;
      c.el.style.transform = `rotateY(${a.toFixed(2)}deg) translateZ(${R.toFixed(1)}px) translateY(${bob.toFixed(1)}px) rotateY(${(-a * 0.6).toFixed(2)}deg) scale(${grow.toFixed(3)})`;
      c.shade.style.opacity = ((0.66 * (1 - Math.cos(a * RAD))) / 2).toFixed(3);
      c.sheen.style.transform = `translateX(${(a * 2.4).toFixed(1)}%)`;
      c.sheen.style.opacity = abs < 70 ? sheen : '0';
      // Devices that have gone round the back fade out, so nothing peeks through the letters.
      const shown = clamp((112 - abs) / 22, 0, 1);
      const arrive = m.introDone ? 1 : clamp(m.intro * 2.6 - i * 0.14, 0, 1);
      c.el.style.opacity = (arrive * shown).toFixed(2);
      c.el.style.pointerEvents = shown < 0.2 ? 'none' : '';
    });

    this.far.forEach((el, i) => {
      const [fx, fy, fz, ry, rz] = FAR[i];
      const by = reduced ? 0 : Math.sin((now / 1000) * 0.5 + i * 2.1) * 9;
      el.style.transform = `translate3d(${(fx * g.sw * (1 + hs * 0.3)).toFixed(1)}px,${(fy * g.sh + by - hs * 50).toFixed(1)}px,${(fz - (1 - e) * 900).toFixed(0)}px) rotateY(${ry}deg) rotateZ(${rz}deg)`;
      el.style.opacity = this.introShown ? '' : e.toFixed(2);
    });

    if (m.introDone) {
      if (!this.introShown) {
        this.introShown = true;
        this.far.forEach((el) => (el.style.opacity = ''));
      }
      const best = m.front();
      if (best !== this.front) this.setFront(best);
    }
  }

  private setFront(i: number, quiet = false) {
    this.front = i;
    this.cards.forEach((c, k) => c.el.classList.toggle('is-front', k === i));
    if (!quiet) this.onFront?.(i);
  }

  private hideHint() {
    this.hint?.classList.add('is-off');
  }

  private listen() {
    const { scene, m } = this;
    const on = <K extends keyof WindowEventMap>(t: Window | HTMLElement, type: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(type, fn as EventListener, o);
      this.off.push(() => t.removeEventListener(type, fn as EventListener, o));
    };
    const relayout = () => this.layout();

    on(window, 'resize', relayout);
    on(window, 'load', relayout);
    document.fonts?.ready.then(relayout);
    on(window, 'scroll', () => (this.hs = clamp(scrollY / (this.g.heroH * 0.9), 0, 1)), { passive: true });

    this.off.push(watchHold(this.root, (held) => m.hold(held)));

    // Mouse parallax (none with reduced motion).
    on(scene, 'pointermove', (e) => {
      if (e.pointerType !== 'mouse' || this.opts.reduced) return;
      const r = scene.getBoundingClientRect();
      this.look.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      this.look.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    });
    on(scene, 'pointerleave', () => {
      this.look.tx = 0;
      this.look.ty = 0;
    });

    // Drag to turn; a tap without a drag opens the device tapped.
    on(scene, 'pointerdown', (e) => {
      const target = e.target as Element;
      if (e.button > 0 || target.closest('.arrow')) return;
      const card = target.closest<HTMLElement>('.o-card');
      this.press = { id: e.pointerId, x: e.clientX, y: e.clientY, lx: e.clientX, lt: performance.now(), v: 0, on: false, card: card ? Number(card.dataset.i) : -1 };
      m.grab();
    });
    on(window, 'pointermove', (e) => {
      const d = this.press;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.on) {
        if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
          d.on = true;
          scene.classList.add('is-drag');
          this.hideHint();
          try {
            scene.setPointerCapture(d.id);
          } catch {
            // The pointer may already be gone; the drag still works without capture.
          }
        } else if (Math.abs(dy) > 14) {
          // A scroll, not a drag.
          this.press = null;
          m.cancel();
          return;
        } else return;
      }
      m.dragTo(dx * this.g.k);
      const t = performance.now();
      if (t > d.lt) {
        d.v += (((e.clientX - d.lx) * this.g.k) / ((t - d.lt) / 1000) - d.v) * 0.5;
        d.lx = e.clientX;
        d.lt = t;
      }
    });
    const end = (e: PointerEvent) => {
      const d = this.press;
      if (!d || e.pointerId !== d.id) return;
      this.press = null;
      scene.classList.remove('is-drag');
      if (!d.on) {
        m.cancel();
        const still = Math.abs(e.clientX - d.x) < 8 && Math.abs(e.clientY - d.y) < 8;
        if (e.type === 'pointerup' && d.card > -1 && still) {
          this.hideHint();
          this.onOpen?.(d.card);
        }
        return;
      }
      m.release(performance.now() - d.lt > 90 ? 0 : d.v);
    };
    on(window, 'pointerup', end);
    on(window, 'pointercancel', end);

    on(scene, 'keydown', (e) => {
      if (e.target !== scene) return;
      if (e.key === 'ArrowRight') this.step(1);
      else if (e.key === 'ArrowLeft') this.step(-1);
      else if (e.key === 'Enter' || e.key === ' ') this.onOpen?.(this.front);
      else return;
      e.preventDefault();
    });

    // Runs only while the hero is near the screen and the menu is closed.
    const seen = new IntersectionObserver(([en]) => (this.visible = en.isIntersecting), { rootMargin: '120px' });
    seen.observe(this.root);
    this.off.push(
      () => seen.disconnect(),
      onFrame((now, dt) => {
        if (this.visible && !document.body.classList.contains('is-locked')) this.tick(now, dt);
      }),
    );
  }
}
