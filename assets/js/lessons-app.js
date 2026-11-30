/* Landing in Taipei — lessons
   Renders SITE_LESSONS: dialogue, word cards, grammar notes, a listening
   check, a real-world task and an "I can" checklist. Audio plays a recording
   when a lesson item has one, and otherwise uses the browser's own Mandarin
   voice. Progress and preferences stay in this browser only. */
(function () {
  "use strict";

  var LESSONS = window.SITE_LESSONS || [];
  var pick = document.getElementById("lessonPick");
  var body = document.getElementById("lessonBody");
  if (!pick || !body || !LESSONS.length) return;

  /* ---------- traditional / simplified ---------- */
  var SIMP = window.SITE_SIMPLIFIED || {};
  var charset = "trad";
  function cv(s) {
    s = String(s);
    if (charset !== "simp") return s;
    return s.replace(/[㐀-鿿]/g, function (c) { return SIMP[c] || c; });
  }

  /* ---------- small helpers ---------- */
  /* Every piece of lesson text passes through esc, so it also applies the
     character set. English text is unaffected. */
  function esc(s) {
    return cv(s).replace(/[&<>"']/g, function (c) {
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
  function reading(item) {
    return '<span class="rd-py">' + esc(item.py) + '</span><span class="rd-zy zh">' + esc(item.zy) + "</span>";
  }
  var PLAY_ICON = '<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" fill="currentColor"/></svg>';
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
    /* Some browsers report no voices until asked twice. Re-check once before judging. */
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

  /* ---------- pinyin / zhuyin switch ---------- */
  var scriptBtns = document.querySelectorAll("[data-rd]");
  function setScript(s) {
    document.body.dataset.script = s;
    scriptBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.rd === s ? "true" : "false"); });
    store("script", s);
  }
  scriptBtns.forEach(function (b) { b.addEventListener("click", function () { setScript(b.dataset.rd); }); });
  setScript(store("script") === "zy" ? "zy" : "py");

  var csBtns = document.querySelectorAll("[data-cs]");
  function setCharset(s, rerender) {
    charset = s;
    document.body.dataset.charset = s;
    csBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.cs === s ? "true" : "false"); });
    store("charset", s);
    if (rerender && active) open(active);
  }
  csBtns.forEach(function (b) { b.addEventListener("click", function () { setCharset(b.dataset.cs, true); }); });
  setCharset(store("charset") === "simp" ? "simp" : "trad", false);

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
        '<span class="lscene">' + esc(l.scene) + "</span>" + state + "</button>";
    }).join("");
  }
  pick.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lesson]");
    if (!b || b.disabled) return;
    var l = LESSONS.filter(function (x) { return x.id === b.dataset.lesson; })[0];
    if (l) { open(l); body.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });

  /* ---------- lesson body ---------- */
  function step(n, title, html, extraClass) {
    return '<section class="lstep' + (extraClass ? " " + extraClass : "") + '">' +
      '<h3><span class="snum">' + n + "</span>" + esc(title) + "</h3>" + html + "</section>";
  }

  function open(l) {
    stopAudio();
    active = l;
    store("lesson", l.id);
    body.classList.remove("hide-en");
    refs = {};
    function ref(key, item) { refs[key] = item; return key; }

    var goals = '<ul class="cando">' + l.cando.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>";

    var dialogue =
      '<div class="dtools">' +
        '<button class="btn" id="playAll">' + PLAY_ICON + " Play conversation</button>" +
        '<button class="btn ghost" id="toggleEn" aria-pressed="false">Hide English</button>' +
      "</div>" +
      '<ol class="dialogue">' + l.dialogue.map(function (d, i) {
        return '<li class="dline who-' + d.who + '" data-line="' + i + '">' +
          '<span class="dwho">' + esc(l.speakers[d.who]) + "</span>" +
          '<div class="dmain">' + playBtn(ref("d" + i, d), d.en) +
            '<div><p class="dzh zh">' + esc(d.zh) + "</p>" +
            '<p class="drd">' + reading(d) + "</p>" +
            '<p class="den">' + esc(d.en) + "</p></div>" +
          "</div></li>";
      }).join("") + "</ol>" +
      (l.tip ? '<div class="note tip"><p><strong>Good to know.</strong> ' + esc(l.tip) + "</p></div>" : "");

    var words = '<div class="words">' + l.words.map(function (w, i) {
      return '<div class="word">' +
        '<p class="wzh zh">' + esc(w.zh) + "</p>" +
        '<p class="wrd">' + reading(w) + "</p>" +
        '<p class="wen">' + esc(w.en) + "</p>" +
        '<div class="wbtns">' +
          '<button class="mini" data-play="' + ref("w" + i, w) + '">' + PLAY_ICON + " Listen</button>" +
          '<button class="mini" data-write="w' + i + '">Write</button>' +
        "</div></div>";
    }).join("") + "</div>";

    var grammar = l.grammar.map(function (g, gi) {
      return '<div class="gpoint"><h4>' + esc(g.title) + "</h4><p>" + esc(g.use) + "</p>" +
        g.examples.map(function (x, xi) {
          return '<div class="ex">' + playBtn(ref("g" + gi + "_" + xi, x), x.en) +
            '<div><p class="exzh zh">' + esc(x.zh) + "</p>" +
            '<p class="exrd">' + reading(x) + "</p>" +
            '<p class="exen">' + esc(x.en) + "</p></div></div>";
        }).join("") + "</div>";
    }).join("");

    var extra = l.extra ? "<p class=\"lintro\">" + esc(l.extra.use) + "</p>" +
      '<div class="chips">' + l.extra.items.map(function (c, i) {
        return '<button class="chip" data-play="' + ref("c" + i, c) + '">' +
          '<span class="zh">' + esc(c.zh) + "</span>" +
          '<span class="chip-rd">' + reading(c) + "</span>" +
          '<span class="chip-en">' + esc(c.en) + "</span></button>";
      }).join("") + "</div>" : "";

    var check = '<p class="lintro">Listen, then pick the meaning. Five words from this lesson, in random order.</p>' +
      '<div class="quiz" id="quiz"><button class="btn" id="quizStart">Start the check</button></div>';

    var task = '<div class="note"><p>' + esc(l.task) + "</p></div>";

    var ticks = store("cando." + l.id) || [];
    var ican = '<p class="lintro">Tick what you can now do without looking. Come back to anything you leave unticked.</p>' +
      '<ul class="ican">' + l.cando.map(function (c, i) {
        var id = "ican-" + l.id + "-" + i;
        return '<li><input type="checkbox" id="' + id + '" data-ican="' + i + '"' +
          (ticks.indexOf(i) > -1 ? " checked" : "") + '><label for="' + id + '">' + esc(c) + "</label></li>";
      }).join("") + "</ul>" +
      '<p class="idone" id="idone"' + (isDone(l) ? "" : " hidden") + '>Lesson ' + l.n + " complete. Do the task above before moving on.</p>";

    var n = 0;
    body.innerHTML =
      '<header class="lhead"><p class="kicker">Lesson ' + l.n + " · about " + l.minutes + " minutes</p>" +
        "<h3>" + esc(l.title) + ' <span class="zh">' + esc(l.zhTitle) + "</span></h3>" +
        '<p class="lscene-big">' + esc(l.scene) + "</p></header>" +
      step(++n, "After this lesson you can", goals) +
      step(++n, "The scene", dialogue) +
      step(++n, "The words", words) +
      step(++n, "How it works", grammar) +
      (l.extra ? step(++n, l.extra.title, extra) : "") +
      step(++n, "Check yourself", check) +
      step(++n, "Try it for real", task) +
      step(++n, "I can…", ican);

    renderPick();
    wire(l);
  }

  /* ---------- behaviour inside a lesson ---------- */
  function wire(l) {
    var playAll = document.getElementById("playAll");
    var playing = false;
    function markLine(i) {
      body.querySelectorAll(".dline").forEach(function (li) {
        li.classList.toggle("speaking", Number(li.dataset.line) === i);
      });
    }
    function stopAll() {
      playing = false; stopAudio(); markLine(-1);
      playAll.innerHTML = PLAY_ICON + " Play conversation";
    }
    playAll.addEventListener("click", function () {
      if (playing) return stopAll();
      playing = true;
      playAll.textContent = "Stop";
      var i = 0;
      (function next() {
        if (!playing) return;
        if (i >= l.dialogue.length) return stopAll();
        markLine(i);
        play(l.dialogue[i], 0.9).then(function () { i++; setTimeout(next, 350); });
      })();
    });

    var toggleEn = document.getElementById("toggleEn");
    toggleEn.addEventListener("click", function () {
      var hide = body.classList.toggle("hide-en");
      toggleEn.setAttribute("aria-pressed", hide ? "true" : "false");
      toggleEn.textContent = hide ? "Show English" : "Hide English";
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

    document.getElementById("quizStart").addEventListener("click", function () { quiz(l); });
  }

  /* one delegated listener for every play and write button in the lesson */
  body.addEventListener("click", function (e) {
    var p = e.target.closest("[data-play]");
    if (p && refs[p.dataset.play]) { stopAudio(); play(refs[p.dataset.play]); return; }
    var w = e.target.closest("[data-write]");
    if (w && refs[w.dataset.write]) openPad(refs[w.dataset.write]);
  });

  /* ---------- listening check ---------- */
  function quiz(l) {
    var host = document.getElementById("quiz");
    var qs = shuffle(l.words).slice(0, Math.min(5, l.words.length));
    var i = 0, score = 0;

    function render() {
      var w = qs[i];
      var others = shuffle(l.words.filter(function (x) { return x !== w; })).slice(0, 3);
      var opts = shuffle(others.concat([w]));
      host.innerHTML =
        '<p class="qcount">Word ' + (i + 1) + " of " + qs.length + "</p>" +
        '<button class="btn ghost qlisten" id="qListen">' + PLAY_ICON + " Listen again</button>" +
        '<div class="qopts">' + opts.map(function (o, oi) {
          return '<button class="qopt" data-o="' + oi + '">' + esc(o.en) + "</button>";
        }).join("") + "</div>" +
        '<p class="qfeed" id="qFeed" aria-live="polite"></p>';
      document.getElementById("qListen").addEventListener("click", function () { stopAudio(); play(w); });
      host.querySelectorAll(".qopt").forEach(function (b) {
        b.addEventListener("click", function () {
          var chosen = opts[Number(b.dataset.o)];
          var right = chosen === w;
          if (right) score++;
          host.querySelectorAll(".qopt").forEach(function (x) {
            x.disabled = true;
            if (opts[Number(x.dataset.o)] === w) x.classList.add("right");
          });
          if (!right) b.classList.add("wrong");
          var feed = document.getElementById("qFeed");
          feed.innerHTML = (right ? "Right. " : "Not quite. ") +
            '<span class="zh">' + esc(w.zh) + "</span> " + reading(w) + " means <strong>" + esc(w.en) + "</strong>." +
            ' <button class="btn" id="qNext">' + (i + 1 < qs.length ? "Next word" : "See result") + "</button>";
          document.getElementById("qNext").addEventListener("click", function () {
            i++;
            if (i < qs.length) render(); else finish();
          });
        });
      });
      stopAudio();
      play(w);
    }
    function finish() {
      host.innerHTML = '<p class="qscore">' + score + " of " + qs.length + " right.</p>" +
        "<p>" + (score === qs.length ? "Every one. Move on to the task."
          : "Replay the words you missed in step 3, then try again.") + "</p>" +
        '<button class="btn ghost" id="qAgain">Try again</button>';
      document.getElementById("qAgain").addEventListener("click", function () { quiz(l); });
    }
    render();
  }

  /* ---------- writing pad ---------- */
  var pad = document.getElementById("writepad");
  var padWriter = null;
  var padChar = null;
  document.addEventListener("themechange", function () {
    if (pad && pad.open && padChar) {
      loadChar(padChar, pad.querySelector('.pad-tabs .ch[aria-pressed="true"]'));
    }
  });

  function openPad(word) {
    if (!pad || typeof pad.showModal !== "function") return;
    var chars = Array.from(cv(word.zh)).filter(function (c) { return /[㐀-鿿]/.test(c); });
    pad.querySelector(".pad-word").innerHTML = '<span class="zh">' + esc(word.zh) + "</span> " + reading(word) +
      ' <span class="pad-en">' + esc(word.en) + "</span>";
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

  function loadChar(ch, btn) {
    var host = document.getElementById("padWriter");
    pad.querySelectorAll(".pad-tabs .ch").forEach(function (x) {
      x.setAttribute("aria-pressed", x === btn ? "true" : "false");
    });
    host.innerHTML = "";
    padWriter = null;
    if (typeof HanziWriter === "undefined") {
      host.innerHTML = '<p class="fallback">Stroke data could not load. Check your connection and reload.</p>';
      return;
    }
    var c = window.litWriterColors ? window.litWriterColors() : {};
    padChar = ch;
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

  /* stop any audio when the learner leaves the Lessons section */
  window.addEventListener("hashchange", stopAudio);
  document.addEventListener("click", function (e) { if (e.target.closest("[data-go]")) stopAudio(); });

  /* ---------- start ---------- */
  var saved = store("lesson");
  var first = LESSONS.filter(function (l) { return l.ready && l.id === saved; })[0] ||
              LESSONS.filter(function (l) { return l.ready; })[0];
  if (first) open(first); else renderPick();
})();
