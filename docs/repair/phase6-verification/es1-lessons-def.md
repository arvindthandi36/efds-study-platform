# Phase 6 independent verification — es1-lessons-def

**Scope:** Core lessons D, E, F of `content/year-1/essential-skills-1.html`; the checklist-framing
callout; quiz Q6–Q9; key-ideas and common-mistakes additions (batch C-ES1); author record
`docs/repair/phase3-G2-es1.md`; provenance against `docs/repair/research-y1.md` and
`data/curriculum-research.json`; coverage entries in `data/coverage.js` (and the applied
overrides in `docs/coverage-overrides.json`).

**Verifier:** independent (did not author this material). Read-only on all content; this report
is the only file written.

**Verdict: DEFECTS_FOUND** — 4 confirmed defects (all low-severity provenance/cross-reference
inaccuracies; no wrong teaching content, no wrong quiz key, no unverifiable quote), 2 minor
observations. The substance of lessons D–F is accurate against the standard literature, all four
blind quiz solves agree with the stored keys, every verbatim quote byte-matches its cited source,
and every coverage claim checked TRUE.

---

## 1. Files read end-to-end

- `/Users/arvindthandi/efds-study-platform/content/year-1/essential-skills-1.html` (all 551 lines;
  quiz answers/explanations for Q6–Q9 read only AFTER blind solves, see §4)
