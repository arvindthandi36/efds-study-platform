# Integration record — INT-BD (Big Data for Growth and Development, BUSI60054)

**Job key:** INT-BD · **Date:** 7 August 2026
**Review applied:** `docs/repair/review-bigdata.md` (verdict: integrate-with-fixes)
**Draft source:** `wipdrafts/content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html` (413 lines, materialised scratchpad draft)

## Files created

1. `content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html`
   — copied verbatim from the draft, then edited per fixes 1 and 4 below. No other content touched:
   a diff against the draft shows exactly the edits recorded here (10 draft lines changed/removed,
   7 replacement lines) and nothing else.
2. `data/parts/module-y3-big-data-for-economic-growth-and-development.lessons.js`
   — new lesson registry file on the exact pattern of
   `module-y3-derivatives-and-structured-products.lessons.js` (fix 2).

## Files changed

3. `content/year-3/big-data-for-economic-growth-and-development.html`
   — lesson-roster section added between the readiness div and "Module overview" (fix 3).
   No existing content altered or removed.

## Fixes applied

### BLOCKING 1 — twelve sibling-lesson hyperlinks unwrapped; Related lessons pruned; Next action redirected

All 12 hyperlinks to the five undrafted siblings (lesson-02, -04, -05, -06, -07) removed;
`grep 'href="lesson-0'` over the integrated file now returns zero. Draft line numbers refer to the
draft as reviewed.

1. **Line 33 (provenance):**
   old `developed fully in <a href="lesson-04-infrastructure-market-access-general-equilibrium.html">lesson 4</a>)`
   → new `developed fully in lesson 4, planned for a later lesson in this strand)`
   (comma-clause rather than nested parentheses, since the anchor sat inside an existing parenthesis).
2. **Line 96 (worked example 1 reading):**
   old `(<a href="lesson-07-firm-productivity-resources-culture-limits.html">lesson 7</a>)`
   → new `(lesson 7, planned for a later lesson in this strand)`.
3. **Line 222 (checkpoint 2 answer b):**
   old `the mechanism <a href="lesson-04-…html">lesson 4</a> models.`
   → new `the mechanism lesson 4 models (planned for a later lesson in this strand).`
4. **Line 223 (checkpoint 2 answer c):**
   old `examined in <a href="lesson-07-…html">lesson 7</a>.`
   → new `examined in lesson 7 (planned for a later lesson in this strand).`
5.–7. **Line 249 (full-only section, three links in one sentence):**
   old `(<a href="lesson-02-…html">lesson 2</a>) … (<a href="lesson-05-…html">lesson 5</a>) … (<a href="lesson-06-…html">lesson 6</a>). That is the module's method`
   → new `(lesson 2) … (lesson 5) … (lesson 6) — all planned for later lessons in this strand. That is the module's method`.
   *Deliberate adaptation:* one covering clause (plural) instead of the singular parenthetical
   three times in a single sentence; the review's rule is "where the sentence needs it" and the
   sentence needs it once. Recorded here so the reviewer can object if the exact singular phrase
   was wanted at each of the three sites.
8. **Line 255 (interpretation and limitations):**
   old `made precise in <a href="lesson-04-…html">lesson 4</a>.`
   → new `made precise in lesson 4 (planned for a later lesson in this strand).`
9.–11. **Lines 377–379 (Related lessons):** the three sibling bullets (lesson 2 night lights,
   lesson 4 infrastructure, lesson 7 firm productivity) deleted in full. The hub bullet and the
   Development Economics bullet kept byte-identical.
12. **Line 384 (Next action):**
   old `<p>Next lesson: <a href="lesson-02-night-lights-satellite-measurement.html">Night lights and satellite imagery as economic measurement</a>, which takes this lesson's closing argument and builds the first independent series. The <a href="../big-data-for-economic-growth-and-development.html">module hub</a> holds the topic checklist, the formula summary and the problem set. Then <a href="../../../plan.html">return to your main plan</a> and log this session against the <strong>data analysis</strong> block.</p>`
   → new `<p>Return to the <a href="../big-data-for-economic-growth-and-development.html">module hub</a>, which holds the topic checklist, the formula summary and the problem set; the follow-on lessons that build this module's independent measurements are planned for later in this strand. Then <a href="../../../plan.html">return to your main plan</a> and log this session against the <strong>data analysis</strong> block.</p>`
   (the two hub sentences merged so the hub is named once; plan sentence unchanged).

