/* The Arrival — lessons
   Renders SITE_LESSONS in the structure of a Chinese textbook lesson:
   objectives, two parts (dialogue + vocabulary list each), names, grammar
   (function, structures, usage), a culture note, tasks, practice and a
   self-check. Every Chinese line shows traditional characters, bopomofo,
   pinyin and English. Audio plays a recording when an item has one, and
   otherwise the browser's own Mandarin voice. Progress stays in this browser. */
(function () {
  "use strict";

  var LESSONS = window.SITE_LESSONS || [];
  var POS = window.SITE_POS || {};
  var pick = document.getElementById("lessonPick");
  var body = document.getElementById("lessonBody");
  if (!pick || !body || !LESSONS.length) return;

  /* ---------- small helpers ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function store(key, val) {
    try {
      if (arguments.length > 1) { localStorage.setItem("lit." + key, JSON.stringify(val)); return val; }
      var raw = localStorage.getItem("lit." + key);
      return raw === null ? null : JSON.parse(raw);
    } catch (e) { return null; }
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  /* Tone of the first syllable, read from the bopomofo: 1–4, or 0 for neutral. */
  function tone(zy) {
    var first = String(zy || "").trim().split(/\s+/)[0] || "";
    if (first.charAt(0) === "˙") return 0;
    if (first.indexOf("ˊ") > -1) return 2;
    if (first.indexOf("ˇ") > -1) return 3;
    if (first.indexOf("ˋ") > -1) return 4;
    return 1;
  }
  /* Both readings, inline: bopomofo then pinyin. */
  function reading(item) {
    return '<span class="rd zh">' + esc(item.zy) + '</span> <span class="rdp">' + esc(item.py || "") + "</span>";
  }
  /* The words a Practice set uses. part is 0 or 1; leave it out for the whole lesson.
     Each part's vocabulary list, plus its "more words" list, each word once. */
  function practicePool(l, part) {
    var parts = part === undefined ? l.parts : [l.parts[part]];
    var seen = {}, out = [];
    parts.forEach(function (p) {
      p.vocab.concat(p.more ? p.more.items : []).forEach(function (w) {
        if (!seen[w.zh]) { seen[w.zh] = 1; out.push(w); }
      });
    });
    return out;
  }
  var PLAY_ICON = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>';
  var SPEAKER = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var PEN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  function playBtn(ref, label) {
    return '<button class="play" data-play="' + ref + '" aria-label="Listen: ' + esc(label) + '">' + PLAY_ICON + "</button>";
  }

  /* ---------- speech ---------- */
  var synth = window.speechSynthesis || null;
  var voice = null;
  var voiceNote = document.getElementById("voiceNote");

  function chooseVoice() {
    if (!synth) return null;
    var best = null, bestScore = 0;
    synth.getVoices().forEach(function (v) {
      var lang = (v.lang || "").toLowerCase().replace("_", "-");
      var name = (v.name || "").toLowerCase();
      /* Cantonese voices read the same characters with different sounds. Skip them. */
      if (/^zh-hk|^yue|cantonese|粵/.test(lang + " " + name)) return;
      var score = 0;
      if (/^zh-tw|^cmn-hant/.test(lang) || /taiwan|臺灣|台灣/.test(name)) score = 3;
      else if (/^zh|^cmn/.test(lang)) score = 2;
      if (score && v.localService) score += 0.5;
      if (score > bestScore) { best = v; bestScore = score; }
    });
    return best;
  }
  function refreshVoice() {
    voice = chooseVoice();
    if (voiceNote) voiceNote.hidden = !!voice;
  }
  if (synth) {
    refreshVoice();
    if ("onvoiceschanged" in synth) synth.addEventListener("voiceschanged", refreshVoice);
    setTimeout(refreshVoice, 1500);
  } else if (voiceNote) {
    voiceNote.hidden = false;
  }

  var current = null;
  function stopAudio() {
    if (current) { current.onended = null; current.pause(); current = null; }
    if (synth) synth.cancel();
  }
  function speak(text, rate) {
    return new Promise(function (resolve) {
      if (!synth) return resolve();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang : "zh-TW";
      if (voice) u.voice = voice;
      u.rate = rate || 0.85;
      u.onend = u.onerror = function () { resolve(); };
      synth.speak(u);
    });
  }
  /* Plays one item. Resolves when it finishes, so a dialogue can play in sequence. */
  function play(item, rate) {
    if (!item.audio) return speak(item.zh, rate);
    return new Promise(function (resolve) {
      var a = new Audio(item.audio);
      if (rate && rate < 0.8) a.playbackRate = 0.75;
      current = a;
      var fellBack = false;
      function fallback() {
        if (fellBack) return; fellBack = true;
        speak(item.zh, rate).then(resolve);
      }
      a.onended = function () { resolve(); };
      a.onerror = fallback;
      var p = a.play();
      if (p && p.catch) p.catch(fallback);
    });
  }

  /* ---------- lesson picker ---------- */
  var active = null;
  var refs = {};

  function isDone(lesson) {
    var ticks = store("cando." + lesson.id) || [];
    return lesson.cando && lesson.cando.length > 0 && ticks.length === lesson.cando.length;
  }

  function renderPick() {
    pick.innerHTML = LESSONS.map(function (l) {
      var state = !l.ready ? '<span class="lstate">Coming soon</span>'
        : isDone(l) ? '<span class="lstate done">Done</span>' : "";
      return '<button class="lcard" data-lesson="' + esc(l.id) + '"' +
        (l.ready ? "" : " disabled") +
        ' aria-pressed="' + (active && active.id === l.id ? "true" : "false") + '">' +
        '<span class="lnum">Lesson ' + l.n + "</span>" +
        '<span class="ltitle">' + esc(l.title) + ' <span class="zh">' + esc(l.zhTitle) + "</span></span>" +
        '<span class="lscene">' + l.parts.map(function (p, i) {
          return "L" + l.n + "." + (i + 1) + " " + esc(p.title);
        }).join(" · ") + "</span>" + state + "</button>";
    }).join("");
  }
  pick.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lesson]");
    if (!b || b.disabled) return;
    var l = LESSONS.filter(function (x) { return x.id === b.dataset.lesson; })[0];
    if (l) { open(l); body.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  /* ---------- building blocks ---------- */
  var ZH_PART = ["一", "二"];

  function section(id, title, zhTitle, html, cls) {
    return '<section class="lsec' + (cls ? " " + cls : "") + '"' + (id ? ' id="' + id + '"' : "") + ">" +
      '<h3 class="lsec-h">' + esc(title) + (zhTitle ? ' <span class="zh">' + esc(zhTitle) + "</span>" : "") + "</h3>" +
      html + "</section>";
  }

  /* A word table: #, traditional, bopomofo, pinyin, part of speech, English, listen and strokes. */
  function wordTable(items, prefix, opts) {
    opts = opts || {};
    var rows = items.map(function (w, i) {
      var t = tone(w.zy);
      var key = prefix + i;
      refs[key] = w;
      return "<tr>" +
        (opts.numbered ? '<td class="vt-n">' + (i + 1) + "</td>" : "") +
        '<td class="vt-zh zh">' + esc(w.zh) + "</td>" +
        '<td class="vt-zy zh t' + t + '">' + esc(w.zy) + "</td>" +
        '<td class="vt-py t' + t + '">' + esc(w.py) + "</td>" +
        (opts.pos ? '<td class="vt-pos"><abbr title="' + esc(POS[w.pos] || "") + '">' + esc(w.pos || "") + "</abbr></td>" : "") +
        '<td class="vt-en">' + esc(w.en) + "</td>" +
        '<td class="vt-act"><button class="vt-btn" data-play="' + key + '" aria-label="Listen: ' + esc(w.zh) + '">' + SPEAKER + "</button>" +
          '<button class="vt-btn" data-write="' + key + '" aria-label="Stroke order: ' + esc(w.zh) + '">' + PEN + '<span class="vt-btn-l">Strokes</span></button></td>' +
        "</tr>";
    }).join("");
    return '<div class="scroller vt-wrap"><table class="vt">' +
      "<thead><tr>" + (opts.numbered ? "<th>#</th>" : "") +
      "<th>Traditional</th><th>Bopomofo</th><th>Pinyin</th>" + (opts.pos ? "<th>Part of speech</th>" : "") +
      "<th>English</th><th><span class=\"sr-only\">Listen and strokes</span></th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>";
  }

  /* One Chinese line with both readings and English. */
  function line(item, ref, cls) {
    return '<div class="cl ' + (cls || "") + '">' + playBtn(ref, item.en) +
      '<div><p class="cl-zh zh">' + esc(item.zh) + "</p>" +
      '<p class="cl-zy zh">' + esc(item.zy) + "</p>" +
      '<p class="cl-py">' + esc(item.py) + "</p>" +
      '<p class="cl-en">' + esc(item.en) + "</p></div></div>";
  }

  function partHtml(l, p, pi) {
    var tag = "L" + l.n + "." + (pi + 1);
    var dlg = '<div class="dtools">' +
        '<button class="btn" data-playall="' + pi + '">' + PLAY_ICON + " Play the dialogue</button>" +
        '<button class="btn ghost" data-hide-en="' + pi + '" aria-pressed="false">Hide English</button>' +
      "</div>" +
      '<ol class="dialogue">' + p.dialogue.map(function (d, i) {
        var key = "d" + pi + "_" + i;
        refs[key] = d;
        return '<li class="dline who-' + d.who + '" data-line="' + i + '">' +
          '<span class="dwho">' + esc(p.speakers[d.who]) + "</span>" + line(d, key) + "</li>";
      }).join("") + "</ol>";

    var vocab = '<p class="lintro">' + p.vocab.length + " words. Tap 🔊 to listen and Strokes for the stroke order. Part-of-speech labels are explained under Grammar.</p>" +
      wordTable(p.vocab, "v" + pi + "_", { numbered: true, pos: true });
    var names = p.names && p.names.length
      ? '<h4 class="lsub">Names <span class="zh">專有名詞</span></h4>' + wordTable(p.names, "n" + pi + "_", {}) : "";
    var more = p.more
      ? '<h4 class="lsub">' + esc(p.more.title) + "</h4><p class=\"lintro\">" + esc(p.more.use) + "</p>" + wordTable(p.more.items, "m" + pi + "_", {}) : "";

    return '<section class="lpart" id="part-' + l.id + "-" + pi + '">' +
      '<header class="lpart-h"><span class="lpart-tag">' + tag + "</span>" +
        '<h3>Part ' + (pi + 1) + ": " + esc(p.title) + ' <span class="zh">' + esc(p.zhTitle) + "</span></h3>" +
        '<p class="lscene-big">' + esc(p.scene) + "</p></header>" +
      section(null, "Dialogue " + (pi + 1), "對話" + ZH_PART[pi], dlg, "dsec-" + pi) +
      section(null, "Vocabulary " + (pi === 0 ? "I" : "II"), "生詞" + ZH_PART[pi], vocab + names + more) +
      "</section>";
  }

  function grammarHtml(l) {
    var legend = '<details class="poskey"><summary>Part-of-speech labels</summary><dl>' +
      Object.keys(POS).map(function (k) { return "<dt>" + esc(k) + "</dt><dd>" + esc(POS[k]) + "</dd>"; }).join("") +
      "</dl></details>";
    return l.grammar.map(function (g, gi) {
      return '<article class="gpoint"><h4><span class="gnum">' + (gi + 1) + "</span>" + esc(g.title) + "</h4>" +
        '<p class="glab">Function</p><p class="gtext">' + esc(g.fn) + "</p>" +
        '<p class="glab">Structures</p>' +
        g.structures.map(function (s, si) {
          var key = "g" + gi + "_" + si;
          refs[key] = s;
          return '<div class="gstruct"><span class="gtag">' + esc(s.label) + "</span>" + line(s, key) + "</div>";
        }).join("") +
        '<p class="glab">Usage</p><p class="gtext">' + esc(g.usage) + "</p></article>";
    }).join("") + legend;
  }

  /* ---------- the lesson page ---------- */
  function open(l) {
    stopAudio();
    active = l;
    store("lesson", l.id);
    refs = {};

    var goals = '<ul class="cando">' + l.cando.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";

    var jump = '<nav class="ljump" aria-label="In this lesson">' +
      l.parts.map(function (p, i) {
        return '<a href="#part-' + l.id + "-" + i + '" data-jump>L' + l.n + "." + (i + 1) + " " + esc(p.title) + "</a>";
      }).join("") +
      '<a href="#lsec-grammar-' + l.id + '" data-jump>Grammar</a><a href="#lsec-ican-' + l.id + '" data-jump>Self-check</a></nav>';

    var culture = '<div class="note tip"><p><strong>' + esc(l.culture.title) + ".</strong> " + esc(l.culture.body) + "</p></div>";

    var tasks = '<div class="tasks">' + l.tasks.map(function (t) {
      return '<div class="task"><p class="task-k">' + esc(t.kind) + "</p><p>" + esc(t.text) + "</p></div>";
    }).join("") + "</div>";

    var practise = '<div class="pcta">' +
        '<div><p class="pcta-t">Practise the words</p>' +
        '<p class="pcta-s">Character recognition, listening, and a match-all test for each part.</p></div>' +
        '<div class="pcta-b">' + l.parts.map(function (p, i) {
          return '<button class="btn' + (i ? " ghost" : "") + '" data-practice="' + esc(l.id) + ":" + i + '">Practise L' + l.n + "." + (i + 1) +
            " (" + practicePool(l, i).length + ")</button>";
        }).join("") + "</div>" +
      "</div>";

    var ticks = store("cando." + l.id) || [];
    var ican = '<p class="lintro">Tick what you can now do without looking. Come back to anything you leave unticked.</p>' +
      '<ul class="ican">' + l.cando.map(function (c, i) {
        var id = "ican-" + l.id + "-" + i;
        return '<li><input type="checkbox" id="' + id + '" data-ican="' + i + '"' +
          (ticks.indexOf(i) > -1 ? " checked" : "") + '><label for="' + id + '">' + esc(c) + "</label></li>";
      }).join("") + "</ul>" +
      '<p class="idone" id="idone"' + (isDone(l) ? "" : " hidden") + '>Lesson ' + l.n + " complete. Do the tasks above before moving on.</p>";

    body.innerHTML =
      '<header class="lhead"><p class="kicker">Lesson ' + l.n + " · about " + l.minutes + " minutes</p>" +
        "<h3>" + esc(l.title) + ' <span class="zh">' + esc(l.zhTitle) + "</span></h3>" + jump + "</header>" +
      section(null, "Learning objectives", "學習目標", goals) +
      l.parts.map(function (p, i) { return partHtml(l, p, i); }).join("") +
      section("lsec-grammar-" + l.id, "Grammar", "語法", grammarHtml(l)) +
      section(null, "Bits of culture", "文化", culture) +
      section(null, "Tasks", "活動", tasks) +
      section(null, "Practice", "練習", practise) +
      section("lsec-ican-" + l.id, "Self-check", "自我評量", ican);

    renderPick();
    wire(l);
  }

  /* ---------- behaviour inside a lesson ---------- */
  function wire(l) {
    var playing = null;
    function markLine(pi, i) {
      body.querySelectorAll(".dline").forEach(function (li) {
        var inPart = li.closest(".lpart") === body.querySelectorAll(".lpart")[pi];
        li.classList.toggle("speaking", inPart && Number(li.dataset.line) === i);
      });
    }
    function stopAll() {
      if (playing) {
        var b = body.querySelector('[data-playall="' + playing.pi + '"]');
        if (b) b.innerHTML = PLAY_ICON + " Play the dialogue";
      }
      playing = null; stopAudio(); markLine(-1, -1);
    }
    body.querySelectorAll("[data-playall]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pi = Number(btn.dataset.playall);
        var wasThis = playing && playing.pi === pi;
        stopAll();
        if (wasThis) return;
        var me = playing = { pi: pi };
        btn.textContent = "Stop";
        var lines = l.parts[pi].dialogue, i = 0;
        (function next() {
          if (playing !== me) return;
          if (i >= lines.length) return stopAll();
          markLine(pi, i);
          play(lines[i], 0.9).then(function () { i++; setTimeout(next, 350); });
        })();
      });
    });

    body.querySelectorAll("[data-hide-en]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var sec = btn.closest(".lsec");
        var hide = sec.classList.toggle("hide-en");
        btn.setAttribute("aria-pressed", hide ? "true" : "false");
        btn.textContent = hide ? "Show English" : "Hide English";
      });
    });

    body.querySelectorAll("[data-ican]").forEach(function (box) {
      box.addEventListener("change", function () {
        var t = [];
        body.querySelectorAll("[data-ican]").forEach(function (b) { if (b.checked) t.push(Number(b.dataset.ican)); });
        store("cando." + l.id, t);
        document.getElementById("idone").hidden = !isDone(l);
        renderPick();
      });
    });
  }

  /* one delegated listener for every play, write, practice and jump link in the lesson */
  body.addEventListener("click", function (e) {
    var p = e.target.closest("[data-play]");
    if (p && refs[p.dataset.play]) { stopAudio(); play(refs[p.dataset.play]); return; }
    var w = e.target.closest("[data-write]");
    if (w && refs[w.dataset.write]) { openPad(refs[w.dataset.write]); return; }
    var pr = e.target.closest("[data-practice]");
    if (pr) { document.dispatchEvent(new CustomEvent("practiceopen", { detail: pr.dataset.practice })); return; }
    var j = e.target.closest("[data-jump]");
    if (j) {
      /* in-page jumps must not change the #lessons address, or the section would close */
      e.preventDefault();
      var target = document.getElementById(j.getAttribute("href").slice(1));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  /* ---------- writing pad ---------- */
  var pad = document.getElementById("writepad");
  var padWriter = null;
  var padChar = null;
  var SVGNS = "http://www.w3.org/2000/svg";
  document.addEventListener("themechange", function () {
    if (pad && pad.open && padChar) {
      loadChar(padChar, pad.querySelector('.pad-tabs .ch[aria-pressed="true"]'));
    }
  });

  function openPad(word) {
    if (!pad || typeof pad.showModal !== "function") return;
    var chars = Array.from(word.zh).filter(function (c) { return /[㐀-鿿]/.test(c); });
    var t = tone(word.zy);
    pad.querySelector(".pad-word").innerHTML = '<span class="pad-zh zh">' + esc(word.zh) + "</span>" +
      '<span class="pad-rd"><span class="rd zh t' + t + '">' + esc(word.zy) + '</span><span class="rdp t' + t + '">' + esc(word.py || "") + "</span></span>" +
      '<span class="pad-en">' + esc(word.en) + "</span>";
    var tabs = pad.querySelector(".pad-tabs");
    tabs.innerHTML = chars.map(function (c, i) {
      return '<button class="ch" data-ci="' + i + '" aria-pressed="false" aria-label="Write ' + c + '">' + c + "</button>";
    }).join("");
    tabs.hidden = chars.length < 2;
    tabs.querySelectorAll(".ch").forEach(function (b) {
      b.addEventListener("click", function () { loadChar(chars[Number(b.dataset.ci)], b); });
    });
    pad.showModal();
    loadChar(chars[0], tabs.querySelector(".ch"));
  }

  /* One small box per stroke, each showing the strokes so far, the newest highlighted. */
  function drawSteps(ch) {
    var host = pad.querySelector(".pad-steps");
    host.innerHTML = "";
    if (typeof HanziWriter === "undefined" || !HanziWriter.loadCharacterData) return;
    HanziWriter.loadCharacterData(ch).then(function (data) {
      if (padChar !== ch) return;
      var size = 46, tr = HanziWriter.getScalingTransform(size, size, 3);
      var c = window.litWriterColors ? window.litWriterColors() : { strokeColor: "#15201C", radicalColor: "#1E6B52", outlineColor: "#DDE2DC" };
      host.innerHTML = '<p class="pad-count">' + data.strokes.length + " strokes</p>";
      var row = document.createElement("div");
      row.className = "pad-step-row";
      data.strokes.forEach(function (_, i) {
        var box = document.createElement("div");
        box.className = "pad-step";
        var svg = document.createElementNS(SVGNS, "svg");
        svg.setAttribute("width", size); svg.setAttribute("height", size);
        svg.setAttribute("aria-hidden", "true");
        var g = document.createElementNS(SVGNS, "g");
        g.setAttribute("transform", tr.transform);
        data.strokes.forEach(function (d, j) {
          var path = document.createElementNS(SVGNS, "path");
          path.setAttribute("d", d);
          path.setAttribute("fill", j < i ? c.strokeColor : j === i ? c.radicalColor : c.outlineColor);
          g.appendChild(path);
        });
        svg.appendChild(g);
        box.appendChild(svg);
        var n = document.createElement("span");
        n.textContent = i + 1;
        box.appendChild(n);
        row.appendChild(box);
      });
      host.appendChild(row);
    }).catch(function () { host.innerHTML = ""; });
  }

  function loadChar(ch, btn) {
    var host = document.getElementById("padWriter");
    pad.querySelectorAll(".pad-tabs .ch").forEach(function (x) {
      x.setAttribute("aria-pressed", x === btn ? "true" : "false");
    });
    host.innerHTML = "";
    padWriter = null;
    padChar = ch;
    if (typeof HanziWriter === "undefined") {
      host.innerHTML = '<p class="fallback">Stroke data could not load. Check your connection and reload.</p>';
      pad.querySelector(".pad-steps").innerHTML = "";
      return;
    }
    drawSteps(ch);
    var c = window.litWriterColors ? window.litWriterColors() : {};
    padWriter = HanziWriter.create("padWriter", ch, {
      width: 200, height: 200, padding: 5,
      strokeColor: c.strokeColor || "#15201C", radicalColor: c.radicalColor || "#1E6B52",
      outlineColor: c.outlineColor || "#DDE2DC", drawingColor: c.drawingColor || "#1E6B52",
      showOutline: true, strokeAnimationSpeed: 1, delayBetweenStrokes: 170,
      onLoadCharDataError: function () {
        host.innerHTML = '<p class="fallback">No stroke data available for ' + esc(ch) + ".</p>";
      }
    });
    padWriter.animateCharacter();
  }

  if (pad) {
    pad.querySelector("#padAnim").addEventListener("click", function () { if (padWriter) padWriter.animateCharacter(); });
    pad.querySelector("#padQuiz").addEventListener("click", function () { if (padWriter) padWriter.quiz({ showHintAfterMisses: 2 }); });
    pad.querySelector("#padClose").addEventListener("click", function () { pad.close(); });
    pad.addEventListener("click", function (e) { if (e.target === pad) pad.close(); });
  }

  /* Shared with practice.js and characters.js. */
  window.litLessons = {
    lessons: LESSONS, pool: practicePool, esc: esc, reading: reading, tone: tone,
    shuffle: shuffle, store: store, play: play, stopAudio: stopAudio, openPad: openPad, PLAY_ICON: PLAY_ICON
  };

  /* stop any audio when the learner leaves the Lessons section */
  window.addEventListener("hashchange", stopAudio);
  document.addEventListener("click", function (e) { if (e.target.closest("[data-go]")) stopAudio(); });

  /* ---------- start ---------- */
  var saved = store("lesson");
  var first = LESSONS.filter(function (l) { return l.ready && l.id === saved; })[0] ||
              LESSONS.filter(function (l) { return l.ready; })[0];
  if (first) open(first); else renderPick();
})();