- `/Users/arvindthandi/efds-study-platform/docs/repair/phase3-G2-es1.md` (all 247 lines)
- `/Users/arvindthandi/efds-study-platform/docs/repair/research-y1.md` (BUSI40012 sections, §§4–5)
- `/Users/arvindthandi/efds-study-platform/data/coverage.js` (all 10 `y1-essential-skills-1/*` entries)
- `/Users/arvindthandi/efds-study-platform/docs/coverage-overrides.json` (same 10 entries)
- `/Users/arvindthandi/efds-study-platform/data/curriculum-research.json` (BUSI40012 `officialProvenance`)
- `/Users/arvindthandi/efds-study-platform/docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (ES1 section,
  for the pre-repair line-numbered grep evidence)

---

## 2. Numeric claims recomputed (python3)

The scoped content is non-quantitative; every numeric claim present was recomputed:

| # | Claim | Recomputation | Result |
|---|---|---|---|
| 1 | Assessment split 15% + 35% + 20% + 30% (assessment section; lesson D practice label quotes 15% and 30%) | 15+35+20+30 = 100 | PASS |
| 2 | Journal + peer review "over half the module" | 35+20 = 55 > 50 | PASS |
| 3 | Checklist = "seven published bullets plus three additions" = ten items | 7+3 = 10; 10 `topic-item` rows counted in file; 7 bullets counted at research-y1.md lines 529–535 | PASS |
| 4 | Quiz extended 5 → 9 questions | 5+4 = 9; JSON parses with 9 questions | PASS |
| 5 | New keys 3, 0, 2, 1 "all four positions used" | {3,0,2,1} = {0,1,2,3} | PASS |
| 6 | Schwartz "ten broad values ... four higher-order clusters" | table names 10 distinct values across 4 cluster rows (2+2+3+2 named + hedonism placed between clusters) | PASS |
| 7 | Record §6: file 325 → 551 lines | current file = 551 lines | PASS |
| 8 | "a 2018 series of around twenty-five experiments" (Eyal, Steffel & Epley) | paper (JPSP 114(4), 2018) reports 25 experiments | PASS (knowledge check) |
| 9 | Audit line-shift consistency (used in §6 of this report): pre-repair checkbox lines 76/77 → current 80/81; batch added exactly 4 lines above the checklist (1 pointer + 3 callout) | 76+4=80, 77+4=81 | PASS |

0 of 9 wrong.

---

## 3. Runnable code blocks

None exist in scope. The file contains no pyrunner/interactive blocks, no `<pre>`/`<code>`
elements, and no R; the only script tags are the standard site includes and the quiz JSON.
Verified by grep. `tools/check.py` (static QC, inspected first and confirmed read-only) was run:
exits 0, "QC clean" (one advisory warning in a Year 2 file outside this scope).

---

## 4. Blind quiz solves (Q6–Q9)

Protocol followed: stems + choices extracted by script WITHOUT reading answer/explain; solved
independently; then compared.

| Q | Blind solve (reasoning) | My index | Stored key | Agree |
|---|---|---|---|---|
| 6 | Eyal–Steffel–Epley: imagining does not improve accuracy (raises confidence); asking + checking (perspective-getting) does → "Ask them directly, then paraphrase and check" | 3 | 3 | YES |
| 7 | Minimal group paradigm's point: favouritism under trivial assignment, anonymity, no contact/history/self-interest; the "only when…" options are exactly what the design eliminated | 0 | 0 | YES |
| 8 | Tested/proven structure = security+tradition (conservation); "see what it can do" = stimulation+self-direction (openness to change); these are opposing poles | 2 | 2 | YES |
| 9 | Feinberg–Willer moral reframing: frame in the listener's values, claims must be true | 1 | 1 | YES |

4 attempted / 4 agreed / 0 disagreed.

**MC hygiene:** all 9 questions have `patterns` length 4 == choices length 4, `null` at the answer
index, answers in range. All-null patterns are valid per `js/quiz.js` (patterns are an optional
wrong-choice diagnosis, `q.patterns[given] || null`), and match the pre-existing Q1–Q5 convention
on this page. Full key distribution 1,2,2,1,1,3,0,2,1 — varied; new keys occupy all four positions.

---

## 5. Provenance (verbatim quotes and published-material claims)

All byte-match checks done by script on the entity-decoded page text:

| Quoted text | Cited source | Check |
|---|---|---|
| "Understanding and developing empathetic capabilities" (lesson D provenance line) | research-y1.md line 531 | byte-match; occurs 2× on page (provenance line + lesson D h2 title), exactly as record §3 states |
| "Understanding what social identity theory (SIT) is and why it matters" (lesson E) | research-y1.md line 533 | byte-match; 1× on page |
| "Values, and the impact differing values can have on communication and decision making" (lesson F) | research-y1.md line 534 | byte-match; 1× on page |
| "Topics covered in this module may include" (3 provenance lines) | curriculum-research.json `officialProvenance.topics.nonExhaustiveWording` | byte-match; occurs exactly 3× as record §3 states; callout version adds `<strong>` on "may" and is explicitly marked "emphasis added" |
| Bullet ordinals "third / fifth / sixth published bullet" | seven-bullet order, research-y1.md lines 529–535 | correct (empathy=3, SIT=5, values=6) |
| Assessment split quoted in lesson D label and assessment section | research-y1.md lines 537–539 | matches "15% In-class activities; 35% … 20% … 30% Group Project" |
| Handbook locator "2025–26 Year 1 Programme Handbook, S3 p.41" (callout + 3 provenance lines) | curriculum-research.json `handbookLocation: "S3 p.41"` | matches |
| Callout: reflective-practice "traceable only to the assessment line — it appears in no published content list, learning outcome or description" | research-y1.md lines 545–547; curriculum-research.json `slugsWithNoSupportInOfficialText: ["reflective-practice"]` | matches |

**Literature checks (standard-knowledge verification of named experiments/frameworks):**

- Minimal group experiments (lesson E, Q7): Tajfel, Billig, Bundy & Flament 1971, Bristol —
  Klee/Kandinsky and dot over/under-estimation cover stories with effectively random assignment;
  anonymity by code number and group label; no self-allocation; matrix allocations; preference for
  maximum difference over maximum in-group profit. Page description accurate on every point; no
  invented Ns. OK.
- SIT "developed by Henri Tajfel and John Turner in the 1970s"; categorisation → identification →
  comparison; positive distinctiveness. OK.
- Pettigrew, *ultimate attribution error*, with the situational/dispositional asymmetry stated in
  the correct direction. OK.
- Eyal, Steffel & Epley 2018 (lesson D, Q6): perspective-taking did not improve interpersonal
  accuracy, mainly raised confidence; perspective-getting (asking) improved it. Accurate; labelled
  enrichment in-page. OK (but see MINOR-2 on the Q6 *explain* text).
- Schwartz basic-values circle: ten values, four clusters, hedonism between self-enhancement and
  openness, opposition axes openness↔conservation and self-enhancement↔self-transcendence;
  Portrait Values Questionnaire named correctly as self-report. OK.
- Feinberg & Willer moral reframing: audience-values framing more persuasive; people almost never
  reframe spontaneously. Accurate as summarised; labelled enrichment. OK.
- Argyris & Schön espoused theory vs theory-in-use. OK.

---

## 6. Coverage truth

The three repaired entries in `data/coverage.js` (and identically in `docs/coverage-overrides.json`)
were checked claim by claim against the file:

- **developing-empathy** — "three-component empathy model as a table with failure modes" (table,
  3 component rows, failure column: TRUE); "empathy-is-not-agreement and not-a-fixed-trait
  boundaries" (TRUE); "perspective-taking vs perspective-getting evidence" (TRUE); "4-step
  listening loop method box" (4 `<li>`: TRUE); "worked example run twice" (Attempt 1 / Attempt 2:
  TRUE); "3 limitations" (TRUE); "2 individual practice tasks with model responses" (2 items,
  2 `<details>`: TRUE); "quiz Q6" (TRUE). Note "pending independent verification": TRUE and honest.
- **social-identity-theory** — method box with 3 processes + positive distinctiveness (TRUE);
  minimal groups incl. maximising-difference result (TRUE); "four workplace applications incl.
  ultimate attribution error and recategorisation" (4 bullets: TRUE); anti-fatalism limitation
  (TRUE); 2 practice tasks + model responses (TRUE); "quiz Q7" (TRUE).
- **values-and-decision-making** — espoused vs operative (TRUE); ten values / four clusters table
  with two axes (TRUE); moral reframing + pitched-twice micro-example + ethics boundary (TRUE);
  worked internship decision + 4-step protocol (TRUE); limitations (TRUE); 3 practice tasks +
  3 model responses (TRUE); "quiz Q8-Q9" (TRUE).

The four `partially_taught` entries (personality, networking, emotional-regulation,
reflective-practice) were left unchanged, exactly as record §7/§8a said they should be. No
overstated claim found. All 10 page `data-topic` slugs exist in coverage.js.

---

## 7. Links + structure

- Tag balance: div 18/18, details 13/13, table 3/3, ol 12/12, ul 14/14, h2 19/19, h3 28/28,
  p 77/77, li 105/105, tr/td/th/thead/tbody balanced — all OK (matches record §3's claim).
- Quiz JSON parses; id `y1-essential-skills-1-quiz` unchanged.
- Every internal link resolves on disk (including `../year-2/essential-skills-2.html`,
  `accounting.html`, `big-issues-in-economics-and-finance.html`, `../../assessments.html#problem-sets`).
