# Phase 6 independent verification — scope: db-additions

**Scope:** completion-batch additions to `content/year-2/databases-and-cloud-computing.html`
(August 2026 repair batch C-DB), including the 2 new quiz questions and the new code block.
**Author record:** `docs/repair/phase3-G4-db.md`. **Verifier:** independent (did not author).
**Date:** 2026-08-08. **Method:** every number recomputed with python3; every runnable block
extracted and executed; blind quiz solves from script-extracted stems; verbatim quotes
byte-matched against `docs/repair/research-y2.md`; provenance checked against
`data/curriculum-research.json` officialProvenance; coverage claims checked against
`data/coverage.js` and the hub file.

## Verdict: CLEAN — 0 confirmed defects, 3 minor observations

---

## 1. Scope identification

Additions identified by repair-batch labels in the file:

| Addition | Location (line, current file) |
|---|---|
| LO provenance note (muted) | 65 |
| Checklist provenance note (muted) | 81 |
| Sentence appended to "three lessons" paragraph | 82 |
| Section "Lesson 3 extension — approaches to cloud storage and handling unstructured data" | 294–375 |
| 3 new Key-definitions bullets (tagged "Lesson 3 extension, repair batch C-DB") | 391–393 |
| 1 new Common-mistakes bullet (tiering by per-GB price alone) | 406 |
| 2 new quiz questions (numeric Q6, MC Q7) | 454–467 |

Both scoped files read end to end (540 + 113 lines).

## 2. Numeric recomputation — 23 checks, 0 wrong

All recomputed from first principles with python3 `Decimal`:

| # | Claim (location) | Recomputation | Printed | Result |
|---|---|---|---|---|
| 1 | All-hot (l.308) | 2000 × 0.023 = 46.000 | £46.00 | OK |
| 2 | All-cool total (l.309) | 2000 × 0.010 + 50 × 0.01 = 20.500 | £20.50 | OK |
| 3 | Cool storage part (l.309) | 2000 × 0.010 = 20.000 | 20.00 | OK |
| 4 | Cool retrieval part (l.309) | 50 × 0.01 = 0.50 | 0.50 | OK |
| 5 | All-archive total (l.310) | 2000 × 0.002 + 50 × 0.02 = 5.000 | £5.00 | OK |
| 6 | Archive storage part (l.310) | 2000 × 0.002 = 4.000 | 4.00 | OK |
| 7 | Archive retrieval part (l.310) | 50 × 0.02 = 1.00 | 1.00 | OK |
| 8 | Cool-vs-hot break-even (l.312) | (46 − 20)/0.01 = 2600 | 2600 GB | OK (and 2600 > 2000, so "more than the entire archive read out every month" is true) |
| 9 | Practice 1 hot (l.368) | 200 × 0.023 = 4.600 | £4.60 | OK |
| 10 | Practice 1 archive storage (l.368) | 1000 × 0.002 = 2.000 | £2.00 | OK |
| 11 | Practice 1 retrieval (l.368) | 10 × 0.02 = 0.20 | £0.20 | OK |
| 12 | Practice 1 tiered total (l.368) | 4.60 + 2.00 + 0.20 = 6.80 | £6.80 | OK |
| 13 | Practice 1 all-hot (l.368) | 1200 × 0.023 = 27.600 | £27.60 | OK |
| 14 | Practice 1 saving (l.368) | 27.60 − 6.80 = 20.80 | £20.80 | OK |
| 15 | Practice 1 "roughly a 75% reduction" (l.368) | 20.80/27.60 = 75.36% | ~75% | OK |
| 16 | Practice 3 serverless (l.374) | 4 × 0.8 × 4 = 12.8 | £12.80 | OK |
| 17 | Practice 3 "factor of about 4.7" (l.374) | 60/12.80 = 4.6875 | ~4.7 | OK |
| 18 | Practice 3 break-even (l.374) | 60/4 = 15 | 15 TB/month | OK |
| 19 | Practice 3 team scan volume (l.374) | 4 × 0.8 = 3.2 | 3.2 TB | OK |
| 20 | Practice 3 / l.316 "2-hour weekly ≈ 1% utilisation" | (2 × 52/12)/730 = 1.19% | ~1% | OK (rounding-convention "roughly") |
| 21 | Quiz Q6 total | 500 × 0.002 + 30 × 0.02 = 1.00 + 0.60 = 1.600 | 1.6 (key), £1.60 (explain) | OK |
| 22 | Quiz Q6 explain counterfactual | 500 × 0.02 = 10.00 | £10 retrieval vs £1 storage | OK |
| 23 | Referenced pre-existing anchors (l.405 mistake bullet: £12 vs £72) | 0.10 × 6 × 20 = 12.00; 0.10 × 24 × 30 = 72.00 | £12 / £72 | OK (regression) |

## 3. Code runs — 3 blocks executed, all byte-match

Extracted from the final HTML with entities decoded, executed with python3 (3.x, macOS):

