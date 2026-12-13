export const THEME_STORAGE_KEY = "bf-theme";

/**
 * Runs before first paint (inlined in <head>). Order: saved choice -> dark.
 * First-time visitors always get the "Dying Star" dark theme.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.setAttribute("data-theme",s==="light"?"light":"dark");}catch(e){document.documentElement.setAttribute("data-theme","dark");}})();`;