- KaTeX: no math content added; no `\[ \]` delimiters anywhere; the only `$$` / `\(` occurrences
  are the pre-existing head-loader configuration strings. OK.
- `tools/check.py` exits 0 (record §3's claim confirmed).

---

## 8. Honesty checks

- Lessons D–F each carry an in-page provenance line marking them "authored in the August 2026
  repair batch (C-ES1); pending independent verification"; the pointer paragraph, callout,
  key-ideas and common-mistakes additions are likewise labelled. TRUE labelling.
- Both research citations (Eyal et al.; Feinberg & Willer) are labelled "Enrichment … not
  Imperial material" in-page. OK.
- All three new practice blocks carry the individual-substitution label; every new task is
  executable alone (verified by reading each task). OK.
- No claimed section, lesson or coverage that does not exist. The record's §8a proposals were
  applied verbatim to coverage; §8d correctly notes flashcards/bank now trail the hub (checked:
  no false claim made about them).

---

## 9. Findings

### CONFIRMED_DEFECT 1 — wrong direction in cross-reference ("above" for a section that is below)
- **File:** `content/year-1/essential-skills-1.html`, line 271 (lesson E, "Why it matters at work",
  first bullet).
- **Wrong text:** "Re-read the four-week case study above through this lens" — the referenced
  section ("Applied case study — the four-week group project rescue") is at line 484, *after*
  lesson E (and after the quiz). A reader following lesson E in order has not yet met the case
  study, and "above" sends them the wrong way.
- **Fix (old → new):** `Re-read the four-week case study above through this lens` →
  `Re-read the four-week case study later on this page through this lens` (or "below").

### CONFIRMED_DEFECT 2 — lesson D provenance line understates the pre-repair occurrences of the topic
- **File:** `content/year-1/essential-skills-1.html`, line 184; propagated from
  `docs/repair/phase3-G2-es1.md` evidence table row 3 (line 25).
- **Wrong text:** "Before this section, the topic appeared on this page only as a checklist row
  and one clause inside the emotional-intelligence table."
- **Why false:** "empathy" also appeared in the pre-existing learning-order paragraph (current
  line 67: "the interpersonal toolkit (empathy, feedback, identity, conversations, networking)").
  That paragraph pre-dates the batch: the audit's pre-repair line numbers (social-identity checkbox
  at 76, values checkbox at 77) map to current lines 80/81 with a shift of exactly 4 — precisely
  the 4 lines C-ES1 added above the checklist (pointer + 3-line callout) — so line 67 existed
  before the batch. The substantive classification ("mention only") still stands; the enumeration
  is what is wrong.
