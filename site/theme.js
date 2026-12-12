// Light/dark theme. Loaded in <head> (not deferred) so the theme is set before first paint.
// Uses the same localStorage key as the PaperMod content site ("pref-theme"), which shares this
// origin, so a choice made on either site carries over to the other.
(function () {
  var KEY = "pref-theme";
  var root = document.documentElement;

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  root.dataset.theme = localStorage.getItem(KEY) || systemTheme();

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) return;
    button.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      localStorage.setItem(KEY, next);
    });
  });
})();