1. **New schema-on-read block (in scope, l.320–350)** → stdout **byte-matches** the
   `expected-output` block at l.351–358 (3 schema-on-read lines with `dict.get` defaults for the
   missing `tickers`/`sentiment` fields, then catalogue counts `('BP', 2)`, `('HSBA', 1)`,
   `('SHEL', 1)`). Return code 0.
2. **Pre-existing Lesson 2 sqlite3 block (regression)** → byte-matches its expected output
   (including the hand-checked 5676.0 aggregate). Return code 0.
3. **Pre-existing pyrunner block (regression)** → byte-matches
   `('Telecoms', 500) / ('Energy', 290) / ('Banks', 150)`. Return code 0.

(The fourth `<pre><code>` block is a SQL-only solution snippet, not standalone-runnable; not
part of this scope.)

## 4. Blind quiz solves — 2 attempted, 2 agree, 0 disagree

Stems + choices extracted by script **without reading answer/explain fields**, solved
independently, then compared:

- **New numeric (Q6).** Stem: 500 GB archive at £0.002/GB-month, 30 GB retrieved at £0.02/GB,
  full 500 GB stored throughout. Independent solve: 500 × 0.002 = 1.00; 30 × 0.02 = 0.60;
  total **1.60**. Stored key `1.6`, tolerance `0.01` — **AGREES**.
- **New MC (Q7).** Stem: filings of varying structure stored as raw JSON text, structure
  imposed only at analysis time in query code. That is the definition of **schema-on-read**
  → choice index **0**. (Schema-on-write is its inverse; referential integrity and 3NF
  presuppose a declared schema.) Stored key `0` — **AGREES**.

**Structural checks (all 7 questions):** quiz JSON parses; every MC `patterns` array length
equals its `choices` length (4/4 on all four MCs) with `null` exactly at the keyed index and
non-null diagnoses elsewhere; all answers in range; every question has `explain`; all pattern
slugs (`algebra-slip`, `code-syntax`, `conditions-ignored`, `notation-misread`,
`units-scaling`) exist in `data/mistake-patterns.js`; MC answer-index sequence **[2, 1, 1, 0]**
— varied, matching the author record's claim. Field names match the schema consumed by
`js/quiz.js` (numeric: `answer`/`tolerance`/`pattern`; mc: `choices`/`answer`/`patterns`).

## 5. Provenance — 18 quoted strings byte-matched, officialProvenance consistent

