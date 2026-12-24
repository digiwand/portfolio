// Applies the stored theme before first paint. Loaded as a file, not inline, so the CSP needs no hash or nonce.
// Keys must match THEME_STORAGE_KEY and LEGACY_THEME_STORAGE_KEY in src/styles/theme/css-vars.ts.
(function(){try{var t=localStorage.getItem("theme")||localStorage.getItem("theme-ui-color-mode");if(t){document.documentElement.setAttribute("data-theme",t);}}catch(e){}})();
// Experiment: ?load=<name> or ?load=<6-digit hex> previews another load color. Remove once a color is chosen.
(function(){try{var c={wisteria:"#8E9ECC",lavender:"#A99BD9",dusk:"#6752AA",peach:"#F6C9B4",cream:"#FFFAF0",aqua:"#BDEFF3",yellow:"#FBE9B1"};var q=new URLSearchParams(location.search).get("load");var v=q&&(c[q]||(/^[0-9a-f]{6}$/i.test(q)?"#"+q:null));if(v){document.documentElement.style.setProperty("--theme-load-background",v);}}catch(e){}})();
// Experiment: ?wash=lavender|sunset|ocean|sunrise|iris-2|iris-3 previews another color for the headline's load wave. Remove once one is chosen.
(function(){try{var w=new URLSearchParams(location.search).get("wash");if(w&&/^(lavender|sunset|ocean|sunrise|iris-2|iris-3)$/.test(w)){document.documentElement.setAttribute("data-wash",w);}}catch(e){}})();
