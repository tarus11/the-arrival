/* Culture → Unspoken rules.
   Renders window.SITE_RULES (data.js) as an icon grid. Each card opens a
   dialog with the brief and the rule's word: traditional characters,
   bopomofo, pinyin and English, with a Listen button and the stroke-order
   window shared with Lessons.
   Images: assets/images/rules/<slug>.jpg, .webp, .png or .svg, tried in
   that order. Photos fill the frame; .png and .svg are treated as icons and
   shown whole. A rule without a file shows its Chinese word instead. */
(function () {
  "use strict";
  var host = document.getElementById("rules");
  var dlg = document.getElementById("ruleDlg");
  var L = window.litLessons;
  var RULES = window.SITE_RULES || [];
  if (!host || !L) return;
  var esc = L.esc;
  var EXT = ["jpg", "webp", "png", "svg"];

  var PEN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  var SPEAKER = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  /* find each rule's icon once; the dialog reuses the result */
  var iconSrc = {};
  function imgTag(r, src) {
    var isIcon = /\.(png|svg)$/.test(src);
    return '<img src="' + esc(src) + '" alt="' + esc(r.alt || r.title) + '"' +
      (isIcon ? ' class="ic"' : "") +
      (r.pos ? ' style="object-position:' + esc(r.pos) + '"' : "") + ">";
  }
  function icon(r) {
    return '<span class="rule-ic" data-ic="' + esc(r.slug) + '">' +
      (iconSrc[r.slug] ? imgTag(r, iconSrc[r.slug]) : '<span class="ph zh" aria-hidden="true">' + esc(r.zh) + "</span>") + "</span>";
  }
  function findIcon(r) {
    var i = 0;
    (function next() {
      if (i >= EXT.length) return;
      var src = "assets/images/rules/" + r.slug + "." + EXT[i++];
      var img = new Image();
      img.onload = function () {
        iconSrc[r.slug] = src;
        document.querySelectorAll('[data-ic="' + r.slug + '"]').forEach(function (el) {
          el.innerHTML = imgTag(r, src);
        });
      };
      img.onerror = next;
      img.src = src;
    })();
  }

  host.innerHTML = RULES.map(function (r, i) {
    return '<button class="rule" data-rule="' + i + '" aria-haspopup="dialog">' +
      icon(r) + '<span class="rule-t">' + esc(r.title) + "</span></button>";
  }).join("") +
    '<div class="rule-note"><p class="k">Bear in mind</p>' +
    "<p>These are one person's observations from one city, together with what they have learned from people there, over a limited period. They are not a description of Taiwan. Treat them as a starting point and expect to revise them.</p></div>";
  RULES.forEach(findIcon);

  var current = null;
  function open(i) {
    var r = current = RULES[i];
    if (!dlg || typeof dlg.showModal !== "function") return;
    dlg.querySelector(".rule-dlg-body").innerHTML =
      icon(r) +
      '<p class="rule-n">Rule ' + (i + 1) + " of " + RULES.length + "</p>" +
      '<h4 id="ruleDlgTitle">' + esc(r.title) + "</h4>" +
      '<div class="rule-w">' +
        '<span class="rule-zh zh">' + esc(r.zh) + "</span>" +
        '<span class="rule-rd">' + L.reading(r) + "</span>" +
        '<span class="rule-en">' + esc(r.en) + "</span>" +
        '<span class="rule-b">' +
          '<button class="cx-btn icon" data-rule-play aria-label="Listen to ' + esc(r.zh) + '">' + SPEAKER + "</button>" +
          '<button class="cx-btn" data-rule-write aria-label="Stroke order for ' + esc(r.zh) + '">' + PEN + " Strokes</button>" +
        "</span>" +
      "</div>" +
      "<p>" + esc(r.body) + "</p>";
    dlg.showModal();
  }

  host.addEventListener("click", function (ev) {
    var c = ev.target.closest("[data-rule]");
    if (c) open(Number(c.dataset.rule));
  });

  if (dlg) {
    dlg.addEventListener("click", function (ev) {
      if (ev.target === dlg) {                                  /* backdrop, not padding */
        var b = dlg.getBoundingClientRect();
        if (ev.clientX < b.left || ev.clientX > b.right || ev.clientY < b.top || ev.clientY > b.bottom) dlg.close();
        return;
      }
      if (ev.target.closest("#ruleDlgClose")) { dlg.close(); return; }
      if (ev.target.closest("[data-rule-play]")) { L.stopAudio(); L.play(current); return; }
      if (ev.target.closest("[data-rule-write]")) L.openPad(current);
    });
    dlg.addEventListener("close", L.stopAudio);
  }
})();
