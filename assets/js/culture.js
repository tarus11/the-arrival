/* Culture → Unspoken rules.
   Renders window.SITE_RULES (data.js) as an icon grid: each card is the
   rule's icon (assets/images/rules/<slug>-icon.png) above its title.
   Opening a card shows a dialog with the rule's photo
   (assets/images/rules/<slug>.jpg) if there is one, otherwise the icon,
   followed by the title and brief. */
(function () {
  "use strict";
  var host = document.getElementById("rules");
  var dlg = document.getElementById("ruleDlg");
  var RULES = window.SITE_RULES || [];
  if (!host) return;
  var DIR = "assets/images/rules/";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function iconTag(r) {
    return '<img class="rule-icon" src="' + DIR + esc(r.slug) + '-icon.png" alt="" width="60" height="60">';
  }

  /* which rules have a photo; checked once, used by the dialog */
  var hasPhoto = {};
  RULES.forEach(function (r) {
    var img = new Image();
    img.onload = function () { hasPhoto[r.slug] = true; };
    img.src = DIR + r.slug + ".jpg";
  });

  host.innerHTML = RULES.map(function (r, i) {
    return '<button class="rule" data-rule="' + i + '" aria-haspopup="dialog">' +
      iconTag(r) + '<span class="rule-t">' + esc(r.title) + "</span></button>";
  }).join("") +
    '<div class="rule-note"><p class="k">Bear in mind</p>' +
    "<p>These are one person's observations from one city, together with what they have learned from people there, over a limited period. They are not a description of Taiwan. Treat them as a starting point and expect to revise them.</p></div>";

  function open(i) {
    var r = RULES[i];
    if (!dlg || typeof dlg.showModal !== "function") return;
    var top = hasPhoto[r.slug]
      ? '<img class="rule-photo" src="' + DIR + esc(r.slug) + '.jpg" alt="' + esc(r.alt || r.title) + '"' +
          (r.pos ? ' style="object-position:' + esc(r.pos) + '"' : "") + ">"
      : iconTag(r);
    dlg.querySelector(".rule-dlg-body").innerHTML =
      top + '<h4 id="ruleDlgTitle">' + esc(r.title) + "</h4>" + "<p>" + esc(r.body) + "</p>";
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
