// Everything on the home page that follows the scroll position: the bar's
// "where am I" label, the section links, the progress line, the background
// glow, the floating WhatsApp button, the contact headline fill and the
// How I work line. Layout is measured on load and resize only; the scroll
// handler reads window.scrollY and writes transforms, classes and text.

import { SECTION_TINT, SECTIONS, type SectionId } from '@/components/shell/sections';
import { clamp, pad2 } from '@/lib/format';
import { homeState, onHomeChange } from './home-state';

export type BarText = {
  labels: Record<SectionId, string>;
  who: string;
  whoShort: string;
  menu: string;
  work: string;
  workCount: number;
};

type Geometry = {
  /** Window width, read here so scroll frames never ask (on Android that forces a layout). */
  w: number;
  barH: number;
  heroH: number;
  maxScroll: number;
  sections: { id: SectionId; top: number }[];
  wa: { top: number; bottom: number } | null;
  shoutTop: number | null;
  steps: { top: number; height: number; offsets: number[] } | null;
};

const abs = (el: Element) => el.getBoundingClientRect().top + window.scrollY;

export class HomeScroll {
  private geo!: Geometry;
  private section: SectionId = 'top';
  private tint = '';
  private frame = 0;
  private readonly off: (() => void)[] = [];
  private readonly $ = <T extends Element>(sel: string) => document.querySelector<T>(sel);

  constructor(private readonly text: BarText, private readonly reduced: boolean) {
    this.measure();
    const onScroll = () => {
      if (!this.frame) this.frame = requestAnimationFrame(() => this.update());
    };
    const onResize = () => {
      this.measure();
      this.paintLabel();
      this.update();
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    const watch = new ResizeObserver(onResize);
    watch.observe(document.body);
    this.off.push(
      () => removeEventListener('scroll', onScroll),
      () => removeEventListener('resize', onResize),
      () => watch.disconnect(),
      onHomeChange(() => {
        this.paintLabel();
        this.paintTint();
      }),
    );
    this.update();
    // The ring may have set its colour before this listened: light the glow now.
    this.paintTint();
  }

  /** Reads the layout. Never called from the scroll handler. */
  measure() {
    const wa = this.$('#waLink');
    const shout = this.$('#shoutO');
    const steps = this.$<HTMLElement>('#stepsWrap');
    this.geo = {
      w: innerWidth,
      barH: this.$<HTMLElement>('.bar')?.offsetHeight ?? 48,
      heroH: this.$<HTMLElement>('#top')?.offsetHeight ?? innerHeight,
      maxScroll: document.documentElement.scrollHeight - innerHeight,
      sections: SECTIONS.map((s) => ({ id: s.id, el: document.getElementById(s.id) }))
        .filter((s) => s.el)
        .map((s) => ({ id: s.id, top: abs(s.el!) })),
      wa: wa ? { top: abs(wa), bottom: abs(wa) + wa.getBoundingClientRect().height } : null,
      shoutTop: shout ? abs(shout) : null,
      steps: steps
        ? {
            top: abs(steps),
            height: steps.offsetHeight,
            offsets: [...steps.querySelectorAll<HTMLElement>('.step')].map((s) => s.offsetTop),
          }
        : null,
    };
  }

  /** Runs once per frame while scrolling. Reads only scrollY and innerHeight (width comes from measure). */
  update() {
    this.frame = 0;
    const y = scrollY;
    const vh = innerHeight;
    const g = this.geo;

    let current: SectionId = 'top';
    for (const s of g.sections) if (s.top - y <= g.barH + vh * 0.4) current = s.id;
    if (current !== this.section) {
      this.section = current;
      this.paintLabel();
      this.paintTint();
    }

    const prog = this.$<HTMLElement>('#prog');
    if (prog) prog.style.transform = `scaleX(${(g.maxScroll > 0 ? clamp(y / g.maxScroll, 0, 1) : 0).toFixed(4)})`;

    const bg = this.$<HTMLElement>('#bg');
    if (bg) bg.style.opacity = clamp((clamp(y / (g.heroH * 0.9), 0, 1) - 0.25) / 0.5, 0, 1).toFixed(3);

    const fab = this.$('#fab');
    if (fab) {
      const bigInView = !!g.wa && g.wa.top - y < vh && g.wa.bottom - y > 0;
      fab.classList.toggle('is-on', y > 80 && !bigInView);
    }

    const shout = this.$<HTMLElement>('#shoutO');
    if (shout && g.shoutTop !== null) {
      const p = this.reduced ? 1 : clamp((vh * 0.92 - (g.shoutTop - y)) / (vh * 0.5), 0, 1);
      shout.style.setProperty('--fillp', `${(p * 100).toFixed(1)}%`);
    }

    const wrap = this.$<HTMLElement>('#stepsWrap');
    if (wrap && g.steps) {
      const big = g.w >= 900;
      const top = g.steps.top - y;
      const p = this.reduced ? 1 : big ? clamp((vh * 0.85 - top) / (vh * 0.5), 0, 1) : clamp((vh * 0.72 - top) / g.steps.height, 0, 1);
      wrap.style.setProperty('--p', p.toFixed(3));
      wrap.querySelectorAll('.step').forEach((s, i) => {
        s.classList.toggle('on', big ? p >= i / 4 + 0.03 : p * g.steps!.height >= g.steps!.offsets[i] + 6);
      });
    }
  }

  private paintLabel() {
    const label = this.$('#barLabel');
    if (!label) return;
    const t = this.text;
    const s = this.section;
    const w = this.geo.w;
    const text =
      s === 'top'
        ? w >= 1200 ? t.who : w >= 1024 ? t.whoShort : t.menu
        : s === 'work'
          ? `${t.work} ${pad2(homeState.reelIndex + 1)}/${pad2(t.workCount)}`
          : t.labels[s];
    if (label.textContent !== text) label.textContent = text;
    document.querySelectorAll('[data-sec]').forEach((a) => {
      if ((a as HTMLElement).dataset.sec === s) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }

  /** Writes the new colour on the hidden glow layers (page background and reel), then cross-fades to them. */
  private paintTint() {
    const s = this.section;
    const color = s === 'top' ? homeState.heroTint : s === 'work' ? homeState.reelTint : SECTION_TINT[s];
    if (color === this.tint) return;
    this.tint = color;
    for (const host of ['#bg', '#reelView']) {
      const layers = document.querySelectorAll<HTMLElement>(`${host} .tl`);
      if (!layers.length) continue;
      const next = layers[0].classList.contains('on') ? '1' : '0';
      layers.forEach((l) => {
        if (l.dataset.l === next) l.style.setProperty('--tint', color);
        l.classList.toggle('on', l.dataset.l === next);
      });
    }
  }

  destroy() {
    cancelAnimationFrame(this.frame);
    this.off.forEach((f) => f());
  }
}
