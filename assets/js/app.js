/* Landing in Taipei — behaviour
   Single-page section switching, mobile drawer, and the character lab. */
(function () {
  "use strict";

  var SECTIONS = window.SITE_SECTIONS || [];
  var CHARS = window.SITE_CHARACTERS || [];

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

  function show(id, push) {
    if (!document.getElementById(id)) id = "start";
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

  /* ---------- traditional / simplified ---------- */
  /* Content is written in traditional characters, which Taiwan uses.
     SITE_SIMPLIFIED (data.js) maps each character whose simplified form
     differs. Every [data-cs] button on the page switches the whole site. */
  var SIMP = window.SITE_SIMPLIFIED || {};
  var charset = "trad";
  try { if (JSON.parse(localStorage.getItem("lit.charset")) === "simp") charset = "simp"; } catch (e) {}

  window.litCharset = function () { return charset; };
  window.litCv = function (s) {
    s = String(s);
    if (charset !== "simp") return s;
    return s.replace(/[㐀-鿿]/g, function (c) { return SIMP[c] || c; });
  };

  /* Static Chinese text, such as the Phrases section, is converted in place.
     The original traditional text is kept so switching back is lossless. */
  var originals = new WeakMap();
  function convertStatic() {
    document.querySelectorAll("[data-cs-static]").forEach(function (el) {
      var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walk.nextNode())) {
        if (!originals.has(node)) {
          if (!/[㐀-鿿]/.test(node.nodeValue)) continue;
          originals.set(node, node.nodeValue);
        }
        node.nodeValue = window.litCv(originals.get(node));
      }
    });
  }

  function setCharset(s, announce) {
    charset = s;
    document.body.dataset.charset = s;
    document.querySelectorAll("[data-cs]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.cs === s ? "true" : "false");
    });
    try { localStorage.setItem("lit.charset", JSON.stringify(s)); } catch (e) {}
    convertStatic();
    if (announce) document.dispatchEvent(new CustomEvent("charsetchange"));
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-cs]") : null;
    if (b && b.dataset.cs !== charset) setCharset(b.dataset.cs, true);
  });
  setCharset(charset, false);

  /* ---------- character lab ---------- */
  var list = document.getElementById("charlist");
  var stageChar = document.getElementById("stageChar");
  var stageGloss = document.getElementById("stageGloss");
  var host = document.getElementById("writer");
  var writer = null;
  var current = 0;

  if (!list || !host) return;

  function fallback(msg) {
    host.innerHTML = '<p class="fallback">' + msg + "</p>";
  }

  /* Draws the character list in the current character set. */
  function renderList() {
    list.innerHTML = "";
    CHARS.forEach(function (pair, i) {
      var ch = window.litCv(pair[0]), gloss = window.litCv(pair[1]);
      var b = document.createElement("button");
      b.className = "ch zh";
      b.textContent = ch;
      b.setAttribute("aria-pressed", i === current ? "true" : "false");
      b.setAttribute("aria-label", "Practise " + ch + ", meaning " + gloss);
      b.addEventListener("click", function () { load(i); });
      list.appendChild(b);
    });
  }

  function load(i) {
    current = i;
    var ch = window.litCv(CHARS[i][0]);
    stageChar.textContent = ch;
    stageGloss.textContent = window.litCv(CHARS[i][1]);
    list.querySelectorAll(".ch").forEach(function (x, xi) {
      x.setAttribute("aria-pressed", xi === i ? "true" : "false");
    });
    host.innerHTML = "";
    writer = null;

    if (typeof HanziWriter === "undefined") {
      fallback("Stroke data could not load. Check your connection and reload.");
      return;
    }
    var c = window.litWriterColors();
    writer = HanziWriter.create("writer", ch, {
      width: 220,
      height: 220,
      padding: 5,
      strokeColor: c.strokeColor,
      radicalColor: c.radicalColor,
      outlineColor: c.outlineColor,
      drawingColor: c.drawingColor,
      showOutline: true,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 170,
      onLoadCharDataError: function () {
        fallback("No stroke data available for " + ch + ".");
      }
    });
  }

  var btnAnim = document.getElementById("btnAnim");
  var btnQuiz = document.getElementById("btnQuiz");
  if (btnAnim) btnAnim.addEventListener("click", function () {
    if (writer) writer.animateCharacter();
  });
  if (btnQuiz) btnQuiz.addEventListener("click", function () {
    if (writer) writer.quiz({ showHintAfterMisses: 2 });
  });

  /* redraw the current character in the new colours */
  document.addEventListener("themechange", function () {
    if (CHARS.length) load(current);
  });
  /* redraw the list and the current character in the new character set */
  document.addEventListener("charsetchange", function () {
    if (!CHARS.length) return;
    renderList();
    load(current);
  });

  if (CHARS.length) { renderList(); load(0); }
})();
