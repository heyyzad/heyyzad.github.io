// Remembers that the visitor opened a project from the home page, and where
// they were on it, so Close and Back can return them to the same place.
// Kept in memory, not sessionStorage: it lasts for this visit in this tab only
// (sessionStorage is copied into tabs opened with Ctrl+click, where "go back"
// would lead nowhere). After a reload Close falls back to the project's place.

let mark: number | null = null;
let leaving = false;

/** The visitor is leaving the home page for a project, from this scroll position. */
export function leaveHome(y: number) {
  mark = y;
  leaving = false;
}

/**
 * Close or Escape on a project page: true the first time, false for a second
 * press before the home page is back (a double click would otherwise go back
 * twice, out of the site).
 */
export function startLeaving(): boolean {
  if (leaving) return false;
  leaving = true;
  return true;
}

export function cameFromHome(): boolean {
  return mark !== null;
}

/** On the home page: the scroll position to return to, once. */
export function takeReturn(): number | null {
  const y = mark;
  mark = null;
  leaving = false;
  return y;
}
