/** The soft glow behind everything below the hero: two pairs of layers that cross-fade (see scroll.ts). */
export function Background() {
  return (
    <div className="bg" id="bg" aria-hidden="true">
      <i className="tl bg-glow g1" data-l="0" />
      <i className="tl bg-glow g2" data-l="0" />
      <i className="tl bg-glow g1" data-l="1" />
      <i className="tl bg-glow g2" data-l="1" />
    </div>
  );
}
