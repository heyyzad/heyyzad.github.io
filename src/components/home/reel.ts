// The Work reel: scrolling through the section turns from one project to the
// next. The section is tall and its stage sticks; the scroll position picks
// the project, and the device sets swing round to it. Ported from the
// approved mockup with its Stage A fixes: pictures pan only at rest (Web
// Animations), sets are flat layers, pictures are fetched and decoded before
// they are needed, and the page is never scrolled for the visitor except by a
// number tap. Layout is read on load and resize only; scroll reads scrollY.

import { clamp } from '@/lib/format';
import { onFrame } from './frame';

/** A panning picture: its running animation, and where it stopped last time. */
type Pan = { img: HTMLImageElement; at: number; run: Animation | null };

export class Reel {
  /** A different project is now the one in view. */
  onChange?: (i: number) => void;

  private readonly stage: HTMLElement;
  private readonly view: HTMLElement;
  private readonly sets: HTMLElement[];
  private readonly pans: Pan[][];
  /** Project position from the scroll (0 to count-1), and the smoothed one drawn. */
  private f = 0;
  private fs = -1;
  private act = -1;
  private still = -1;
  private top = 0;
  private total = 1;
  private lastScroll = -1e4;
  private visible = true;
  private readonly off: (() => void)[] = [];

  constructor(private readonly section: HTMLElement, private readonly count: number, private readonly opts: { reduced: boolean }) {
    this.stage = section.querySelector<HTMLElement>('.reel-stage')!;
    this.view = section.querySelector<HTMLElement>('.reel-view')!;
    this.sets = [...section.querySelectorAll<HTMLElement>('.set')];
    this.pans = this.sets.map((s) => [...s.querySelectorAll<HTMLImageElement>('img.pan')].map((img) => ({ img, at: 0, run: null })));
    section.classList.add('is-live');
    this.measure();
    this.listen();
  }

  /** Reads the layout: where the reel starts, how far it scrolls, how far each picture can pan. */
  measure() {
    const bar = document.querySelector<HTMLElement>('.bar')?.offsetHeight ?? 0;
    this.top = this.section.getBoundingClientRect().top + scrollY - bar;
    this.total = Math.max(1, this.section.offsetHeight - this.stage.offsetHeight);
    this.measurePans();
    this.locate();
  }

  /** Scrolls to project i (the number row). */
  go(i: number) {
    scrollTo({ top: this.top + (i / (this.count - 1)) * this.total, behavior: this.opts.reduced ? 'auto' : 'smooth' });
  }

  destroy() {
    this.off.forEach((f) => f());
    this.pans.flat().forEach((q) => q.run?.cancel());
  }

  private measurePans() {
    this.pans.flat().forEach(({ img }) => {
      const box = img.closest<HTMLElement>('.scr, .phone');
      if (box && img.offsetHeight) img.style.setProperty('--pan', `${Math.min(0, box.clientHeight - img.offsetHeight)}px`);
    });
  }

  private onScroll() {
    this.lastScroll = performance.now();
    this.locate();
  }

  /** Which project the scroll position points at. */
  private locate() {
    this.f = clamp((scrollY - this.top) / this.total, 0, 1) * (this.count - 1);
    const a = Math.round(this.f);
    if (a !== this.act) {
      this.act = a;
      this.onChange?.(a);
    }
  }

  /** Each project holds still for a while, then turns; when the scroll stops, the nearest one squares up. */
  private aim(now: number): number {
    const i = Math.floor(this.f);
    const t = clamp((this.f - i - 0.2) / 0.6, 0, 1);
    return this.opts.reduced || now - this.lastScroll > 140 ? Math.round(this.f) : i + t * t * (3 - 2 * t);
  }

  private tick(now: number, dt: number) {
    const aim = this.aim(now);
    let next = this.opts.reduced ? aim : this.fs + (aim - this.fs) * (1 - Math.exp(-dt * 13));
    if (Math.abs(aim - next) < 0.002) next = aim;
    if (next === this.fs) return;
    this.fs = next;
    const still = next === Math.round(next) ? next : -1;
    if (still !== this.still) {
      if (this.still > -1) this.pan(this.still, false);
      if (still > -1) this.pan(still, true);
      this.still = still;
    }
    this.sets.forEach((s, i) => {
      const d = i - next;
      const ad = Math.abs(d);
      if (ad >= 0.94) {
        if (s.style.visibility !== 'hidden') {
          s.style.visibility = 'hidden';
          s.classList.remove('is-on');
        }
        return;
      }
      s.style.visibility = 'visible';
      s.style.opacity = clamp(1.08 - ad * 1.15, 0, 1).toFixed(3);
      s.style.transform = `translateX(${(d * 64).toFixed(2)}%) translateZ(${(-ad * 280).toFixed(0)}px) rotateY(${(-d * 52).toFixed(2)}deg)`;
      s.classList.toggle('is-on', ad < 0.002);
    });
  }

  /** The picture slides slowly inside its frame while its project is at rest, and holds its place when it turns away. */
  private pan(i: number, run: boolean) {
    if (this.opts.reduced) return;
    for (const q of this.pans[i] ?? []) {
      if (run) {
        const far = parseFloat(q.img.style.getPropertyValue('--pan')) || 0;
        if (q.run || !far) continue;
        q.run = q.img.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${far}px)` }], {
          duration: 15000,
          easing: 'ease-in-out',
          direction: 'alternate',
          iterations: Infinity,
          delay: q.at ? 0 : 900,
        });
        if (q.at) q.run.currentTime = q.at;
      } else if (q.run) {
        q.at = Number(q.run.currentTime) || 0;
        q.img.style.transform = getComputedStyle(q.img).transform;
        q.run.cancel();
        q.run = null;
      }
    }
  }

  /** Fetches and unpacks every picture before it is needed, so none of that happens mid-scroll. */
  private ready() {
    this.pans.flat().forEach(({ img }) => {
      img.loading = 'eager';
      img.decode?.().catch(() => {});
    });
  }

  private listen() {
    const add = <K extends keyof WindowEventMap>(type: K, fn: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      addEventListener(type, fn, o);
      this.off.push(() => removeEventListener(type, fn, o));
    };
    add('scroll', () => this.onScroll(), { passive: true });
    add('resize', () => this.measure());
    add('load', () => this.measure());
    document.fonts?.ready.then(() => this.measure());

    // A picture that arrives later changes how far it can pan.
    const loaded = () => this.measurePans();
    this.view.addEventListener('load', loaded, true);
    this.off.push(() => this.view.removeEventListener('load', loaded, true));

    // The page above can change height (fonts, pictures): measure again when it does.
    const resized = new ResizeObserver(() => this.measure());
    resized.observe(document.body);

    const soon = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        soon.disconnect();
        this.ready();
      },
      { rootMargin: '1400px' },
    );
    soon.observe(this.section);
    const seen = new IntersectionObserver(([e]) => (this.visible = e.isIntersecting), { rootMargin: '120px' });
    seen.observe(this.section);

    this.off.push(
      () => resized.disconnect(),
      () => soon.disconnect(),
      () => seen.disconnect(),
      onFrame((now, dt) => {
        if (this.visible && !document.body.classList.contains('is-locked')) this.tick(now, dt);
      }),
    );
  }
}

/** Shrinks a project name that would run past the reel's edge. Reads layout: call on change, never per frame. */
export function fitName(h: HTMLElement) {
  const s = h.firstElementChild as HTMLElement | null;
  if (!s) return;
  s.style.fontSize = '';
  const over = s.scrollWidth / h.clientWidth;
  if (over > 1) s.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(h).fontSize) / over)}px`;
}
