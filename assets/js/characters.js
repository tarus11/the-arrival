/* The Arrival — character index
   Every word on the site in one searchable grid: the words from each lesson
   (word cards plus extra lists) and the forty core characters in data.js.
   Each card plays the word and opens the writing pad from lessons-app.js. */
(function () {
  "use strict";

  var grid = document.getElementById("cxGrid");
  var search = document.getElementById("cxSearch");
  var filter = document.getElementById("cxFilter");
  var count = document.getElementById("cxCount");
  var L = window.litLessons;
  if (!grid || !search || !filter || !L) return;

  var esc = L.esc;
  var SPEAKER = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var PEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

  /* ---------- build the index ---------- */
  /* One entry per distinct word. A word used in several places keeps every tag. */
  var entries = [], byZh = {};
  function add(item, tag) {
    var e = byZh[item.zh];
    if (!e) {
      e = byZh[item.zh] = { zh: item.zh, zy: item.zy, en: item.en, audio: item.audio, tags: [] };
      entries.push(e);
    }
    if (e.tags.indexOf(tag) < 0) e.tags.push(tag);
  }
  var lessons = L.lessons.filter(function (l) { return l.ready; });
  lessons.forEach(function (l) {
    L.pool(l).forEach(function (w) { add(w, "L" + l.n); });
  });
  (window.SITE_CHARACTERS || []).forEach(function (c) {
    add({ zh: c[0], en: c[1], zy: c[2] || "" }, "Core");
  });

  /* ---------- tone colour ---------- */
  /* From the first syllable's tone mark: none is first tone, ˙ is neutral. */
  function tone(zy) {
    var first = String(zy || "").trim().split(/\s+/)[0] || "";
    if (first.charAt(0) === "˙") return 0;
    if (first.indexOf("ˊ") > -1) return 2;
    if (first.indexOf("ˇ") > -1) return 3;
    if (first.indexOf("ˋ") > -1) return 4;
    return 1;
  }

  /* ---------- filter options ---------- */
  filter.innerHTML = '<option value="">All words</option>' +
    lessons.map(function (l) {
      return '<option value="L' + l.n + '">Lesson ' + l.n + " · " + esc(l.title) + "</option>";
    }).join("") +
    '<option value="Core">Core characters</option>';

  /* ---------- search ---------- */
  /* Matches characters, bopomofo (with or without spaces and tone marks) and
     English, case-insensitively. */
  function plainZy(s) { return String(s).replace(/[\sˊˇˋ˙]/g, ""); }
  function matches(e, q) {
    if (!q) return true;
    var ql = q.toLowerCase();
    if (e.zh.indexOf(q) > -1) return true;
    if (e.en.toLowerCase().indexOf(ql) > -1) return true;
    if (e.zy.replace(/\s/g, "").indexOf(q.replace(/\s/g, "")) > -1) return true;
    var pq = plainZy(q);
    return pq.length > 0 && /[ㄅ-ㄩ]/.test(pq) && plainZy(e.zy).indexOf(pq) > -1;
  }

  var shown = [];
  function render() {
    var q = search.value.trim();
    var tag = filter.value;
    shown = entries.filter(function (e) {
      return (!tag || e.tags.indexOf(tag) > -1) && matches(e, q);
    });
    count.textContent = shown.length === 1 ? "1 word" : shown.length + " words";
    if (!shown.length) {
      grid.innerHTML = '<p class="cx-empty">No words match “' + esc(q) + "”. Try a meaning in English, a character, or bopomofo.</p>";
      return;
    }
    grid.innerHTML = shown.map(function (e, i) {
      return '<article class="cx-card">' +
        '<div class="cx-top"><p class="cx-zh zh">' + esc(e.zh) + "</p>" +
          '<span class="cx-tags">' + e.tags.map(function (t) { return '<span class="cx-tag">' + t + "</span>"; }).join("") + "</span></div>" +
        '<p class="cx-zy zh t' + tone(e.zy) + '">' + esc(e.zy) + "</p>" +
        '<p class="cx-en">' + esc(e.en) + "</p>" +
        '<div class="cx-btns">' +
          '<button class="cx-btn icon" data-cx-play="' + i + '" aria-label="Listen to ' + esc(e.zh) + '">' + SPEAKER + "</button>" +
          '<button class="cx-btn" data-cx-write="' + i + '" aria-label="Stroke order for ' + esc(e.zh) + '">' + PEN + " Strokes</button>" +
        "</div></article>";
    }).join("");
  }

  grid.addEventListener("click", function (ev) {
    var p = ev.target.closest("[data-cx-play]");
    if (p) { L.stopAudio(); L.play(shown[Number(p.dataset.cxPlay)]); return; }
    var w = ev.target.closest("[data-cx-write]");
    if (w) L.openPad(shown[Number(w.dataset.cxWrite)]);
  });
  search.addEventListener("input", render);
  filter.addEventListener("change", render);

  render();
})();
