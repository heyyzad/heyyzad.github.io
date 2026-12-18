/**
 * Runs in <head> before first paint: a remembered light theme never flashes
 * dark, and `has-js` lets the hero hide its devices until the ring places them.
 */
export const THEME_SCRIPT =
  "document.documentElement.classList.add('has-js');try{var t=localStorage.getItem('hz3-theme');document.documentElement.dataset.theme=(t==='light'||t==='dark')?t:'dark'}catch(e){document.documentElement.dataset.theme='dark'}";