- **Fix (old → new):** `only as a checklist row and one clause inside the emotional-intelligence
  table` → `only as a checklist row, one word in the learning-order paragraph and one clause
  inside the emotional-intelligence table`. Corresponding correction in phase3-G2-es1.md row 3.

### CONFIRMED_DEFECT 3 — lesson F provenance line understates the pre-repair occurrences of "values"
- **File:** `content/year-1/essential-skills-1.html`, line 299; propagated from
  `docs/repair/phase3-G2-es1.md` evidence table row 6 (line 28), which itself inherits the
  fidelity audit's incomplete grep ("values occurs only at lines 7, 37, 61 and 77").
- **Wrong text:** "Before this section, \"values\" appeared on this page only in the meta
  description, the overview, a learning outcome and a checkbox label — naming, not teaching."
- **Why false:** "values" also appeared in the pre-existing learning-order paragraph (current line
  67: "then personality and values (the map of yourself)") — same line-shift evidence as Defect 2.
  Still naming-not-teaching, so the classification stands; the "only in" list is incomplete.
- **Fix (old → new):** `only in the meta description, the overview, a learning outcome and a
  checkbox label` → `only in the meta description, the overview, a learning outcome, the
  learning-order paragraph and a checkbox label`. Corresponding correction in phase3-G2-es1.md
  row 6. (Lesson E's parallel claim — "social identity" exactly once, as the checkbox label —
  was checked the same way and is TRUE.)

### CONFIRMED_DEFECT 4 — callout attributes emotional regulation to learning outcome 4
- **File:** `content/year-1/essential-skills-1.html`, line 72 (checklist-framing callout);
  inherited from `docs/repair/research-y1.md` lines 544–545.
- **Wrong text:** "…three additions: *emotional regulation at work* and *networking and building
  workplace relationships* (both traceable to the published module description and learning
  outcome 4…)".
- **Why false:** published LO4 (research-y1.md line 525) is "Utilise a variety of communication
  tools related to challenging conversations, feedback, and networking." — it supports networking
  but says nothing about emotional regulation. Emotional regulation is traceable to the published
  description and to LO2 ("…self-awareness in collaboration, emotional regulation, and
  leadership") and LO5. The page's own learning-outcomes list shows the same split.
- **Fix (old → new):** `(both traceable to the published module description and learning outcome
  4, but on no published content list)` → `(networking traceable to the published module
  description and learning outcome 4, emotional regulation to the description and learning
  outcomes 2 and 5 — but neither on any published content list)`. The same loose sentence in
  research-y1.md line 544–545 should be flagged to that file's owner.

### MINOR 1 — Q6 explanation extends the citation beyond what the lesson establishes
- **File:** `content/year-1/essential-skills-1.html`, line 451 (Q6 `explain`).
- The clause "neither cue-reading nor motivation alone closed the gap" is presented as a finding
  of "Eyal, Steffel and Epley's experiments". The paper's tasks did involve cue-based judgements
  (smiles, lies, expressions) on which perspective-taking gave no gain, and the broader Epley
  research programme supports the motivation point, but the specific paired claim as stated is
  looser than the lesson text (which claims only taking-vs-getting). The stored key and the
  distractor rejections are unaffected. No action required; tightening the sentence would be an
  improvement, not a correction.

### MINOR 2 — research-y1.md line 528 renders the prefix as "MAY include" (capitalised)
- The heading in research-y1.md capitalises MAY for emphasis, while the canonical byte-form
  (curriculum-research.json) and all page quotes use lowercase "may". The page quotes the
  canonical form, and the one place it adds emphasis is marked "emphasis added". No action
  required; noted so nobody later "corrects" the page against the research doc's heading.

### OK (checked, nothing wrong)
- All four blind quiz solves agree with keys; MC hygiene clean; key positions varied.
- All verbatim quotes byte-match; bullet ordinals correct; handbook locator correct.
- Minimal-group, SIT, ultimate-attribution-error, Schwartz, perspective-getting, moral-reframing
  and Argyris–Schön content all accurate against the standard literature.
- Coverage entries (3 repaired + 4 unchanged partials) all TRUE of the files.
- Links, tag balance, quiz JSON, KaTeX, check.py: clean.
- Enrichment and individual-substitution labelling: complete and honest.
- Assessment percentages and every other numeric claim recompute correctly (9/9).

---

*Verified 2026-08-08. No content file was modified; this report is the only file written.*
