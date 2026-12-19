// How the hero ring turns: no DOM here, only angles and time, so it can be
// tested on its own. Numbers are the approved mockup's. Angles are degrees.
// step(1) brings the next project to the front, step(-1) the previous one.

const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

/** An angle folded into -180..180. */
export const norm = (a: number): number => ((((a + 180) % 360) + 360) % 360) - 180;

/** Opening turn, in seconds. */
const INTRO = 1.9;
/** Left alone this long (ms), the ring glides on to the next project. */
const IDLE = 4000;
/** That glide, in ms. */
const GLIDE = 1500;

type Glide = { from: number; to: number; t0: number };

export class RingMotion {
  readonly stepAngle: number;
  rot = 0;
  /** Degrees a second, smoothed; drives the sheen and the name's swing. */
  speed = 0;
  /** Where an arrow, key or released drag is taking the ring. */
  target: number | null = null;
  /** 0 to 1 through the opening turn. */
  intro: number;
  introDone = false;
  private prev = 0;
  private idle = -1;
  private glide: Glide | null = null;
  private drag: { rot0: number } | null = null;
  private held = false;

  constructor(readonly count: number, readonly reduced: boolean) {
    this.stepAngle = 360 / count;
    this.intro = reduced ? 1 : 0;
  }

  /** The opening turn, eased: 0 at the start, 1 when done. */
  get ease(): number {
    return 1 - (1 - this.intro) ** 3;
  }

  get gliding(): boolean {
    return this.glide !== null;
  }

  get dragging(): boolean {
    return this.drag !== null;
  }

  /** Where card i stands: 0 is facing the viewer. Includes the opening spin. */
  angle(i: number): number {
    return norm(i * this.stepAngle + this.rot + (1 - this.ease) * -150);
  }

  /** The card nearest the front. */
  front(): number {
    let best = 0;
    for (let i = 1; i < this.count; i++) if (Math.abs(this.angle(i)) < Math.abs(this.angle(best))) best = i;
    return best;
  }

  atRest(): boolean {
    return this.introDone && this.target === null && !this.glide && !this.drag;
  }

  /** The resting angle nearest to rot (never -0). */
  private nearest(rot: number): number {
    return Math.round(rot / this.stepAngle) * this.stepAngle || 0;
  }

  /** Turn the short way round to card i. */
  go(i: number) {
    this.target = this.rot - norm(i * this.stepAngle + this.rot);
  }

  step(dir: 1 | -1) {
    const base = this.target ?? this.nearest(this.rot);
    this.target = base - dir * this.stepAngle;
  }

  /** Held, it never moves on by itself (arrows and drags still turn it); let go, it waits the full pause again. */
  hold(on: boolean) {
    this.held = on;
  }

  snap() {
    this.target = this.nearest(this.rot);
  }

  grab() {
    this.drag = { rot0: this.rot };
    this.target = null;
    this.glide = null;
  }

  /** While dragging: the ring follows the finger, `delta` degrees from where it was grabbed. */
  dragTo(delta: number) {
    if (this.drag) this.rot = this.drag.rot0 + delta;
  }

  /** Let go with this flick speed (degrees a second): carry on, then settle on a card. */
  release(velocity: number) {
    if (!this.drag) return;
    const { rot0 } = this.drag;
    this.drag = null;
    const s = this.stepAngle;
    const from = this.nearest(rot0);
    this.target = this.nearest(this.rot + clamp(velocity, -900, 900) * 0.28);
    if (this.target === from && Math.abs(this.rot - rot0) > 14) this.target += this.rot > rot0 ? s : -s;
  }

  /** Lets go of a drag that turned out to be a scroll: back to the nearest card. */
  cancel() {
    this.drag = null;
    this.snap();
  }

  tick(now: number, dt: number) {
    if (this.intro < 1) this.intro = Math.min(1, this.intro + dt / INTRO);
    if (this.intro >= 1 && !this.introDone) {
      this.introDone = true;
      if (this.idle < 0) this.idle = now;
    }
    if (this.drag || this.target !== null) this.glide = null;

    if (!this.drag) {
      if (this.target !== null) {
        this.rot = this.reduced ? this.target : this.rot + (this.target - this.rot) * (1 - Math.exp(-dt * 7));
        if (Math.abs(this.target - this.rot) < 0.08) {
          this.rot = this.target;
          this.target = null;
          this.idle = now;
        }
      } else if (this.glide) {
        const u = clamp((now - this.glide.t0) / GLIDE, 0, 1);
        const k = u < 0.5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2;
        this.rot = this.glide.from + (this.glide.to - this.glide.from) * k;
        if (u >= 1) {
          this.rot = this.glide.to;
          this.glide = null;
          this.idle = now;
        }
      } else if (this.held) {
        this.idle = now;
      } else if (!this.reduced && this.introDone && now - this.idle > IDLE) {
        this.glide = { from: this.rot, to: this.nearest(this.rot) - this.stepAngle, t0: now };
      }
    }
    this.speed += ((this.rot - this.prev) / dt - this.speed) * 0.25;
    this.prev = this.rot;
  }
}
