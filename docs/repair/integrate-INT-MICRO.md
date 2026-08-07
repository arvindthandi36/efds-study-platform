# Integration record — INT-MICRO (Microeconomics 1, BUSI40006)

**Integrator pass:** 7 August 2026. Review of record: `docs/repair/review-micro1.md` (read end to end).
Option taken for F2: **(b)** — integrate now, lesson-06 anchors de-linked, badges re-set to "Lesson N of 5",
lesson 5's Next action pointed at the module hub.

## Files created

| File | What |
|------|------|
| `content/year-1/microeconomics-1/lesson-01-lagrange-corner-solutions-elasticity.html` | copied from WIP drafts, fixes applied |
| `content/year-1/microeconomics-1/lesson-02-labour-supply-and-taxes.html` | copied from WIP drafts, fixes applied |
| `content/year-1/microeconomics-1/lesson-03-firm-costs-and-competitive-supply.html` | copied from WIP drafts, fixes applied |
| `content/year-1/microeconomics-1/lesson-04-competitive-equilibrium-and-policy.html` | copied from WIP drafts, fixes applied |
| `content/year-1/microeconomics-1/lesson-05-market-failure.html` | copied from WIP drafts, fixes applied |
| `data/parts/module-y1-microeconomics-1.lessons.js` | Stage A lesson registry, ids `y1-microeconomics-1-l01`…`l05` (F7) |

## Files changed

| File | What |
|------|------|
| `content/year-1/microeconomics-1.html` | "Core lessons" roster (5 rows, `data-lesson-state` spans) + honest mapping note, inserted after the progress bar |

`data/generated.js`, `data/assessments.js` untouched; `tools/build.py` not run. `build.py` discovers part
files by sorted glob of `data/parts/module-*.js`, and `module-y1-microeconomics-1.js` sorts before
`module-y1-microeconomics-1.lessons.js`, so the array-init-then-push ordering is correct without any
manifest change (same pattern as Mathematical Foundations).

## Fixes applied (old -> new)

### F1 — wrong number in lesson 2, worked example 3(b) aside
- L2: "Compare with worked example 1, where the same decomposition would give \\(+1.6\\) and \\(-1.6\\) and a net zero."
  -> "Compare with worked example 1, where the same decomposition &mdash; for worked example 1's own wage rise from 15 to 24 &mdash; would give \\(+1.33\\) and \\(-1.33\\) and a net zero."
  (anchored as the review suggested; "net zero" clause kept.)

