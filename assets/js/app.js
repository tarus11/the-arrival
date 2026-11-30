/* The Arrival — behaviour
   Single-page section switching, mobile drawer and light/dark theme.
   The character index lives in characters.js. */
(function () {
  "use strict";

  var SECTIONS = window.SITE_SECTIONS || [];

  var nav = document.getElementById("nav");
  var drawerNav = document.getElementById("drawerNav");
  var drawer = document.getElementById("drawer");
  var burger = document.getElementById("burger");

  /* ---------- navigation ---------- */
  SECTIONS.forEach(function (s) {
    [nav, drawerNav].forEach(function (host) {
      if (!host) return;
      var b = document.createElement("button");
      b.textContent = s[1];
      b.dataset.go = s[0];
      b.setAttribute("aria-current", "false");
      host.appendChild(b);
    });
  });

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }

  /* id is a section id, optionally followed by a sub-path, e.g. "blog/welcome"
     for one blog post. Sections hear about the full path via "sectionchange". */
  function show(id, push) {
    var full = id || "";
    id = full.split("/")[0];
    if (!document.getElementById(id) || !document.getElementById(id).classList.contains("panel")) { id = "start"; full = "start"; }
    if (push) full = id;
    document.querySelectorAll(".panel").forEach(function (p) {
      p.classList.toggle("on", p.id === id);
    });
    [nav, drawerNav].forEach(function (host) {
      if (!host) return;
      host.querySelectorAll("button").forEach(function (b) {
        b.setAttribute("aria-current", b.dataset.go === id ? "true" : "false");
      });
    });
    if (push && history.replaceState) history.replaceState(null, "", "#" + id);
    if (push) window.scrollTo({ top: 0, behavior: "auto" });
    closeDrawer();
    document.dispatchEvent(new CustomEvent("sectionchange", { detail: full }));
  }

  if (burger) {
    burger.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-go]") : null;
    if (t) { e.preventDefault(); show(t.dataset.go, true); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });
  window.addEventListener("hashchange", function () {
    show(location.hash.slice(1), false);
  });

  show(location.hash.slice(1) || "start", false);

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- light / dark theme ---------- */
  /* The starting theme is set by a small script in <head>, before paint. */
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeBtn");
  function labelTheme() {
    if (!themeBtn) return;
    var dark = root.dataset.theme === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    themeBtn.title = dark ? "Light mode" : "Dark mode";
  }
  if (themeBtn) {
    labelTheme();
    themeBtn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("lit.theme", JSON.stringify(next)); } catch (e) {}
      labelTheme();
      document.dispatchEvent(new CustomEvent("themechange"));
    });
  }

  /* Stroke colours for Hanzi Writer, taken from the current palette. */
  window.litWriterColors = function () {
    var cs = getComputedStyle(root);
    function v(name) { return cs.getPropertyValue(name).trim(); }
    return {
      strokeColor: v("--ink"),
      radicalColor: v("--jade"),
      outlineColor: v("--rule"),
      drawingColor: v("--jade")
    };
  };
})();
