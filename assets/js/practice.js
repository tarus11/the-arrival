/* The Arrival — practice
   The Practice tab of the Lessons section. Three exercise sets over the
   words of each lesson part (L1.1, L1.2 … L5.2):
     1. Character recognition  (character → meaning, meaning → character,
                                character → pinyin, character → bopomofo)
     2. Listening              (hear a word, pick its characters)
     3. Match all              (every word on the board; Practice plays each
                                once with feedback, Test plays each twice and
                                gives no feedback until the end)
   Builds on lessons-app.js for audio, readings and the writing pad. */
(function () {
  "use strict";

  var L = window.litLessons;
  var view = document.getElementById("practiceView");
  var learnView = document.getElementById("learnView");
  var card = document.getElementById("pCard");
  if (!L || !view || !card) return;

  var esc = L.esc, reading = L.reading, shuffle = L.shuffle, store = L.store;
  var LESSONS = L.lessons.filter(function (l) { return l.ready; });
  var SPEAKER = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  var PEN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';

  var SETS = [
    { id: "recog", label: "Set 1: Character recognition", short: "Character recognition" },
    { id: "listen", label: "Set 2: Listening", short: "Listening" },
    { id: "match", label: "Set 3: Match all", short: "Match all" }
  ];
  function modesFor(set) {
    if (set === "recog") return [
      { id: "c2m", label: "Character → Meaning" },
      { id: "m2c", label: "Meaning → Character" },
      { id: "c2py", label: "Character → Pinyin" },
      { id: "c2zy", label: "Character → Bopomofo" }
    ];
    if (set === "match") return [
      { id: "practice", label: "Practice" },
      { id: "test", label: "Test" }
    ];
    return [];
  }

  /* ---------- units: one per lesson part, keyed "lessonId:partIndex" ---------- */
  var UNITS = [];
  LESSONS.forEach(function (l) {
    l.parts.forEach(function (p, i) {
      UNITS.push({ key: l.id + ":" + i, l: l, i: i, p: p, tag: "L" + l.n + "." + (i + 1) });
    });
  });
  function unitFor(k) {
    return UNITS.filter(function (u) { return u.key === k; })[0] ||
      UNITS.filter(function (u) { return u.l.id === k; })[0] || UNITS[0];
  }

  /* ---------- state ---------- */
  var saved = store("practice") || {};
  var state = {
    lesson: unitFor(saved.lesson).key,
    set: SETS.some(function (s) { return s.id === saved.set; }) ? saved.set : "recog",
    mode: saved.mode || null
  };
  function fixMode() {
    var m = modesFor(state.set);
    if (!m.length) { state.mode = null; return; }
    if (!m.some(function (x) { return x.id === state.mode; })) state.mode = m[0].id;
  }
  fixMode();
  function save() { store("practice", { lesson: state.lesson, set: state.set, mode: state.mode }); }

  function unit() { return unitFor(state.lesson); }
  function lesson() { return unit().l; }
  function pool() { var u = unit(); return L.pool(u.l, u.i); }

  /* A run: the words in play order, plus answers so far. */
  var run = null;
  var timer = null;
  var token = 0; /* bumps on every new question, so stale audio callbacks do nothing */

  function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } }

  /* ---------- controls: lesson, set, mode ---------- */
  function chip(attr, value, label, on, cls, title) {
    return '<button class="pchip' + (cls ? " " + cls : "") + '" data-' + attr + '="' + value + '" aria-pressed="' + on + '"' +
      (title ? ' title="' + esc(title) + '"' : "") + ">" + label + "</button>";
  }
  function renderControls() {
    var u = unit(), l = u.l;
    var n = pool().length;
    var sub = {
      recog: n + " words. Four options, one correct.",
      listen: n + " words. Listen, then pick the characters. Four options, one correct.",
      match: n + " words on the board. Every word is used once."
    }[state.set];
    document.getElementById("pSub").innerHTML = "Lesson " + u.tag.slice(1) + " · " + esc(l.title) + " · " +
      esc(u.p.title) + ' <span class="zh">' + esc(u.p.zhTitle) + "</span> · " + sub;
    document.getElementById("pLessons").innerHTML = UNITS.map(function (x) {
      return chip("plesson", x.key, x.tag, x.key === u.key, "solid", "Lesson " + x.l.n + ", part " + (x.i + 1) + ": " + x.p.title);
    }).join("");
    document.getElementById("pSets").innerHTML = SETS.map(function (s) {
      return chip("pset", s.id, s.label, s.id === state.set, "solid");
    }).join("");
    var modes = modesFor(state.set);
    var mrow = document.getElementById("pModes");
    mrow.hidden = !modes.length;
    mrow.innerHTML = modes.map(function (m) {
      return chip("pmode", m.id, esc(m.label), m.id === state.mode, "soft");
    }).join("");
  }

  view.addEventListener("click", function (e) {
    var b = e.target.closest("[data-plesson],[data-pset],[data-pmode]");
    if (!b) return;
    if (b.dataset.plesson) state.lesson = b.dataset.plesson;
    if (b.dataset.pset) { state.set = b.dataset.pset; fixMode(); }
    if (b.dataset.pmode) state.mode = b.dataset.pmode;
    save();
    start();
  });

  /* ---------- runs ---------- */
  function start(only) {
    clearTimer();
    L.stopAudio();
    renderControls();
    var words = only || pool();
    run = {
      words: shuffle(words),
      all: pool(),
      i: 0, score: 0, missed: [], log: [],
      partial: !!only,
      started: state.set !== "match",
      q: null
    };
    if (state.set === "match") renderMatch(false);
    else { newQuestion(); renderQuestion(true); }
  }

  function head(label, extra) {
    var pct = Math.round((run.i / run.words.length) * 100);
    return '<div class="phead-row"><span>' + unit().tag + " · " + label + (extra ? " · " + extra : "") + "</span>" +
      "<span>Word " + Math.min(run.i + 1, run.words.length) + " of " + run.words.length + "</span></div>" +
      '<div class="pbar" role="progressbar" aria-valuemin="0" aria-valuemax="' + run.words.length +
      '" aria-valuenow="' + run.i + '"><span style="width:' + pct + '%"></span></div>';
  }

  /* ---------- sets 1 and 2: four options ---------- */
  function key(w, kind) {
    if (kind === "en") return w.en;
    if (kind === "zh") return w.zh;
    if (kind === "py") return w.py;
    return w.zy;
  }
  function answerKind() {
    if (state.set === "listen") return "zh";
    return { c2m: "en", m2c: "zh", c2py: "py", c2zy: "zy" }[state.mode];
  }
  function newQuestion() {
    var w = run.words[run.i];
    var kind = answerKind();
    /* three distractors whose answer text differs from the right one and from each other */
    var used = {}; used[key(w, kind)] = 1;
    var others = shuffle(run.all.filter(function (x) { return x !== w; })).filter(function (x) {
      var k = key(x, kind);
      if (used[k]) return false;
      used[k] = 1; return true;
    }).slice(0, 3);
    run.q = { w: w, opts: shuffle(others.concat([w])), chosen: null };
  }

  function renderQuestion(autoplay) {
    clearTimer();
    token++;
    var q = run.q, w = q.w, kind = answerKind(), answered = q.chosen !== null;
    var listen = state.set === "listen";
    var label = listen ? "Listening" : "Character recognition";
    var ask = listen ? "Listen, then pick the matching characters"
      : { c2m: "Choose the meaning", m2c: "Choose the characters", c2py: "Choose the pinyin", c2zy: "Choose the bopomofo" }[state.mode];

    var prompt;
    if (listen) {
      prompt = '<button class="btn pplay" data-act="play">' + SPEAKER + " Play the word</button>";
    } else if (state.mode === "m2c") {
      prompt = '<p class="pbig-en">' + esc(w.en) + "</p>";
    } else {
      prompt = '<p class="pbig zh">' + esc(w.zh) + "</p>";
    }
    /* Tools that would give the answer away stay locked until it is given. */
    var soundGivesAway = !listen && (state.mode === "c2py" || state.mode === "c2zy");
    var writeGivesAway = listen || state.mode === "m2c";
    var tools = '<div class="ptools">' +
      (listen ? "" : '<button class="ptool" data-act="play"' + (soundGivesAway && !answered ? " disabled" : "") + ">" + SPEAKER + " Listen</button>") +
      '<button class="ptool" data-act="slow"' + (soundGivesAway && !answered ? " disabled" : "") + ">Slow</button>" +
      '<button class="ptool" data-act="write"' + (writeGivesAway && !answered ? " disabled" : "") + ">" + PEN + " Write</button>" +
      "</div>";

    var opts = '<div class="popts">' + q.opts.map(function (o, i) {
      var cls = "popt";
      if (answered) {
        if (o === w) cls += " right";
        else if (o === q.chosen) cls += " wrong";
      }
      var text = kind === "en" ? esc(o.en)
        : kind === "zh" ? '<span class="zh popt-zh">' + esc(o.zh) + "</span>"
        : kind === "py" ? '<span class="popt-rd">' + esc(o.py) + "</span>"
        : '<span class="popt-rd zh">' + esc(o.zy) + "</span>";
      return '<button class="' + cls + '" data-opt="' + i + '"' + (answered ? " disabled" : "") + ">" +
        '<span class="pkey">' + (i + 1) + "</span>" + text + "</button>";
    }).join("") + "</div>";

    var feed = "";
    if (answered) {
      var right = q.chosen === w;
      feed = '<div class="pfeed ' + (right ? "ok" : "no") + '"><p>' + (right ? "Right. " : "Not quite. ") +
        '<span class="zh">' + esc(w.zh) + "</span> " + reading(w) + " · " + esc(w.en) + "</p>" +
        '<button class="btn" data-act="next">' + (run.i + 1 < run.words.length ? "Next" : "See results") + "</button></div>";
    }

    card.innerHTML = head(label) + '<p class="pask">' + ask + "</p>" +
      '<div class="pprompt">' + prompt + "</div>" + tools + opts + feed;

    if (autoplay && listen) L.play(w);
  }

  function answer(i) {
    var q = run.q;
    if (!q || q.chosen !== null) return;
    q.chosen = q.opts[i];
    var right = q.chosen === q.w;
    if (right) run.score++; else run.missed.push(q.w);
    run.log.push({ w: q.w, chosen: q.chosen, right: right });
    renderQuestion(false);
    if (state.set === "recog") { L.stopAudio(); L.play(q.w); }
    if (right) timer = setTimeout(next, 1200);
  }

  function next() {
    clearTimer();
    run.busy = false;
    run.waiting = false;
    run.i++;
    if (run.i >= run.words.length) return results();
    if (state.set === "match") return renderMatch(true);
    newQuestion();
    renderQuestion(true);
  }

  /* ---------- set 3: match all ---------- */
  function renderMatch(playNow) {
    clearTimer();
    var my = ++token;
    var test = state.mode === "test";
    var w = run.words[run.i];
    var status = !run.started ? (test ? "Each word plays twice. Pick it on the board."
                                      : "Each word plays once. Pick it on the board.")
      : test && playNow ? "Playing 1 of 2" : "Choose the word you heard";

    var tools = !run.started
      ? '<div class="ptools left"><button class="btn" data-act="begin">' + (test ? "Start the test" : "Start") + "</button></div>"
      : test ? ""
      : '<div class="ptools left"><button class="ptool" data-act="play">' + SPEAKER + " Hear it again</button>" +
        '<button class="btn" data-act="skip">Next</button></div>';

    /* Tiles keep one fixed order for the whole run, so the board does not jump about. */
    if (!run.board) run.board = shuffle(run.words);
    var tiles = '<div class="tiles">' + run.board.map(function (t, i) {
      var st = run.tileState && run.tileState[i];
      var cls = "tile zh" + (st ? " " + st : "");
      var off = !run.started || !!st;
      return '<button class="' + cls + '" data-tile="' + i + '"' + (off ? " disabled" : "") + ">" + esc(t.zh) + "</button>";
    }).join("") + "</div>";

    var note = test
      ? "Test plays each word twice and shows no feedback until the end. Every word is used once."
      : "Practice plays each word once and shows feedback after each answer. Every word is used once.";

    card.innerHTML = head("Match all", test ? "Test" : "Practice") +
      '<p class="pask" id="mStatus" aria-live="polite">' + status + "</p>" + tools + tiles +
      '<p class="pnote">' + note + "</p>";

    if (!run.started || !playNow) return;
    var stat = document.getElementById("mStatus");
    L.stopAudio();
    if (test) {
      L.play(w).then(function () {
        if (my !== token) return;
        stat.textContent = "Playing 2 of 2";
        timer = setTimeout(function () {
          if (my !== token) return;
          L.play(w).then(function () { if (my === token) stat.textContent = "Choose the word you heard"; });
        }, 700);
      });
    } else {
      L.play(w);
    }
  }

  function tileIndexOf(word) { return run.board.indexOf(word); }
  function setTile(i, st) { run.tileState = run.tileState || {}; run.tileState[i] = st; }

  function pickTile(i) {
    /* busy: an answer is already in for this word and the next one is on its way */
    if (!run.started || run.busy || run.waiting) return;
    run.busy = true;
    var target = run.words[run.i];
    var chosen = run.board[i];
    var right = chosen === target;
    var test = state.mode === "test";
    token++;
    L.stopAudio();
    clearTimer();
    run.log.push({ w: target, chosen: chosen, right: right });
    if (right) run.score++; else run.missed.push(target);

    if (test) {
      setTile(i, "used");
      return next();
    }
    if (right) {
      setTile(i, "right");
      renderMatch(false);
      setStatus("Right. " + target.zh + " · " + target.en);
      timer = setTimeout(next, 800);
    } else {
      setTile(tileIndexOf(target), "missed");
      renderMatch(false);
      flash(i);
      setStatus("Not quite. That was " + target.zh + " · " + target.en + ". Press Next to go on.", true);
      run.waiting = true;
    }
  }
  function setStatus(text, wrong) {
    var s = document.getElementById("mStatus");
    if (s) { s.textContent = text; s.className = "pask " + (wrong ? "no" : "ok"); }
  }
  function flash(i) {
    var t = card.querySelector('[data-tile="' + i + '"]');
    if (!t) return;
    t.classList.add("flash");
    setTimeout(function () { t.classList.remove("flash"); }, 700);
  }
  function skip() {
    if (run.waiting) { run.waiting = false; return next(); }
    if (run.busy) return;
    run.busy = true;
    var target = run.words[run.i];
    run.missed.push(target);
    run.log.push({ w: target, chosen: null, right: false });
    setTile(tileIndexOf(target), "missed");
    renderMatch(false);
    setStatus("Skipped. That was " + target.zh + " · " + target.en + ".", true);
    timer = setTimeout(next, 1400);
  }

  /* ---------- results ---------- */
  function results() {
    clearTimer();
    token++;
    var n = run.words.length;
    var bestKey = "best." + unit().key + "." + state.set + (state.mode ? "." + state.mode : "");
    var best = store(bestKey);
    var isNewBest = false;
    if (!run.partial && (best === null || run.score > best)) { store(bestKey, run.score); isNewBest = best !== null; best = run.score; }

    var verdict = run.score === n ? "Every one right."
      : run.score >= n * 0.8 ? "Nearly there."
      : run.score >= n * 0.5 ? "Getting there. Go over the ones you missed."
      : "Worth another round. Start with the ones you missed.";

    var list;
    if (state.set === "match" && state.mode === "test") {
      list = '<div class="scroller"><table class="tbl ptable"><thead><tr><th>Played</th><th>You chose</th><th></th></tr></thead><tbody>' +
        run.log.map(function (r) {
          return "<tr><td>" + '<span class="zh">' + esc(r.w.zh) + "</span> " + reading(r.w) + ' <span class="pmuted">' + esc(r.w.en) + "</span></td>" +
            '<td class="zh">' + (r.chosen ? esc(r.chosen.zh) : "–") + "</td>" +
            '<td class="' + (r.right ? "ok" : "no") + '">' + (r.right ? "Right" : "Wrong") + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    } else if (run.missed.length) {
      list = '<p class="pask">To go over</p><div class="pmissed">' + run.missed.map(function (w, i) {
        return '<button class="chip" data-miss="' + i + '"><span class="zh">' + esc(w.zh) + "</span>" +
          '<span class="chip-rd">' + reading(w) + '</span><span class="chip-en">' + esc(w.en) + "</span></button>";
      }).join("") + "</div>";
    } else list = "";

    card.innerHTML =
      '<div class="phead-row"><span>' + unit().tag + " · " + SETS.filter(function (s) { return s.id === state.set; })[0].short +
        (state.mode ? " · " + esc(modesFor(state.set).filter(function (m) { return m.id === state.mode; })[0].label) : "") + "</span>" +
        "<span>Finished</span></div>" +
      '<div class="pbar"><span style="width:100%"></span></div>' +
      '<p class="pscore">' + run.score + " of " + n + " right</p>" +
      '<p class="pverdict">' + verdict +
        (run.partial ? "" : best !== null ? " Your best: " + best + " of " + n + (isNewBest ? ", a new best." : ".") : "") + "</p>" +
      list +
      '<div class="ptools left">' +
        (run.missed.length && !(state.set === "match" && state.mode === "test")
          ? '<button class="btn" data-act="missed">Practise the ' + run.missed.length + " you missed</button>" : "") +
        '<button class="btn ' + (run.missed.length ? "ghost" : "") + '" data-act="again">Start again</button>' +
      "</div>";
  }

  /* ---------- clicks and keys inside the card ---------- */
  card.addEventListener("click", function (e) {
    var o = e.target.closest("[data-opt]");
    if (o) return answer(Number(o.dataset.opt));
    var t = e.target.closest("[data-tile]");
    if (t) return pickTile(Number(t.dataset.tile));
    var m = e.target.closest("[data-miss]");
    if (m) { L.stopAudio(); return L.play(run.missed[Number(m.dataset.miss)]); }
    var a = e.target.closest("[data-act]");
    if (!a) return;
    var act = a.dataset.act;
    var w = run.q ? run.q.w : run.words[run.i];
    if (act === "play") { L.stopAudio(); L.play(state.set === "match" ? run.words[run.i] : w); }
    else if (act === "slow") { L.stopAudio(); L.play(w, 0.55); }
    else if (act === "write") L.openPad(w);
    else if (act === "next") next();
    else if (act === "begin") { run.started = true; renderMatch(true); }
    else if (act === "skip") skip();
    else if (act === "again") start();
    else if (act === "missed") start(run.missed.slice());
  });

  document.addEventListener("keydown", function (e) {
    if (view.hidden || !run || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest("input, textarea, dialog")) return;
    if (state.set !== "match" && run.q && run.q.chosen === null && /^[1-4]$/.test(e.key)) {
      var i = Number(e.key) - 1;
      if (i < run.q.opts.length) { e.preventDefault(); answer(i); }
    } else if (e.key === "Enter" && state.set !== "match" && run.q && run.q.chosen !== null) {
      e.preventDefault(); next();
    }
  });

  /* ---------- tabs: Lessons / Practice ---------- */
  var tabs = document.querySelectorAll(".ltabs [data-view]");
  function showView(v, keepRun) {
    tabs.forEach(function (t) { t.setAttribute("aria-selected", t.dataset.view === v ? "true" : "false"); });
    view.hidden = v !== "practice";
    learnView.hidden = v === "practice";
    store("view", v);
    L.stopAudio();
    clearTimer();
    if (v === "practice" && (!run || !keepRun)) start();
  }
  tabs.forEach(function (t) {
    t.addEventListener("click", function () { showView(t.dataset.view, true); });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var other = t.dataset.view === "learn" ? "practice" : "learn";
      showView(other, true);
      document.querySelector('.ltabs [data-view="' + other + '"]').focus();
    });
  });

  /* "Open practice" from inside a lesson */
  document.addEventListener("practiceopen", function (e) {
    state.lesson = unitFor(String(e.detail)).key;
    save();
    showView("practice", false);
    document.getElementById("lessons").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* stop practice audio and timers when leaving the section */
  window.addEventListener("hashchange", function () { clearTimer(); token++; });

  if (store("view") === "practice") showView("practice", false);
})();
