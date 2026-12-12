export const THEME_STORAGE_KEY = "bf-theme";

/**
 * Runs before first paint (inlined in <head>) so there is no light/dark flash.
 * Order: saved choice -> OS preference -> light.
 */
export const themeInitScript = `(function(){try{var k="${THEME_STORAGE_KEY}";var s=localStorage.getItem(k);var t=s==="dark"||s==="light"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`;
