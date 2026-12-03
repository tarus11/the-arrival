/* Culture → Unspoken rules.
   Renders window.SITE_RULES (data.js) as cards. Each card's word shows
   traditional characters, bopomofo, pinyin and English, with a Listen
   button and the stroke-order window shared with Lessons. A card shows
   assets/images/rules/<slug>.jpg if that file exists. */
(function () {
  "use strict";
  var host = document.getElementById("rules");
  var L = window.litLessons;
  var RULES = window.SITE_RULES || [];
  if (!host || !L) return;
  var esc = L.esc;

  var PEN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var SPEAKER = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  host.innerHTML = RULES.map(function (r, i) {
    return '<article class="rule">' +
      '<img class="rule-img" src="assets/images/rules/' + esc(r.slug) + '.jpg" alt="' + esc(r.alt || r.title) + '" loading="lazy" hidden>' +
      '<p class="rule-n">' + (i + 1) + "</p>" +
      "<h4>" + esc(r.title) + "</h4>" +
      '<div class="rule-w">' +
        '<span class="rule-zh zh">' + esc(r.zh) + "</span>" +
        '<span class="rule-rd">' + L.reading(r) + "</span>" +
        '<span class="rule-en">' + esc(r.en) + "</span>" +
        '<span class="rule-b">' +
          '<button class="cx-btn icon" data-rule-play="' + i + '" aria-label="Listen to ' + esc(r.zh) + '">' + SPEAKER + "</button>" +
          '<button class="cx-btn" data-rule-write="' + i + '" aria-label="Stroke order for ' + esc(r.zh) + '">' + PEN + " Strokes</button>" +
        "</span>" +
      "</div>" +
      "<p>" + esc(r.body) + "</p>" +
    "</article>";
  }).join("");

  /* show a card's photo only once it has loaded; missing files stay hidden */
  host.querySelectorAll(".rule-img").forEach(function (img) {
    img.addEventListener("load", function () { img.hidden = false; });
    if (img.complete && img.naturalWidth) img.hidden = false;
  });

  host.addEventListener("click", function (ev) {
    var p = ev.target.closest("[data-rule-play]");
    if (p) { L.stopAudio(); L.play(RULES[Number(p.dataset.rulePlay)]); return; }
    var w = ev.target.closest("[data-rule-write]");
    if (w) L.openPad(RULES[Number(w.dataset.ruleWrite)]);
  });
})();
