/**
 * Runs before paint: applies the stored or system theme (no flash) and flags
 * that JS is available so scroll-reveal styles only apply when they can resolve.
 */
export const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');var dark=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;d.classList.toggle('dark',dark);}catch(e){}})();`;
