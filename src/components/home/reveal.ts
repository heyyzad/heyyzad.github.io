// Section headings and list rows rise into place as they arrive. The `js`
// class that hides them first is only added here, once this script runs, so a
// visitor whose scripts are slow or blocked still sees every row.

const TARGETS = [
  { sel: '.sec-h', threshold: 0.3 },
  { sel: '.row', threshold: 0.12 },
];

export function startReveal(reduced: boolean): () => void {
  const watchers: IntersectionObserver[] = [];
  for (const { sel, threshold } of TARGETS) {
    const els = [...document.querySelectorAll(sel)];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      },
      { threshold },
    );
    for (const el of els) {
      // Already on screen (or motion is reduced, or the visitor is landing back): show it now, with no rise.
      // 'now' also stops the fade: after the first visit the hiding 'js' class is already on.
      if (reduced || el.getBoundingClientRect().top < innerHeight) el.classList.add('in', 'now');
      else io.observe(el);
    }
    watchers.push(io);
  }
  document.documentElement.classList.add('js');
  return () => watchers.forEach((io) => io.disconnect());
}
