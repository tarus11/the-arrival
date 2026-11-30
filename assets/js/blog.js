/* The Arrival — blog
   Renders SITE_POSTS (posts.js) as a list of posts, and one post at a time.
   Each post has its own link, #blog/<slug>, so it can be shared. */
(function () {
  "use strict";

  var root = document.getElementById("blogRoot");
  if (!root) return;

  var POSTS = (window.SITE_POSTS || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  });

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];
  function niceDate(iso) {
    var p = String(iso).split("-");
    if (p.length !== 3) return iso;
    return Number(p[2]) + " " + MONTHS[Number(p[1]) - 1] + " " + p[0];
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function tags(post) {
    return (post.tags || []).map(function (t) { return '<span class="ptag">' + esc(t) + "</span>"; }).join("");
  }

  /* Post bodies are written by the site author, so simple inline HTML is allowed. */
  function bodyHtml(lines) {
    var out = [], list = null;
    (lines || []).forEach(function (line) {
      if (/^- /.test(line)) {
        if (!list) { list = []; }
        list.push("<li>" + line.slice(2) + "</li>");
        return;
      }
      if (list) { out.push("<ul>" + list.join("") + "</ul>"); list = null; }
      if (/^## /.test(line)) out.push("<h3>" + line.slice(3) + "</h3>");
      else out.push("<p>" + line + "</p>");
    });
    if (list) out.push("<ul>" + list.join("") + "</ul>");
    return out.join("");
  }

  function renderList() {
    if (!POSTS.length) {
      root.innerHTML = '<p class="blog-empty">No posts yet. The first one is on its way.</p>';
      return;
    }
    root.innerHTML = '<div class="posts">' + POSTS.map(function (p) {
      return '<article class="post-card">' +
        '<p class="post-meta"><time datetime="' + esc(p.date) + '">' + niceDate(p.date) + "</time>" + tags(p) + "</p>" +
        '<h3><a href="#blog/' + esc(p.slug) + '">' + esc(p.title) + "</a></h3>" +
        '<p class="post-sum">' + esc(p.summary) + "</p>" +
        '<a class="post-more" href="#blog/' + esc(p.slug) + '">Read the post <span aria-hidden="true">→</span></a>' +
        "</article>";
    }).join("") + "</div>";
  }

  function renderPost(p) {
    var i = POSTS.indexOf(p);
    var newer = POSTS[i - 1], older = POSTS[i + 1];
    root.innerHTML = '<article class="post-view">' +
      '<a class="post-back" href="#blog"><span aria-hidden="true">←</span> All posts</a>' +
      '<p class="post-meta"><time datetime="' + esc(p.date) + '">' + niceDate(p.date) + "</time>" + tags(p) + "</p>" +
      '<h3 class="post-title">' + esc(p.title) + "</h3>" +
      '<div class="body post-body">' + bodyHtml(p.body) + "</div>" +
      ((newer || older) ? '<nav class="post-nav" aria-label="More posts">' +
        (older ? '<a href="#blog/' + esc(older.slug) + '"><span>Older</span>' + esc(older.title) + "</a>" : "<span></span>") +
        (newer ? '<a class="newer" href="#blog/' + esc(newer.slug) + '"><span>Newer</span>' + esc(newer.title) + "</a>" : "") +
        "</nav>" : "") +
      "</article>";
  }

  function route(path) {
    var parts = String(path || "").split("/");
    if (parts[0] !== "blog") return;
    var post = parts[1] && POSTS.filter(function (p) { return p.slug === parts[1]; })[0];
    if (post) {
      renderPost(post);
      document.getElementById("blog").scrollIntoView({ block: "start" });
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      renderList();
    }
  }

  document.addEventListener("sectionchange", function (e) { route(e.detail); });
  route(location.hash.slice(1) || "");
  if (!root.innerHTML) renderList();
})();
