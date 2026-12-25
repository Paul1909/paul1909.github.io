/* i18n.js: the texts of the game, by key. English only. */
(function () {
  "use strict";
  const lang = "en";

  const DICT = {
    "nav.back": { en: "Back to the games" },
    "nav.games": { en: "← Games" },
    "sound.on": { en: "Sound on" },
    "sound.off": { en: "Sound off" },
    "common.again": { en: "↻ Play again" },
    "common.other": { en: "Other games" },
    "common.record": { en: " New record! 🏆" },
  };

  function pick(v) {
    if (v == null) return "";
    if (typeof v === "string" || typeof v === "number") return String(v);
    return v.en ?? "";
  }
  function t(key, vars) {
    let s = pick(DICT[key]);
    if (!s && !(key in DICT)) s = key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }
  function apply(root = document) {
    
    root.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    root.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => { const [a, k] = pair.split(":").map((x) => x.trim()); if (a && k) el.setAttribute(a, t(k)); });
    });
  }
  function add(d) { Object.assign(DICT, d); if (document.readyState !== "loading") apply(); }

  document.addEventListener("DOMContentLoaded", () => {
    apply();
  });

  window.I18n = { t, pick, add, apply, get lang() { return lang; } };
})();
