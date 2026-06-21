/* Renders the AGCT results page: IQ, percentile, distribution curve,
   AGCT grade, and a verbal/quantitative/spatial breakdown. */
(function () {
  "use strict";

  var IQ_MEAN = 100, IQ_SD = 15; // norm table is on the SD-15 scale

  var root = document.getElementById("resultRoot");
  var data;
  try { data = JSON.parse(sessionStorage.getItem("agctResult")); } catch (e) { data = null; }

  if (!data) {
    root.innerHTML =
      '<div class="card" style="text-align:center">' +
      "<h1>No results found</h1>" +
      '<p class="muted">It looks like you haven\'t completed the test yet, or your results have expired.</p>' +
      '<a class="btn" href="index.html">Take the test ›</a></div>';
    return;
  }

  // ---- Statistics ----
  function erf(x) {
    // Abramowitz & Stegun 7.1.26 — max error ~1.5e-7
    var sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return sign * y;
  }
  function normCdf(x, mean, sd) {
    return 0.5 * (1 + erf((x - mean) / (sd * Math.SQRT2)));
  }

  var iq = data.iq;
  var cdf = normCdf(iq, IQ_MEAN, IQ_SD);
  var percentile = cdf * 100;
  var pctDisplay = percentile >= 99.5 ? ">99"
    : percentile <= 0.5 ? "<1"
    : Math.round(percentile).toString();

  // Rarity in the tail the score falls in.
  var tail = iq >= IQ_MEAN ? (1 - cdf) : cdf;
  var oneIn = tail > 0 ? Math.round(1 / tail) : 99999;
  var rarityText = iq >= IQ_MEAN
    ? "Top " + (percentile >= 99.5 ? "<1" : Math.max(1, Math.round(100 - percentile))) + "% · 1 in " + oneIn.toLocaleString()
    : "Bottom " + (percentile <= 0.5 ? "<1" : Math.max(1, Math.round(percentile))) + "% · 1 in " + oneIn.toLocaleString();

  // ---- AGCT grade + classification ----
  function agctGrade(v) {
    if (v >= 130) return { roman: "I", color: "#46c98b" };
    if (v >= 110) return { roman: "II", color: "#7fd1ff" };
    if (v >= 90)  return { roman: "III", color: "#4f8cff" };
    if (v >= 70)  return { roman: "IV", color: "#ffb648" };
    return { roman: "V", color: "#ff6b6b" };
  }
  function classification(v) {
    if (v >= 130) return "Very Superior";
    if (v >= 120) return "Superior";
    if (v >= 110) return "High Average";
    if (v >= 90)  return "Average";
    if (v >= 80)  return "Low Average";
    if (v >= 70)  return "Borderline";
    return "Well Below Average";
  }
  var grade = agctGrade(iq);
  var cls = classification(iq);

  function fmtTime(sec) {
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + "m " + (s < 10 ? "0" : "") + s + "s";
  }

  // ---- Distribution curve (SVG) ----
  function buildCurve(userIq) {
    var W = 800, H = 320, padB = 46, padT = 16;
    var lo = 55, hi = 145; // mean ± 3 SD
    function px(v) { return ((v - lo) / (hi - lo)) * W; }
    function gauss(v) { return Math.exp(-0.5 * Math.pow((v - IQ_MEAN) / IQ_SD, 2)); }
    var peak = gauss(IQ_MEAN);
    function py(v) { return padT + (H - padB - padT) * (1 - gauss(v) / peak); }

    var step = 0.5, topLine = "", fillUnder = "";
    for (var v = lo; v <= hi + 0.0001; v += step) {
      var X = px(v).toFixed(1), Y = py(v).toFixed(1);
      topLine += (v === lo ? "M" : "L") + X + " " + Y + " ";
    }
    // shaded area up to the user's score (their percentile)
    var clampIq = Math.max(lo, Math.min(hi, userIq));
    fillUnder = "M" + px(lo).toFixed(1) + " " + (H - padB);
    for (var v2 = lo; v2 <= clampIq + 0.0001; v2 += step) {
      fillUnder += " L" + px(v2).toFixed(1) + " " + py(v2).toFixed(1);
    }
    fillUnder += " L" + px(clampIq).toFixed(1) + " " + (H - padB) + " Z";

    // gridlines / labels at each SD
    var ticks = [55, 70, 85, 100, 115, 130, 145];
    var tickSvg = ticks.map(function (t) {
      var X = px(t).toFixed(1);
      return '<line x1="' + X + '" y1="' + padT + '" x2="' + X + '" y2="' + (H - padB) +
        '" stroke="#2d394b" stroke-width="1" stroke-dasharray="3 4"/>' +
        '<text x="' + X + '" y="' + (H - padB + 20) + '" fill="#9aa7b8" font-size="13" text-anchor="middle">' + t + "</text>";
    }).join("");

    var ux = px(clampIq).toFixed(1);
    var uy = py(clampIq).toFixed(1);

    return '<svg class="curve" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Score distribution">' +
      tickSvg +
      '<path d="' + fillUnder + '" fill="rgba(79,140,255,0.25)"/>' +
      '<path d="' + topLine + '" fill="none" stroke="#4f8cff" stroke-width="2.5"/>' +
      '<line x1="' + ux + '" y1="' + padT + '" x2="' + ux + '" y2="' + (H - padB) + '" stroke="#46c98b" stroke-width="2.5"/>' +
      '<circle cx="' + ux + '" cy="' + uy + '" r="6" fill="#46c98b"/>' +
      '<text x="' + ux + '" y="' + (padT + 4) + '" fill="#46c98b" font-size="14" font-weight="700" text-anchor="middle">You · ' + userIq + "</text>" +
      '<text x="' + px(100).toFixed(1) + '" y="' + (H - padB - 6) + '" fill="#9aa7b8" font-size="12" text-anchor="middle">mean 100</text>' +
      "</svg>";
  }

  // ---- Section breakdown ----
  var typeMeta = {
    verbal: { label: "Verbal", color: "#7fd1ff" },
    arithmetic: { label: "Quantitative", color: "#4f8cff" },
    spatial: { label: "Spatial", color: "#46c98b" }
  };
  function breakdownBars(byType) {
    return ["verbal", "arithmetic", "spatial"].map(function (k) {
      var t = byType[k] || { correct: 0, total: 0 };
      var pct = t.total ? Math.round(t.correct / t.total * 100) : 0;
      var m = typeMeta[k];
      return '<div class="cat-bar">' +
        '<div class="top"><span>' + m.label + '</span><span class="muted">' + t.correct + " / " + t.total + " (" + pct + "%)</span></div>" +
        '<div class="cat-track"><div class="cat-fill" style="width:' + pct + "%;background:" + m.color + '"></div></div>' +
        "</div>";
    }).join("");
  }

  // ---- Grade reference table ----
  function gradeTable(userIq) {
    var rows = [
      { roman: "I", range: "130 and above", desc: "Very Superior", lo: 130, hi: Infinity },
      { roman: "II", range: "110 – 129", desc: "Above Average", lo: 110, hi: 129 },
      { roman: "III", range: "90 – 109", desc: "Average", lo: 90, hi: 109 },
      { roman: "IV", range: "70 – 89", desc: "Below Average", lo: 70, hi: 89 },
      { roman: "V", range: "69 and below", desc: "Low", lo: -Infinity, hi: 69 }
    ];
    var body = rows.map(function (r) {
      var you = userIq >= r.lo && userIq <= r.hi;
      return '<tr class="' + (you ? "you" : "") + '"><td>Grade ' + r.roman + (you ? " ◂ you" : "") +
        "</td><td>" + r.range + "</td><td>" + r.desc + "</td></tr>";
    }).join("");
    return '<table class="grades"><thead><tr><th>AGCT Grade</th><th>Standard score</th><th>Classification</th></tr></thead><tbody>' +
      body + "</tbody></table>";
  }

  // ---- Compose page ----
  var accuracy = data.total ? Math.round((data.correct / data.total) * 100) : 0;

  root.innerHTML =
    '<div class="card score-hero">' +
      (data.autoSubmitted ? '<p class="muted" style="margin-top:0">⏱ Time expired — your test was submitted automatically.</p>' : "") +
      '<div class="score-label">Your AGCT IQ Estimate (SD-15)</div>' +
      '<div class="score-num">' + iq + "</div>" +
      '<div class="grade-badge" style="color:' + grade.color + ";border-color:" + grade.color + '">Grade ' + grade.roman + " · " + cls + "</div>" +
      '<p class="muted" style="margin-bottom:0">More accurate than approximately <b style="color:#e8edf4">' + pctDisplay + "%</b> of the adult population &nbsp;·&nbsp; " + rarityText + "</p>" +
    "</div>" +

    '<div class="card">' +
      '<div class="stat-grid">' +
        '<div class="stat"><div class="v">' + iq + '</div><div class="k">IQ (SD-15)</div></div>' +
        '<div class="stat"><div class="v">' + pctDisplay + '<span style="font-size:16px">%</span></div><div class="k">Percentile</div></div>' +
        '<div class="stat"><div class="v">' + data.correct + '</div><div class="k">Correct</div></div>' +
        '<div class="stat"><div class="v">' + data.wrong + '</div><div class="k">Wrong</div></div>' +
        '<div class="stat"><div class="v">' + data.blank + '</div><div class="k">Unanswered</div></div>' +
        '<div class="stat"><div class="v">' + data.raw.toFixed(1) + '</div><div class="k">Raw score</div></div>' +
        '<div class="stat"><div class="v">' + accuracy + '<span style="font-size:16px">%</span></div><div class="k">Accuracy</div></div>' +
        '<div class="stat"><div class="v">' + fmtTime(data.timeUsed) + '</div><div class="k">Time used</div></div>' +
      "</div>" +
      '<p class="muted" style="margin:14px 0 0;font-size:13px">Raw score = correct − (wrong ÷ 3), corrected for guessing, then converted to an IQ via the AGCT norm table.</p>' +
    "</div>" +

    '<div class="card">' +
      '<h2 class="section-title">Where you fall</h2>' +
      '<div class="curve-wrap">' + buildCurve(iq) + "</div>" +
      '<p class="muted" style="font-size:13px;margin-bottom:0">The curve is a normal distribution (mean 100, SD 15). The green line marks your score; the shaded area is the share of people scoring at or below you.</p>' +
    "</div>" +

    '<div class="card">' +
      '<h2 class="section-title">Performance by ability area</h2>' +
      breakdownBars(data.byType) +
      '<p class="muted" style="font-size:13px;margin-bottom:0">The AGCT blends verbal, quantitative, and spatial reasoning into one general-ability score.</p>' +
    "</div>" +

    '<div class="card">' +
      '<h2 class="section-title">AGCT grade categories</h2>' +
      gradeTable(iq) +
    "</div>" +

    '<div style="text-align:center;margin-top:22px">' +
      '<a class="btn" href="index.html">Retake the test ›</a>' +
    "</div>";
})();
