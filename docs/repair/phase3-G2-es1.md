# Phase 3 repair record — C-ES1: Essential Skills 1 (BUSI40012)

Job key: **C-ES1**. File owned: `content/year-1/essential-skills-1.html` (plus this report).
Completes the ES1 sub-scope that the original G2 batch recorded as "entirely untouched"
(`docs/repair/phase3-G2.md`, "Undone vs the G2 brief", item 2).

All new content is marked in-page "authored in the August 2026 repair batch (C-ES1);
pending independent verification". No shared file was edited. No lesson pages were created,
no ids/slugs/URLs changed, no existing content removed or reworded — additions and honest
framing only.

---

## 1. Evidence table (built BEFORE any edit)

Published Module Content (2025–26 Year 1 Programme Handbook, S3 p.41), quoted verbatim from
`docs/repair/research-y1.md` lines 528–535. The list is expressly non-exhaustive: it is
prefixed "Topics covered in this module may include" (canonical byte-form per
`data/curriculum-research.json` → officialProvenance.topics.nonExhaustiveWording).

| # | Published bullet (verbatim) | Platform coverage BEFORE this repair (judged from a full read of the hub) | Classification (before) |
|---|---|---|---|
| 1 | "Self awareness, emotional intelligence and performance" | Core lesson A: four-domain EI model as a 2×2 with the recognition-before-regulation ordering argued; Johari window; week-long trigger-log protocol; 2 practice scenarios with substantive model responses; quiz Q1, Q3 | **substantively taught** |
| 2 | "The impact of personality types on working style" | No framework teaching. Applied twice: case-study part (1) diagnoses divide-and-conquer vs align-first vs written-reflection styles with a model analysis; common-mistakes bullet on personality-test literalism | **partially taught** |
| 3 | "Understanding and developing empathetic capabilities" | One clause ("including empathy") inside the EI table, one word in the learning-order paragraph, plus the checklist row. No frameworks, no example, no practice | **mention only** | <!-- Phase 6 corrected: learning-order mention added --> |
| 4 | "How to effectively give and invite feedback" | Core lesson B: SBI step by step with a bad/good contrast pair; Stone & Heen's three feedback types and the narrow-question technique; 2 scenarios with full model responses; quiz Q2, Q5 | **substantively taught** |
| 5 | "Understanding what social identity theory (SIT) is and why it matters" | The phrase "social identity" occurred exactly once on the page — as its own checkbox label (confirmed by grep, consistent with the audit's line-numbered finding) | **checklist only** |
| 6 | "Values, and the impact differing values can have on communication and decision making" | "Values" occurred only in the meta description, the overview, the learning-order paragraph, learning outcome 3 and the checkbox label — naming, never teaching | **checklist only** | <!-- Phase 6 corrected: learning-order mention added --> |
| 7 | "How to manage challenging conversations for more effective collaboration" | Core lesson C: three-conversations model (Stone, Patton & Heen); 5-step method box; credit-taking scenario diagnosed layer by layer then redrafted; quiz Q4 | **substantively taught** |

Re-derivation agrees with the brief and with `docs/coverage-overrides.json` as it stood:
**3 substantively taught (1, 4, 7) / 1 partial (2) / 3 mention-or-checklist only (3, 5, 6)**.

Non-published editorial checklist rows (not Imperial bullets, so not repair targets):
`emotional-regulation-at-work` (partial), `networking-and-relationships` (partial, one
paragraph in lesson C), `reflective-practice` (partial; traceable only to the assessment
line — appears in no published content list, outcome or description).

---

## 2. Repairs applied (smallest sufficient form: substantive sections on the existing page)

The module is non-quantitative; "worked example" here means a fully worked scenario/dialogue
analysis with a model solution, per the method note's "formal treatment where appropriate".
No new lesson pages (so no `data/parts/*.lessons.js` registration and no roster row is
required); no new quiz block (the existing quiz `y1-essential-skills-1-quiz` was extended
in place, preserving all five existing questions byte-for-byte).

### 2a. Honest checklist framing (hub lines ~70–73)
`box connect` callout before the topic checklist, modelled on
`big-issues-in-economics-and-finance.html` line 70: quotes the expressly open-ended heading
("Topics covered in this module may include", emphasis marked as added), decomposes the ten
rows into seven published bullets + three editorial additions (naming which, with their
traceability), and states that ticking all ten boxes cannot certify coverage of a
non-exhaustive module. Labelled "(Framing note authored in the August 2026 repair batch,
C-ES1.)"

