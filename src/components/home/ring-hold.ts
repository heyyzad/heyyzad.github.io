// When the hero ring holds still: while the pointer is on the caption and its
// buttons, or the keyboard is in the hero. Otherwise the ring could move on
// between reading the caption and clicking "Open this site" (or pressing
// Enter), and open a different project from the one shown (WCAG 2.2.2).

/** Calls `set(true)` while the visitor is about to act on the front project, `set(false)` after. Returns a stop function. */
export function watchHold(root: HTMLElement, set: (held: boolean) => void): () => void {
  const foot = root.querySelector<HTMLElement>('.hero-foot');
  let pointer = false;
  let keyboard = false;
  const update = () => set(pointer || keyboard);

  const enter = () => {
    pointer = true;
    update();
  };
  const leave = () => {
    pointer = false;
    update();
  };
  // Keyboard focus only: a mouse click on the ring focuses it too, and should not stop it for good.
  const focusIn = (e: FocusEvent) => {
    keyboard = (e.target as Element).matches(':focus-visible');
    update();
  };
  const focusOut = (e: FocusEvent) => {
    if (root.contains(e.relatedTarget as Node | null)) return;
    keyboard = false;
    update();
  };

  foot?.addEventListener('pointerenter', enter);
  foot?.addEventListener('pointerleave', leave);
  root.addEventListener('focusin', focusIn);
  root.addEventListener('focusout', focusOut);
  return () => {
    foot?.removeEventListener('pointerenter', enter);
    foot?.removeEventListener('pointerleave', leave);
    root.removeEventListener('focusin', focusIn);
    root.removeEventListener('focusout', focusOut);
  };
}
