import { describe, expect, it } from 'vitest';
import { RingMotion } from '@/components/home/ring-motion';

/** Runs the motion at 60 frames a second for `seconds`, starting at `from` ms. Returns the end time. */
function run(m: RingMotion, seconds: number, from = 0): number {
  let now = from;
  for (let t = 0; t < seconds; t += 1 / 60) {
    now += 1000 / 60;
    m.tick(now, 1 / 60);
  }
  return now;
}

/** A ring of six that has finished its opening turn, and the time it finished. */
function settled(reduced = false): [RingMotion, number] {
  const m = new RingMotion(6, reduced);
  return [m, run(m, 2.2)];
}

describe('RingMotion', () => {
  it('opens on the first project and comes to rest', () => {
    const [m] = settled();
    expect(m.introDone).toBe(true);
    expect(m.front()).toBe(0);
    expect(m.atRest()).toBe(true);
  });

  it('step(1) brings the next project to the front once the ease settles', () => {
    const [m, t] = settled();
    m.step(1);
    expect(m.atRest()).toBe(false);
    run(m, 1.2, t);
    expect(m.front()).toBe(1);
    expect(m.rot).toBe(-60);
    expect(m.atRest()).toBe(true);
  });

  it('step(-1) goes back, and two quick steps add up', () => {
    const [m, t] = settled();
    m.step(-1);
    run(m, 1.2, t);
    expect(m.front()).toBe(5);
    m.step(1);
    m.step(1);
    run(m, 1.5, t + 1200);
    expect(m.front()).toBe(1);
  });

  it('go(5) takes the short way round', () => {
    const [m, t] = settled();
    m.go(5);
    expect(m.target).toBe(60);
    run(m, 1.2, t);
    expect(m.front()).toBe(5);
  });

  it('never turns more than half a circle to reach a project', () => {
    const [m] = settled();
    for (let i = 0; i < 6; i++) {
      m.go(i);
      expect(Math.abs(m.target! - m.rot)).toBeLessThanOrEqual(180);
    }
  });

  it('with reduced motion a step jumps without easing', () => {
    const [m, t] = settled(true);
    m.step(1);
    m.tick(t + 16, 1 / 60);
    expect(m.rot).toBe(-60);
    expect(m.front()).toBe(1);
  });

  it('left alone, it glides on to the next project after 4 seconds and rests there', () => {
    const [m, t] = settled();
    const later = run(m, 3.5, t);
    expect(m.front()).toBe(0);
    run(m, 2.5, later);
    expect(m.front()).toBe(1);
    expect(m.rot).toBe(-60);
  });

  it('held (pointer on its buttons, keyboard in the hero), it stays, then waits the full 4 seconds after release', () => {
    const [m, t] = settled();
    m.hold(true);
    const later = run(m, 8, t);
    expect(m.front()).toBe(0);
    m.hold(false);
    const soon = run(m, 3.5, later);
    expect(m.front()).toBe(0);
    run(m, 2.5, soon);
    expect(m.front()).toBe(1);
  });

  it('held, the arrows still turn it', () => {
    const [m, t] = settled();
    m.hold(true);
    m.step(1);
    run(m, 1.2, t);
    expect(m.front()).toBe(1);
  });

  it('with reduced motion it never moves on its own', () => {
    const [m, t] = settled(true);
    run(m, 10, t);
    expect(m.rot).toBe(0);
  });

  it('a slow drag past 14 degrees still moves one project, in the drag direction', () => {
    const [m, t] = settled();
    m.grab();
    m.dragTo(20);
    m.release(0);
    run(m, 1.2, t);
    expect(m.front()).toBe(5);
  });

  it('a short drag springs back', () => {
    const [m, t] = settled();
    m.grab();
    m.dragTo(-10);
    m.release(0);
    run(m, 1.2, t);
    expect(m.front()).toBe(0);
    expect(m.rot).toBe(0);
  });

  it('a fast flick carries on past the next project', () => {
    const [m, t] = settled();
    m.grab();
    m.dragTo(-40);
    m.release(-900);
    run(m, 1.5, t);
    expect(m.front()).toBeGreaterThanOrEqual(2);
  });
});