### 2b. Core lesson D — "Understanding and developing empathetic capabilities" (lines ~183–250)
Serves published bullet 3 (previously mention only). Content: three-component decomposition
(cognitive empathy / affective empathy / empathic concern) as a table with per-component
failure modes; the two boundary statements (empathy ≠ agreement; empathy ≠ fixed trait);
the perspective-taking vs perspective-getting result (Eyal, Steffel & Epley 2018, labelled
in-page as platform enrichment); a 4-step "loop" method box (open question → paraphrase →
check → respond); a worked example run twice — the imagination-only attempt with its failure
analysed, then the loop attempt as an annotated dialogue — with interpretation and a bridge
to lesson A's blind spot; three honest limitations (no mind-reading; in-group asymmetry,
bridged to lesson E; affective empathy scales badly). Practice: 2 individual tasks (routine
scenario + a self-verifying solo paraphrase drill as transfer) with 2 model responses.
Practice block carries the individual-substitution label (see §5).

### 2c. Core lesson E — "Understanding what social identity theory (SIT) is and why it matters" (lines ~251–297)
Serves published bullet 5 (previously checklist only). Content: the three processes
(categorisation → identification → comparison, with positive distinctiveness) in a method
box; the minimal group experiments (Tajfel and colleagues, Bristol, 1971 — trivial
assignment, anonymity, no history/contact/self-interest, matrix allocations) as the worked
evidence, with the maximising-difference result and its interpretation; four "why it matters
at work" applications (fault-lines re-reading the existing case study; Pettigrew's ultimate
attribution error; the group edition of lesson C's identity conversation; recategorisation /
superordinate goals as the counter-move, connecting lesson C's joint problem statement);
three limitations including an explicit anti-fatalism note. Practice: 2 individual tasks
(mechanism-and-intervention scenario + a falsifiable self-audit as transfer) with 2 model
responses.

### 2d. Core lesson F — "Values, and the impact differing values can have on communication and decision making" (lines ~298–362)
Serves published bullet 6 (previously checklist only). Content: value defined
(trans-situational principle; vs attitudes and goals); espoused vs operative values (Argyris
& Schön); Schwartz's ten values / four clusters as a table with the two opposition axes;
values masquerading as factual disagreements; moral reframing evidence (Feinberg & Willer,
labelled as platform enrichment) with a same-tool-pitched-twice micro-example; an explicit
ethical boundary (visible-framing test); a worked decision example (two internship offers
where analysis ties) with a 4-step values-explicit decision protocol in a method box and an
interpretation bridging back to group conflict; three limitations (self-report instruments;
priorities not categories; the framework ranks no value set as correct). Practice: 3
individual tasks (reframing drill = routine; values audit = the labelled individual
equivalent of in-class values work; diagnosis transfer using lesson C's joint problem
statement) with 3 model responses.

### 2e. Supporting additions
- Recommended-learning-order pointer paragraph (line ~68) mapping topics to lessons A–F and
  labelling D–F as C-ES1, pending verification.
- Key ideas box: 3 new bullets (empathy triad + perspective-getting; SIT processes + minimal
  groups + recategorisation; Schwartz axes), marked "(These three entries added in the
  August 2026 repair batch, C-ES1.)"
- Common mistakes: 3 new bullets (empathy mistaken for agreement; values projection;
  social-identity fatalism), marked likewise.
- Quiz: 4 new MC questions appended (see §4).

---

## 3. Numbers verified

The module and all new content are non-quantitative; no computed numeric answers exist to
verify by python3. Every factual figure stated in new content was cross-checked against the
evidence base:

| Claim in new content | Check |
|---|---|
| "15% in-class activities; 30% group project" (lesson D practice label) | Matches published split "15% In-class activities; 35% Individual reflective journal entries; 20% Individual peer review; 30% Group Project" (research-y1.md lines 537–539) |
| Published list prefix "Topics covered in this module may include" | Byte-matches `curriculum-research.json` officialProvenance wording; the exact byte-form occurs 3× in the file (the three lesson provenance lines). The framing callout quotes the same words with added `<strong>` emphasis on "may", marked "emphasis added" |
| Bullet quotes in the three provenance lines | Byte-match research-y1.md lines 531, 533, 534 (verified by string count against the file: each occurs exactly once, plus the lesson D h2 which reuses bullet 3's wording as its title) |
| Eyal, Steffel & Epley 2018, "around twenty-five experiments", perspective-getting | Matches the published paper (J. Pers. Soc. Psychol. 114(4); 25 experiments) — labelled enrichment in-page |
| Tajfel et al., Bristol, 1971; Klee/Kandinsky and dot-estimation cover stories; no self-allocation; maximising-difference result | Matches Tajfel, Billig, Bundy & Flament (1971) — described qualitatively, no invented Ns |
| Schwartz: ten values, four clusters, hedonism between self-enhancement and openness; two opposition axes | Matches Schwartz's published circumplex |
| Bullet ordinals "third / fifth / sixth published bullet" in provenance lines | Match the seven-bullet order at research-y1.md lines 529–535 |

QC: `tools/check.py` exits 0 after the edits (link resolution, script includes, quiz JSON
parse + answer ranges + site-wide id uniqueness, data-topic slug match). Tag-balance and
quiz-JSON validity also verified directly (div 18/18, details 13/13, table 3/3, ol 12/12,
ul 14/14; quiz parses with 9 questions, every `patterns` length = choices length = 4, every
answer in range). No math was added, so no KaTeX delimiters to check (the only `$$` / `\(`
in the file are the pre-existing head-loader config).

---

## 4. Quiz solves (each solved independently from the stem as written, then compared to the stored key)

Existing five questions untouched (stored keys 1, 2, 2, 1, 1 preserved byte-for-byte). New
questions are conceptual (non-numeric), so the independent solves are reasoned, not
computed:

| Q | Stem (abbreviated) | Independent solve | Stored key | Agree |
|---|---|---|---|---|
| 6 | Quiet teammate — which move most reliably improves accuracy about their thoughts? | The evidence route to interpersonal accuracy is getting the perspective: asking directly, then paraphrase-and-check. Imagining raises confidence, not accuracy; cue-watching and motivation alone do not close the gap. → choice "Ask them directly, then paraphrase and check" = index **3** | 3 | YES |
| 7 | Why are the minimal group experiments striking evidence for SIT? | The design removed competition, history, contact and self-interest; favouritism (including difference-maximising) appeared anyway — so it appears "even when assignment is trivial and members are anonymous…" = index **0**. The "only when…" options each restate an explanation the design eliminated | 0 | YES |
| 8 | Reuse last year's tested structure vs try an unconventional one — which Schwartz axis? | Tested/safe = security + tradition = conservation; novelty for its own sake = stimulation + self-direction = openness to change; these are the opposing poles → index **2** | 2 | YES |
| 9 | Persuade a security-minded teammate to adopt a tool you value for novelty | Moral reframing: frame in the listener's values (reliability, recoverability, risk), claims must be true → index **1**. (a) is the self-framed spontaneous error; (c) misdiagnoses a values dispute as factual; (d) confuses "not settled by facts alone" with "unresolvable" | 1 | YES |

New answer indices 3, 0, 2, 1 — all four positions used; combined page distribution is now
1, 2, 2, 1, 1, 3, 0, 2, 1.

---

## 5. Individual-substitution labelling (house rule: no group/oral/participation activities)

Imperial assesses BUSI40012 by 15% in-class activities, 35% reflective journal, 20% peer
review of a journal, 30% group project. Every new practice block opens with a muted label
stating that the tasks are "this platform's individual substitutions, not Imperial's
assessment tasks" (lesson D names the in-class/group percentages; lessons E and F carry the
same label; lesson F's values audit is explicitly labelled "an individual equivalent of
in-class values exercises"). All new practice is executable alone: written scenario
analyses, a solo paraphrase drill self-verified against the speaker's own continuation, a
self-audit, a reframing drill and a values audit. Nothing new requires a partner, a group or
oral participation.

---

## 6. Files changed

| File | Change |
|---|---|
| `/Users/arvindthandi/efds-study-platform/content/year-1/essential-skills-1.html` | 325 → 551 lines. Added: checklist-framing callout; learning-order pointer; Core lessons D, E, F (each with provenance line, frameworks, worked example, limitations, individually-substituted practice with model solutions); 3 key-ideas bullets; 3 common-mistakes bullets; 4 quiz questions appended to the existing quiz block. Nothing removed or reworded; all existing ids, slugs, data-topics, quiz id, answer indices and array lengths preserved. |
| `/Users/arvindthandi/efds-study-platform/docs/repair/phase3-G2-es1.md` | This report (new). |

Not touched (deliberately): `data/parts/module-y1-essential-skills-1.js` (outside ownership;
its flashcards/bank now trail the hub — see §8), all shared/coverage/audit files, all
generated files, `tools/build.py` never run.

---

## 7. Unresolved — honest labels applied, and what remains open

- **Personality types and working style (published bullet 2) remains partially taught.**
  The brief scoped this job to the mention-only published items; no framework section was
  added and the page does not claim one. The coverage-override should stay
  `partially_taught`.
- **Networking, emotional regulation, reflective practice** (editorial, non-published rows)
  remain partial, exactly as the existing overrides record. The new framing callout now
  tells the learner plainly which rows are editorial.
- **No reflective-journal template, exemplar or rubric** exists on the platform, though 55%
  of the official mark runs through the journal + peer review (audit-flagged). Out of
  C-ES1's scope; left for a future batch — the assessment section's existing honest
  description stands.
- **Term badge says "Autumn term"** while the 2025-26 handbook's structure table, skills map
  and outline ordering all place the module in Spring (research-y1.md §5C). The badge
  follows the spec's authority rule used platform-wide, so I did not change it; the
  uncertainty-note strengthening belongs to the orchestrator (see §8).
- All three new lessons and every supporting addition are marked in-page as authored in the
  August 2026 repair batch (C-ES1), **pending independent verification** — no verified
  status is claimed anywhere.

---

## 8. PROPOSED CENTRAL UPDATES (for the orchestrator — I edited none of these files)

### 8a. `docs/coverage-overrides.json` — replace these three entries
```json
"y1-essential-skills-1/developing-empathy": {
  "status": "substantively_taught",
  "hubEvidence": "(Core lesson D: three-component empathy model as a table with failure modes; empathy-is-not-agreement and not-a-fixed-trait boundaries; perspective-taking vs perspective-getting evidence; 4-step listening loop method box; worked example run twice - imagination pass analysed as a failure, then the loop as an annotated dialogue; 3 limitations; 2 individual practice tasks with model responses; quiz Q6.)",
  "note": "repaired in August 2026 batch C-ES1; pending independent verification"
},
"y1-essential-skills-1/social-identity-theory": {
  "status": "substantively_taught",
  "hubEvidence": "(Core lesson E: categorisation/identification/comparison method box with positive distinctiveness; minimal group experiments worked in detail including the maximising-difference result; four workplace applications incl. ultimate attribution error and recategorisation; anti-fatalism limitations; 2 individual practice tasks with model responses; quiz Q7.)",
  "note": "repaired in August 2026 batch C-ES1; pending independent verification"
},
"y1-essential-skills-1/values-and-decision-making": {
  "status": "substantively_taught",
  "hubEvidence": "(Core lesson F: values defined incl. espoused vs operative; Schwartz ten values / four clusters table with the two opposition axes; moral-reframing evidence with a pitched-twice micro-example and an explicit ethics boundary; worked internship decision with a 4-step values-explicit protocol; limitations; 3 individual practice tasks with model responses; quiz Q8-Q9.)",
  "note": "repaired in August 2026 batch C-ES1; pending independent verification"
}
```
Leave `personality-and-working-style`, `networking-and-relationships`,
`emotional-regulation-at-work` and `reflective-practice` as `partially_taught` (unchanged).

### 8b. `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md`
- BUSI40012 published-item row: 7 published → now 6 dedicated / 1 partial / 0 mention /
  0 absent (was 3/1/3/0); editorial-topic shape 3 ded / 4 partial / 0 mention of 10
  (was 3/4/3).
- The "Could a learner over-trust this module? YES" finding should be revisited after
  independent verification: social-identity-theory, values and empathy are no longer
  checkbox-only, and the checklist now carries the non-exhaustive framing callout the
  finding asked for. The absent journal template/rubric point still stands.

### 8c. `docs/assumptions.md` / `data/uncertainties.js`
- Strengthen the BUSI40012 term note per research-y1.md §5C: the Spring placement is in the
  handbook's structure table, skills-mapping grid and module-outline ordering, not merely
  the timetable; both prospectus pages say "Autumn, Spring, Summer term". Keeping the
  spec's Autumn is a rule choice and should be described as such.
- Record that the hub's checklist is now explicitly framed as a study scaffold over an
  expressly non-exhaustive published list (the render-as-closed-checklist defect recorded
  for BUSI40004/40006/40012 is now addressed for 40012).

### 8d. `data/parts/module-y1-essential-skills-1.js` (owned by a future batch, not C-ES1)
Flashcards and the question bank predate lessons D–F; a future batch could add cards/bank
items for the empathy triad, minimal groups and the Schwartz axes. Nothing there is now
wrong — merely thinner than the hub.