### BLOCKING 2 — lesson registered in moduleData

Created `data/parts/module-y3-big-data-for-economic-growth-and-development.lessons.js` pushing
exactly the object the review specifies:
`id: "y3-big-data-for-economic-growth-and-development-l01"`,
`title: "Development accounting and structural transformation"`,
`url: "content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html"`,
`type: "application"`, `estMinutes: 75`, `difficulty: "advanced"`,
`required: [{ topic: "data-analysis", level: 3 }, { topic: "econometrics", level: 2 }]`,
`recommended: []`, `appliesTopics: ["data-analysis"]`,
`domains: ["economics", "data-science", "econometrics"]`, `stretch: true`.
The review left `summary` as "…"; a summary was authored in the house style (development
accounting via K/Y, reallocation gain partial then general, GDP rebasing as the argument for
independent measurement). The existing overview entry in
`module-y3-big-data-for-economic-growth-and-development.js` is untouched.
**`tools/build.py` was NOT run and `data/generated.js` was NOT touched** — the orchestrator
builds centrally (per house rules; the review's "then rebuild" step is therefore deferred to the
orchestrator).

### BLOCKING 3 — hub roster added

`content/year-3/big-data-for-economic-growth-and-development.html`: inserted a
"Lessons in this module" section between `<div data-readiness-module=…>` (line 35) and
`<h2>Module overview</h2>`, on the derivatives-hub pattern (`table.lesson-roster` inside
`div.table-wrap`, Lesson/Focus/Type/Minutes/Status header, one row linking the lesson, status cell
`<span data-lesson-state="y3-big-data-for-economic-growth-and-development-l01"></span>`).
The intro paragraph is the honest strand label: one lesson so far, lesson 1 of a planned strand,
the remaining published topics named and stated as covered at survey depth on the hub but
**not yet taught as lessons**. A closing paragraph (derivatives-pattern) states the hub remains
the quick-revision summary.

### MINOR 4 — Spring-term provenance wording

Line 33: old `Imperial EFDS Year 3 elective, Spring term, 7.5 ECTS.`
→ new `Imperial EFDS Year 3 elective, Spring term per the programme-specification structure table
(the handbook's planner places 2025-26 delivery in Autumn — see the recorded uncertainty),
7.5 ECTS.` — the review's clause verbatim (literal em-dash, matching the review text and the
file's prevailing dash usage).

## Verification

- `grep 'href="lesson-0'` on the integrated lesson: 0 matches (was 12 across 10 lines).
- Diff draft → integrated file: only the edits above; all ids, slugs, URLs, quiz answers,
  choices/patterns array lengths preserved.
- Quiz JSON re-extracted, html-unescaped and parsed with `python3 json.loads`: parses; id
  `y3-big-data-for-economic-growth-and-development-l01-check`; 5 questions; answers
  `[0.2634, 2, 9.6154, 1, 1]` unchanged; choices lengths `[-,4,-,4,4]` and patterns lengths
  `[-,4,-,4,4]` unchanged.
- New `.lessons.js` compile-checked with JavaScriptCore (`new Function` via osascript): syntax OK.
- Link targets from the new location verified on disk: both prerequisite lessons
  (`content/year-2/econometrics-1/lesson-03-multiple-regression-ovb.html`,
  `content/year-1/probability-and-statistics/lesson-06-correlation-to-regression.html`),
  the hub and `content/year-3/development-economics.html` all exist.
- Changed regions of both HTML files re-read after editing; bytes confirmed.

## Not applied / deferred

- `tools/build.py` rebuild of `data/generated.js` — deliberately deferred to the orchestrator
  per house rules. Until that central build runs, the readiness banner and roster status span
  will not resolve; this is expected.
- No fix failed; every review anchor matched the current bytes (one anchor initially missed
  because the draft used a literal em-dash where the record-keeper expected `&mdash;`; re-matched
  against the actual bytes and applied).
