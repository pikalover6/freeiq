# Army General Classification Test (AGCT)

A fully functional, self-contained web reproduction of the **Army General
Classification Test** — the U.S. Army's WWII-era general-ability test and the
predecessor to the AFQT. It runs entirely in the browser with no build step,
backend, or external dependencies.

## Features

- **140 scored questions** spanning the test's three ability areas — **verbal**
  (vocabulary), **quantitative** (arithmetic word problems), and **spatial**
  (box-counting figures) — reproduced verbatim from the original AGCT items.
- **40-minute countdown timer** that turns amber in the final 5 minutes, red in
  the final minute, and **auto-submits** when it reaches zero.
- A live **progress bar / answered counter** and a sticky submit control.
- A dedicated **results page** showing your IQ estimate, AGCT grade, percentile,
  rarity, a **normal-distribution curve** marking where you fall, a
  **per-area performance breakdown**, and the full AGCT grade table.

## Scoring (accurate to the original algorithm)

Scoring reproduces the original AGCT method exactly:

1. **Raw score** = `correct − (wrong ÷ 3)`, floored at 0 — a correction for
   guessing. Unanswered questions count as neither right nor wrong.
2. The raw score is **rounded** and looked up in the AGCT **norm table**
   (`AGCT_NORM_DATA` in `assets/js/questions.js`), yielding a standard
   **IQ score on the SD-15 scale** (range 66–149).
3. The **percentile** is derived from a normal distribution (mean 100, SD 15).
4. The **AGCT grade** is assigned from the standard categories:

   | Grade | Standard score | Classification |
   |-------|----------------|----------------|
   | I     | 130 and above  | Very Superior  |
   | II    | 110 – 129      | Above Average  |
   | III   | 90 – 109       | Average        |
   | IV    | 70 – 89        | Below Average  |
   | V     | 69 and below   | Low            |

The answer key and norm table are reproduced from the public-domain AGCT
(as digitized by the CognitiveMetrics / PsychScale AGCT reproductions).

## Running it

It's a static site — just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project layout

```
index.html              Intro + timed test
results.html            Score & statistics page
assets/css/style.css    Styling
assets/js/questions.js  140 questions, answer key, SD-15 norm table
assets/js/test.js        Test runner: rendering, timer, scoring
assets/js/results.js     Results: IQ, percentile, distribution curve, breakdown
assets/images/           Box-counting figures
```

## Disclaimer

This is a free, educational reproduction of a public-domain test for
self-assessment. It is **not** an official military, clinical, or diagnostic
assessment, and the resulting score is an estimate.
