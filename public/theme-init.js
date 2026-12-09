// Applies the stored theme before first paint. Loaded as a file, not inline, so the CSP needs no hash or nonce.
// Keys must match THEME_STORAGE_KEY and LEGACY_THEME_STORAGE_KEY in src/styles/theme/css-vars.ts.
(function(){try{var t=localStorage.getItem("theme")||localStorage.getItem("theme-ui-color-mode");if(t){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();
