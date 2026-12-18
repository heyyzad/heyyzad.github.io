/** Runs in <head> before first paint, so a remembered light theme never flashes dark. */
export const THEME_SCRIPT =
  "try{var t=localStorage.getItem('hz3-theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark'}catch(e){document.documentElement.dataset.theme='dark'}";
