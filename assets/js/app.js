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

  /* ---------- character lab ---------- */
  var list = document.getElementById("charlist");
  var stageChar = document.getElementById("stageChar");
  var stageGloss = document.getElementById("stageGloss");
  var host = document.getElementById("writer");
  var writer = null;

  if (!list || !host) return;

  function fallback(msg) {
    host.innerHTML = '<p class="fallback">' + msg + "</p>";
  }

  function load(ch, gloss, btn) {
    stageChar.textContent = ch;
    stageGloss.textContent = gloss;
    list.querySelectorAll(".ch").forEach(function (x) {
      x.setAttribute("aria-pressed", x === btn ? "true" : "false");
    });
    host.innerHTML = "";
    writer = null;

    if (typeof HanziWriter === "undefined") {
      fallback("Stroke data could not load. Check your connection and reload.");
      return;
    }
    writer = HanziWriter.create("writer", ch, {
      width: 220,
      height: 220,
      padding: 5,
      strokeColor: "#15201C",
      radicalColor: "#1E6B52",
      outlineColor: "#DDE2DC",
      drawingColor: "#1E6B52",
      showOutline: true,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 170,
      onLoadCharDataError: function () {
        fallback("No stroke data available for " + ch + ".");
      }
    });
  }

  CHARS.forEach(function (pair) {
    var b = document.createElement("button");
    b.className = "ch";
    b.textContent = pair[0];
    b.setAttribute("aria-pressed", "false");
    b.setAttribute("aria-label", "Practise " + pair[0] + ", meaning " + pair[1]);
    b.addEventListener("click", function () { load(pair[0], pair[1], b); });
    list.appendChild(b);
  });

  var btnAnim = document.getElementById("btnAnim");
  var btnQuiz = document.getElementById("btnQuiz");
  if (btnAnim) btnAnim.addEventListener("click", function () {
    if (writer) writer.animateCharacter();
  });
  if (btnQuiz) btnQuiz.addEventListener("click", function () {
    if (writer) writer.quiz({ showHintAfterMisses: 2 });
  });

  if (CHARS.length) load(CHARS[0][0], CHARS[0][1], list.querySelector(".ch"));
})();