### F2 — lesson-06 anchors de-linked (option b), 10 occurrences + 5 badges
All 10 `<a href="lesson-06-oligopoly-price-discrimination-rules.html">…</a>` anchors replaced with plain
text "a later lesson on oligopoly and price discrimination" (list rows: "A later lesson on oligopoly and
price discrimination"), preserving each sentence's clause:
- L1 ×1 (assumptions box).
- L3 ×4 (connect box; homogeneous-product assumption; increasing-returns limitation; related-lessons row).
- L4 ×2 (connect box; related-lessons row).
- L5 ×3 (efficiency-benchmark line; related-lessons row; Next action).
- L5 Next action: "Next lesson: <a href=…>Oligopoly, price discrimination and the rules of the game</a>."
  -> "Next: the <a href=\"../microeconomics-1.html\">Microeconomics 1 module hub</a> &mdash; a later lesson on oligopoly and price discrimination will complete the sequence."
- Badges: "Lesson 1 of 6" -> "Lesson 1 of 5" … "Lesson 5 of 6" -> "Lesson 5 of 5" (all five lessons).

### F3 — Macroeconomics 1 lesson-03 links (lesson 2, 3 occurrences)
All three `../macroeconomics-1/lesson-03-labour-markets-and-unemployment.html` links repointed at the hub
`../macroeconomics-1.html`:
- connect box: link text "Macroeconomics 1, lesson 3" -> "Macroeconomics 1" (sentence already says "the labour-market block of").
- limitations bullet: "the subject of <a…>Macroeconomics 1, lesson 3</a>" -> "the subject of the <a…>Macroeconomics 1</a> labour-market block".
- related-lessons row: link text -> "Macroeconomics 1, labour-market block".

### F4 — relative paths (lessons 4 and 5, 4 occurrences)
- L4 prerequisites: `../foundation-companion/integration.html` -> `../../foundation-companion/integration.html`.
- L4 connect box: `../year-2/microeconomics-2.html` -> `../../year-2/microeconomics-2.html`.
- L5 connect box and related list (×2): `../year-2/microeconomics-2.html` -> `../../year-2/microeconomics-2.html`.

### F5 — provenance source wording (lessons 1, 4, 5)
- "Imperial College London EFDS programme specification as recorded in `data/curriculum-research.json`"
  -> "Imperial College London EFDS programme record (2025-26 Year 1 Programme Handbook) as recorded in `data/curriculum-research.json`" (L1, L4, L5; L2 and L3 make no such claim — unchanged, per the review).

### F6 — diagram/wording nits
- L1 "Reading the diagram": "The demand line runs from \\((0,120)\\) to \\((40,0)\\)." -> "runs from \\((120,0)\\) to \\((0,40)\\)" ((Q,P) throughout; midpoint (60,20) already (Q,P), unchanged).
- L5 WE1 "Diagram in words": "Quantity 0&ndash;40 horizontally" -> "Quantity 0&ndash;80 horizontally".
- L5 Solution 4(c): "against &pound;5,000 without, so signals" -> "against keeping the car, worth &pound;9,000, so signals" (inequality 10,700 > 9,000 unchanged; bad-car-owner clause untouched, per the review).

### F7 — Stage A lesson registry (integration prerequisite)
Created `data/parts/module-y1-microeconomics-1.lessons.js` on the pattern of
`module-y1-mathematical-foundations.lessons.js`: five `EFDS.moduleData["y1-microeconomics-1"].lessons.push({…})`
entries, ids `y1-microeconomics-1-l01`…`l05`, type `core`, difficulty `introductory`, estMinutes
60/55/55/60/65, with `officialTopics` per the review's §6 mapping:
- l01: constrained-optimisation, the-firm-and-its-customers, evaluating-policy-effects
- l02: labour-supply-decisions, government-intervention, evaluating-policy-effects
- l03: the-firm-and-its-customers, competitive-markets
- l04: competitive-markets, government-intervention, evaluating-policy-effects, market-success-and-failure
- l05: market-success-and-failure, government-intervention, evaluating-policy-effects, model-critique

The file's header comment records that BUSI40006's published list is expressly non-exhaustive, so the
slugs are official-example topics, not a closed list.

### Provenance-labelling corrections (orchestrator instruction; consistent with review §6 and `officialProvenance`)
Applied to all five lessons:
- Badge: `<span class="badge core">Official EFDS topic</span>` -> `<span class="badge core">Official-example EFDS topic</span>`.
- "Official topic slugs served:" -> "Official-example topic slugs served:".
- LO labelling: "Official learning outcomes served:" -> "Learning outcomes served (official-paraphrase &mdash; the recorded outcomes paraphrase Imperial&rsquo;s published wording, not verbatim):"
  (the record's `learningOutcomes.classification` is `official-topic-paraphrase`).
- "<strong>Classification: official EFDS topic.</strong>" -> "<strong>Classification: official-example topic</strong> &mdash; BUSI40006&rsquo;s published topic list is expressly non-exhaustive (&ldquo;Topics covered vary but can include, for example&hellip;&rdquo;), so these slugs are published examples plus editorial study structure, not items on a closed official list."

### Hub roster (`content/year-1/microeconomics-1.html`)
"Core lessons" `<h2>` + `<ol>` with five rows on the Econometrics 1 hub model
(`<a href>` — core · NN min `<span data-lesson-state="y1-microeconomics-1-l0N"></span>`), followed by a
one-paragraph callout: the published Imperial list is expressly variable ("Topics covered vary but can
include, for example…"), these lessons teach the published examples plus the mechanisms any variant
requires, and the remaining example topics (strategic interaction, rules of the game, pricing with market
power) sit at hub depth in mini-lessons 2–3 until the oligopoly lesson is written.

## Verification after editing
- Every changed region re-read (full diff against the WIP drafts inspected line by line; only the listed
  changes present — 10/14/14/12/20 changed diff-lines across L1–L5, all accounted for above).
- No stale targets remain: zero hits for `lesson-06-oligopoly`, "of 6</span>", "programme specification",
  `macroeconomics-1/lesson-03`, "+1.6", "(0,120)", "Quantity 0&ndash;40", "against &pound;5,000 without",
  `"../year-2/`, `"../foundation-companion/`, "Official learning outcomes served",
  "Classification: official EFDS topic".
- Quiz JSON: all five `<script type="application/json">` blocks html-unescaped and parsed with
  `python3` `json.loads` — 5 questions each, ids `y1-microeconomics-1-l0N-check`. No quiz answer index,
  choices length or pattern was touched (quiz blocks are byte-identical to the drafts).
- Every relative `href` in the five lessons and the new hub roster resolves against the content tree
  (checked programmatically; 0 broken).
- Registry file: bracket-balance and key checks pass; 5 push entries.

## Not applied / noted for others
- Review §6 "noticed in passing": `officialProvenance.handbookLocation` for BUSI40006 says "S3 p.35" but
  `docs/repair/research-y1.md` places Microeconomics 1 at S3 p.36. This is a `data/curriculum-research.json`
  correction outside this job's file set (the review flags it as pre-existing, not a draft defect) — left
  for the orchestrator/data owner.
- `tools/run_code_examples.py` does not cover pyrunner `<textarea>` blocks (pre-existing gap the review
  notes); the five embedded Python blocks were verified manually by the reviewer and were not modified here.
- Lesson 6 (`lesson-06-oligopoly-price-discrimination-rules.html`) remains unwritten; slugs
  `strategic-interaction`, `rules-of-the-game`, `pricing-and-market-power` stay at hub depth, as the hub
  note now states.
