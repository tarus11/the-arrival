/* The Arrival — character index
   Every word on the site in one searchable grid: the vocabulary of each
   lesson part (L1.1 … L5.2, including each part's extra word list) and the
   forty core characters in data.js. Each card shows traditional characters,
   bopomofo, pinyin and English, plays the word, and opens the stroke-order
   window from lessons-app.js. */
(function () {
  "use strict";

  var grid = document.getElementById("cxGrid");
  var search = document.getElementById("cxSearch");
  var filter = document.getElementById("cxFilter");
  var count = document.getElementById("cxCount");
  var L = window.litLessons;
  if (!grid || !search || !filter || !L) return;

  var esc = L.esc, tone = L.tone;
  var SPEAKER = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var PEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

  /* ---------- build the index ---------- */
  /* One entry per distinct word. A word used in several places keeps every tag. */
  var entries = [], byZh = {};
  function add(item, tag) {
    var e = byZh[item.zh];
    if (!e) {
      e = byZh[item.zh] = { zh: item.zh, zy: item.zy, py: item.py || "", en: item.en, pos: item.pos, audio: item.audio, tags: [] };
      entries.push(e);
    }
    if (e.tags.indexOf(tag) < 0) e.tags.push(tag);
  }
  var lessons = L.lessons.filter(function (l) { return l.ready; });
  lessons.forEach(function (l) {
    l.parts.forEach(function (p, i) {
      L.pool(l, i).forEach(function (w) { add(w, "L" + l.n + "." + (i + 1)); });
    });
  });
  (window.SITE_CHARACTERS || []).forEach(function (c) {
    add({ zh: c[0], en: c[1], zy: c[2] || "", py: c[3] || "" }, "Core");
  });
  (window.SITE_RULES || []).forEach(function (r) { add(r, "Culture"); });

  /* ---------- filter options, grouped by lesson ---------- */
  filter.innerHTML = '<option value="">All words</option>' +
    lessons.map(function (l) {
      return '<optgroup label="Lesson ' + l.n + " · " + esc(l.title) + '">' +
        l.parts.map(function (p, i) {
          var tag = "L" + l.n + "." + (i + 1);
          return '<option value="' + tag + '">' + tag + " · " + esc(p.title) + "</option>";
        }).join("") + "</optgroup>";
    }).join("") +
    '<option value="Core">Core characters</option>' +
    '<option value="Culture">Culture · unspoken rules</option>';

  /* ---------- search ---------- */
  /* Matches characters, bopomofo and pinyin (with or without tone marks and
     spaces) and English, case-insensitively. */
  function plainZy(s) { return String(s).replace(/[\sˊˇˋ˙]/g, ""); }
  function plainPy(s) {
    return String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ü/g, "u")
      .replace(/[\s'’-]/g, "").toLowerCase();
  }
  function matches(e, q) {
    if (!q) return true;
    var ql = q.toLowerCase();
    if (e.zh.indexOf(q) > -1) return true;
    if (e.en.toLowerCase().indexOf(ql) > -1) return true;
    if (/[ㄅ-ㄩ]/.test(q)) {
      if (e.zy.replace(/\s/g, "").indexOf(q.replace(/\s/g, "")) > -1) return true;
      var pz = plainZy(q);
      return pz.length > 0 && plainZy(e.zy).indexOf(pz) > -1;
    }
    if (/[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/i.test(q)) {
      if (e.py.toLowerCase().replace(/\s/g, "").indexOf(ql.replace(/\s/g, "")) > -1) return true;
      var pp = plainPy(q);
      return pp.length > 0 && plainPy(e.py).indexOf(pp) > -1;
    }
    return false;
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
      grid.innerHTML = '<p class="cx-empty">No words match “' + esc(q) + "”. Try a meaning in English, a character, bopomofo or pinyin.</p>";
      return;
    }
    grid.innerHTML = shown.map(function (e, i) {
      var t = tone(e.zy);
      return '<article class="cx-card">' +
        '<div class="cx-top"><p class="cx-zh zh">' + esc(e.zh) + "</p>" +
          '<span class="cx-tags">' + e.tags.map(function (g) { return '<span class="cx-tag">' + g + "</span>"; }).join("") + "</span></div>" +
        '<p class="cx-zy zh t' + t + '">' + esc(e.zy) + "</p>" +
        '<p class="cx-py t' + t + '">' + esc(e.py) + "</p>" +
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
