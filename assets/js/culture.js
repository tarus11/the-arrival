/* Culture → Unspoken rules.
   Renders window.SITE_RULES (data.js) as a grid of cards, each a picture
   and a title. Opening a card shows its brief in a dialog.
   Images: assets/images/rules/<slug>.jpg, .webp, .png or .svg, tried in
   that order. Photos fill the frame; .png and .svg are treated as icons and
   shown whole. A rule without a file shows a blank picture area. */
(function () {
  "use strict";
  var host = document.getElementById("rules");
  var dlg = document.getElementById("ruleDlg");
  var RULES = window.SITE_RULES || [];
  if (!host) return;
  var EXT = ["jpg", "webp", "png", "svg"];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* find each rule's picture once; the dialog reuses the result */
  var picSrc = {};
  function imgTag(r, src) {
    return '<img src="' + esc(src) + '" alt="' + esc(r.alt || r.title) + '"' +
      (/\.(png|svg)$/.test(src) ? ' class="ic"' : "") +
      (r.pos ? ' style="object-position:' + esc(r.pos) + '"' : "") + ">";
  }
  function pic(r) {
    return '<span class="rule-ic" data-ic="' + esc(r.slug) + '">' +
      (picSrc[r.slug] ? imgTag(r, picSrc[r.slug]) : "") + "</span>";
  }
  function findPic(r) {
    var i = 0;
    (function next() {
      if (i >= EXT.length) return;
      var src = "assets/images/rules/" + r.slug + "." + EXT[i++];
      var img = new Image();
      img.onload = function () {
        picSrc[r.slug] = src;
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
      pic(r) + '<span class="rule-t">' + esc(r.title) + "</span></button>";
  }).join("") +
    '<div class="rule-note"><p class="k">Bear in mind</p>' +
    "<p>These are one person's observations from one city, together with what they have learned from people there, over a limited period. They are not a description of Taiwan. Treat them as a starting point and expect to revise them.</p></div>";
  RULES.forEach(findPic);

  function open(i) {
    var r = RULES[i];
    if (!dlg || typeof dlg.showModal !== "function") return;
    dlg.querySelector(".rule-dlg-body").innerHTML =
      pic(r) +
      '<p class="rule-n">Rule ' + (i + 1) + " of " + RULES.length + "</p>" +
      '<h4 id="ruleDlgTitle">' + esc(r.title) + "</h4>" +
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
      if (ev.target.closest("#ruleDlgClose")) dlg.close();
    });
  }
})();