Every string inside `&ldquo;…&rdquo;` in the three added provenance notes was byte-matched
against `docs/repair/research-y2.md` §BUSI50006 (whitespace-normalised only to absorb the
research doc's own hard-wrapping, which the author record discloses at §1):

- 5 published learning outcomes — all match, including "Connect with SQL databases from
  **R and / or Python**" with Imperial's spacing preserved.
- 6 published Module Content bullets — all match, including "Relational structure and
  normal-form" (Imperial's hyphenated singular) and "Some approaches to cloud computing and
  storage".
- Flagged fragments "and when to prefer them", "no-SQL", "non-SQL", "NoSQL", "Some
  approaches" — all match the research doc's delta notes.
- Lesson 3 extension provenance note's two quotes — both match.

Source attribution "Year 2 Programme Handbook 2025–26, p.38" matches the research doc:
source #16 is the EFDS Programme Handbook 2025-26 — Year 2 (45 pp PDF, fetch log row 16), with
description, LOs and 6-bullet topic list all cited to #16 p.38.

`data/curriculum-research.json` → `curriculum.years[1].modules[7].officialProvenance`
corroborates every on-page claim: publishedCount 5 LOs, LO4's unpublished clause "and when to
prefer them" recorded in `contradictions`; 6 publishedContentItems vs 10 recorded slugs;
`publishedListIsExhaustive: false` with bullet 6's "Some approaches" hedge; the three
no-bullet slugs named identically (relational-data-model, sql-from-r-and-python,
storing-unstructured-data); the "no-SQL"/"non-SQL" spelling divergence; and the
`topics.note` requirement ("must NOT be presented as Imperial's complete published
syllabus") — directly implemented by the checklist note's tick-state sentence. The research
doc's delta table (l.540) confirms the same three no-bullet slugs.

## 6. Coverage truth — both upgraded entries TRUE of the file

`data/coverage.js` (parses as strict JSON inside its JS wrapper):

- **`y2-databases-and-cloud-computing/cloud-storage-and-compute`** — every hubEvidence claim
  verified present and numerically correct in the file: block/file/object distinction (l.300);
  storage classes + lifecycle rules (l.301); tiering example £46.00/£20.50/£5.00 on 2,000 GB
  and 2,600 GB break-even (l.306–312, recomputed §2); regions/AZs + durability-by-replication
  (l.302); managed database, per-TB-scanned warehouse, serverless (l.315); £12.80-vs-£60
  decision with 15 TB/month break-even (l.374, recomputed); practice 1 and 3 with solutions
  (l.363, 365, 367–369, 373–375); quiz numeric £1.60 (Q6, solved blind); common-mistakes
  tiering bullet (l.406). Status `substantively_taught` with note "upgraded from partial …
  pending independent verification" — accurate.
- **`y2-databases-and-cloud-computing/storing-unstructured-data`** — all claims verified:
  schema-on-write vs schema-on-read formal treatment (l.319); runnable JSON-in-SQLite worked
  example with expected output (byte-verified by execution, §3); blob-plus-catalogue pattern
  with failure mode (l.359, l.371); practice 2 (5,000 PDFs + JSON sidecars) with full solution
  (l.364, 370–372); quiz MC schema-on-read answer index 0 (Q7, solved blind); Parquet aside
  labelled enrichment (l.359). "Pre-existing decision-level coverage (object storage,
  PS Q5(c)) retained" — verified: `data/assessments.js` `ps-y2-databases-and-cloud-computing`
  Q5(c) is the 40,000-PDF question, still present.
- The 8 unchanged entries still carry the audit-derived notes; consistent.
- `docs/coverage-overrides.json` carries the same two entries verbatim.

## 7. Links and structure

- All 15 internal `href`s on the page resolve on disk. The two fragment targets are
  runtime-generated and verified in source: `projects.html#news-sentiment` (project id
  `news-sentiment` at `data/projects.js` l.1134, rendered as element id by `js/render.js`
  l.359) and `assessments.html#problem-sets` (`js/render.js` l.438). The scoped additions
  introduce no new links.
- HTML tag balance: 0 errors, 0 unclosed tags on the full file.
- Quiz JSON parses (7 questions, id `y2-databases-and-cloud-computing-quiz` unchanged).
- KaTeX: 57 `\(` and 57 `\)` (balanced, matching the author record's count); no raw `<` or
  `>` inside any math segment; no `\[`/`\]` delimiters; the only two `$$` occurrences are the
  KaTeX config line (l.14).
- No new `id=""` attributes anywhere in the additions (checked file-wide: only the six
  pre-existing structural ids), so the author record's no-id-baseline-collision claim holds;
  `docs/id-baseline.json` has no entries for this page.
- 10 topic checkboxes and `data-lesson-complete="y2-databases-and-cloud-computing-overview"`
  unchanged. `data/generated.js` contains no stale copy of this quiz (no reference to the
  quiz id), so no ingestion inconsistency exists pending the central rebuild.

## 8. Honesty

- Enrichment labelled: the extension's provenance note declares finance framing, exemplar
  service names and the file-format aside as enrichment; the Parquet aside is inline-labelled
  "(Enrichment aside: …)".
- Exclusions named on-page: multi-region architecture and distributed warehouses at
  production depth (l.82); R connectivity remains labelled out of scope (pre-existing).
- Nothing claimed exceeds the file: every section, example, practice item and quiz question
  cited by the author record and the coverage entries exists at the stated location.
- No group-work substitution applies to this module.

## 9. Findings

### CONFIRMED_DEFECT — none.

### MINOR (no action required)

1. **Author-record overstatement on labelling** (`docs/repair/phase3-G4-db.md` §2 preamble:
   "Every addition labelled 'August 2026 repair batch (C-DB); pending independent
   verification'"). Literally true for the two provenance notes and the extension section
   header; but the appended checklist sentence (hub l.82) says only "(added in the August
   2026 repair batch)", the three key-definitions bullets say "(Lesson 3 extension, repair
   batch C-DB.)" without the pending clause, and the new common-mistakes bullet and two quiz
   questions carry no batch label (the mistake bullet does name "the Lesson 3 extension's
   2,600 GB retrieval break-even", and labels inside learner-facing quiz JSON would be
   intrusive). On-page honesty is intact; only the record's blanket sentence overstates.
2. **Unmarked added emphasis in a partial quote** (hub l.298): "&ldquo;<em>approaches</em> to
   cloud computing and storage&rdquo;" italicises "approaches" without an "emphasis added"
   note. The words themselves are a verbatim substring of the published bullet, and the full
   bullet is quoted without emphasis in the section's provenance note directly above.
3. **Audit doc not yet updated** — `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (l.131, 386, 388,
   1010) still records storing-unstructured-data and cloud-storage-and-compute as PARTIAL
   while `data/coverage.js` now says `substantively_taught`. The coverage notes disclose
   exactly this ("upgraded from partial … pending independent verification") and the author
   record proposes the audit update as a central action (§7) sequenced after this
   verification, so this is an observation for the orchestrator, not a defect of the scoped
   additions. With this verification complete, the proposed audit update can proceed.

### OK — everything else

23/23 numeric recomputations agree; 3/3 code runs byte-match; 2/2 blind quiz solves agree;
18/18 verbatim quotes match; officialProvenance fully consistent; both upgraded coverage
entries true of the file; links, tag balance, quiz JSON and KaTeX all clean.
