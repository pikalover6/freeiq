/* AGCT test runner: renders the 140 questions, runs the 40-minute timer,
   scores per the original algorithm, and hands results to results.html. */
(function () {
  "use strict";

  var TOTAL_SECONDS = 40 * 60; // 40-minute limit
  var TYPE_LABEL = { verbal: "Verbal", arithmetic: "Quantitative", spatial: "Spatial" };

  // ---- Practice examples shown on the intro (with answers revealed) ----
  var SAMPLES = [
    {
      type: "verbal",
      text: "The men did not MALTREAT the prisoners",
      options: ["feed", "abuse", "enjoin", "exercise"],
      answer: 2,
      note: "Pick the word closest in meaning to the capitalized word. MALTREAT = abuse."
    },
    {
      type: "arithmetic",
      text: "Company A received 102 letters yesterday. Today it received 120 letters and 50 more in a second mail. How many letters altogether?",
      options: ["250", "230", "272", "105"],
      answer: 3,
      note: "102 + 120 + 50 = 272."
    },
    {
      type: "spatial",
      text: "How many boxes? (All boxes are the same size; some may be hidden.)",
      image: "sample_box.png",
      options: ["2", "4", "3", "1"],
      answer: 3,
      note: "Three boxes are stacked in a row."
    }
  ];

  function capWords(text) {
    // Bold fully-capitalised words (the AGCT vocabulary target word).
    return text.replace(/\b([A-Z]{3,})\b/g, '<span class="cap">$1</span>');
  }

  function optionLetter(i) { return ["A", "B", "C", "D"][i]; }

  function renderOptions(q, name, disabled, revealAnswer) {
    var html = '<div class="options">';
    q.options.forEach(function (opt, i) {
      var val = i + 1;
      var cls = "option";
      if (revealAnswer && val === q.answer) cls += " selected";
      html += '<label class="' + cls + '">' +
        '<input type="radio" name="' + name + '" value="' + val + '"' +
        (disabled ? " disabled" : "") + (revealAnswer && val === q.answer ? " checked" : "") + ">" +
        '<span class="key">' + optionLetter(i) + "</span>" +
        "<span>" + opt + "</span>" +
        "</label>";
    });
    html += "</div>";
    return html;
  }

  function renderQuestion(q, idx) {
    var name = "q" + q.n;
    var img = q.image
      ? '<div class="q-image"><img src="assets/images/' + q.image + '" alt="Box-counting figure"></div>'
      : "";
    return '<div class="q" id="qcard-' + q.n + '" data-n="' + q.n + '">' +
      '<div class="q-head">' +
        '<span class="q-num">Q' + q.n + "</span>" +
        '<span class="q-tag">' + TYPE_LABEL[q.type] + "</span>" +
      "</div>" +
      '<p class="q-text">' + capWords(q.text) + "</p>" +
      img +
      renderOptions(q, name, false, false) +
      "</div>";
  }

  // ---------------- Intro / samples ----------------
  var sampleHost = document.getElementById("sampleHost");
  if (sampleHost) {
    sampleHost.innerHTML = SAMPLES.map(function (q) {
      var img = q.image
        ? '<div class="q-image"><img src="assets/images/' + q.image + '" alt="Example figure"></div>'
        : "";
      return '<div class="q" style="margin-bottom:12px">' +
        '<div class="q-head"><span class="q-num">Example</span>' +
        '<span class="q-tag">' + TYPE_LABEL[q.type] + "</span></div>" +
        '<p class="q-text">' + capWords(q.text) + "</p>" + img +
        renderOptions(q, "sample-" + Math.random(), true, true) +
        '<p class="muted" style="margin:10px 0 0;font-size:13px">✓ ' + q.note + "</p>" +
        "</div>";
    }).join("");
  }

  // ---------------- Test wiring ----------------
  var beginBtn = document.getElementById("beginBtn");
  var introSec = document.getElementById("intro");
  var testSec = document.getElementById("test");
  var topbar = document.getElementById("topbar");
  var host = document.getElementById("questionHost");
  var form = document.getElementById("testForm");
  var timerEl = document.getElementById("timer");
  var progressBar = document.getElementById("progressBar");
  var progressText = document.getElementById("progressText");
  var unansweredNote = document.getElementById("unansweredNote");

  var startTime = null;
  var timerInterval = null;
  var submitted = false;

  function updateProgress() {
    var answered = new Set();
    form.querySelectorAll('input[type=radio]:checked').forEach(function (r) {
      answered.add(r.name);
    });
    var n = answered.size;
    progressBar.style.width = (n / AGCT_QUESTIONS.length * 100) + "%";
    progressText.textContent = n + " of " + AGCT_QUESTIONS.length + " answered";
    var remaining = AGCT_QUESTIONS.length - n;
    unansweredNote.textContent = remaining > 0
      ? remaining + " question" + (remaining === 1 ? "" : "s") + " still unanswered."
      : "All questions answered.";
  }

  function fmt(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function tick() {
    var elapsed = Math.floor((Date.now() - startTime) / 1000);
    var left = TOTAL_SECONDS - elapsed;
    if (left <= 0) {
      timerEl.textContent = "0:00";
      finish(true);
      return;
    }
    timerEl.textContent = fmt(left);
    timerEl.classList.toggle("warning", left <= 300 && left > 60);
    timerEl.classList.toggle("danger", left <= 60);
  }

  function startTest() {
    host.innerHTML = AGCT_QUESTIONS.map(renderQuestion).join("");

    // Selection styling + progress updates
    form.addEventListener("change", function (e) {
      if (e.target.matches('input[type=radio]')) {
        var card = e.target.closest(".q");
        if (card) card.classList.add("answered");
        // single-select highlight
        card.querySelectorAll(".option").forEach(function (o) { o.classList.remove("selected"); });
        e.target.closest(".option").classList.add("selected");
        updateProgress();
      }
    });

    introSec.style.display = "none";
    testSec.style.display = "block";
    topbar.style.display = "block";
    window.scrollTo(0, 0);

    startTime = Date.now();
    timerEl.textContent = fmt(TOTAL_SECONDS);
    timerInterval = setInterval(tick, 250);
    updateProgress();
  }

  function gatherAnswers() {
    var answers = {};
    AGCT_QUESTIONS.forEach(function (q) {
      var sel = form.querySelector('input[name="q' + q.n + '"]:checked');
      answers[q.n] = sel ? parseInt(sel.value, 10) : null;
    });
    return answers;
  }

  function score(answers) {
    var correct = 0, wrong = 0, blank = 0;
    var byType = {
      verbal: { correct: 0, total: 0 },
      arithmetic: { correct: 0, total: 0 },
      spatial: { correct: 0, total: 0 }
    };
    AGCT_QUESTIONS.forEach(function (q) {
      byType[q.type].total++;
      var a = answers[q.n];
      if (a == null) { blank++; return; }
      if (a === q.answer) { correct++; byType[q.type].correct++; }
      else { wrong++; }
    });

    // Original AGCT scoring: raw = correct - (wrong / 3), floored at 0.
    var raw = Math.max(0, correct - wrong / 3);
    var rounded = Math.round(raw);
    var idx = Math.min(rounded, AGCT_NORM_DATA.length - 1);
    var iq = AGCT_NORM_DATA[idx];

    return {
      correct: correct, wrong: wrong, blank: blank,
      raw: raw, rounded: rounded, iq: iq, byType: byType
    };
  }

  function finish(auto) {
    if (submitted) return;
    submitted = true;
    clearInterval(timerInterval);

    var answers = gatherAnswers();
    var result = score(answers);
    var elapsed = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;
    var timeUsed = auto ? TOTAL_SECONDS : Math.min(elapsed, TOTAL_SECONDS);

    var payload = {
      iq: result.iq,
      raw: result.raw,
      rounded: result.rounded,
      correct: result.correct,
      wrong: result.wrong,
      blank: result.blank,
      total: AGCT_QUESTIONS.length,
      byType: result.byType,
      timeUsed: timeUsed,
      autoSubmitted: !!auto,
      ts: Date.now()
    };
    try { sessionStorage.setItem("agctResult", JSON.stringify(payload)); } catch (e) {}
    window.location.href = "results.html";
  }

  function confirmSubmit(e) {
    e.preventDefault();
    var answers = gatherAnswers();
    var blanks = AGCT_QUESTIONS.filter(function (q) { return answers[q.n] == null; }).length;
    if (blanks > 0) {
      var ok = window.confirm(
        "You have " + blanks + " unanswered question" + (blanks === 1 ? "" : "s") + ".\n\n" +
        "Unanswered questions are scored as neither right nor wrong. Submit anyway?");
      if (!ok) return;
    }
    finish(false);
  }

  beginBtn.addEventListener("click", startTest);
  form.addEventListener("submit", confirmSubmit);
  document.getElementById("topSubmit").addEventListener("click", confirmSubmit);

  // Warn before accidental navigation away mid-test.
  window.addEventListener("beforeunload", function (e) {
    if (startTime && !submitted) { e.preventDefault(); e.returnValue = ""; }
  });
})();
