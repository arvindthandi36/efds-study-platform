# Year 1 official-baseline correction

Written 6 August 2026. Scope: **Year 1 only**. No other year was touched.

## Why this document exists

Until now the project's Year 1 curriculum record was built from the programme
specification plus web pages. On 6 August 2026 the **Imperial 2025-26 Year 1
Programme Handbook** was retrieved for the first time (44 pages, via the Box link
on `imperial.ac.uk/business-school/programmes/programme-information/`). It is the
only official source that publishes module descriptions, learning outcomes and
Module Content lists — the specification does not carry them.

Comparing the two exposed a **provenance defect, not a content defect**: material
presented as Imperial's official wording is in fact this project's own editorial
rewriting. The content is defensible and often better specified. The problem is
that it was labelled — and audited — as official.

**Nothing was deleted.** Every topic and outcome is retained and reclassified.

## Correction 1 — learning outcomes are paraphrases, and three modules carry an outcome Imperial does not publish

`learningOutcomes` in `data/curriculum-research.json` is **not** verbatim in any
Year 1 module. In three, the *count* is also wrong:

| Module | Published LOs | Recorded | Outcome recorded that Imperial does not publish |
|---|---|---|---|
| BUSI40001 Mathematical Foundations | **4** | 5 | "Recognise and exploit convexity and concavity in optimisation settings" — this is *content*, not a published outcome |
| BUSI40002 Probability and Statistics | **4** | 5 | "Apply maximum likelihood as a general estimation principle" — MLE appears in the description, not the outcomes |
| BUSI40003 Introduction to Data Science | **4** | 5 | "Manage analysis code reproducibly using Git, GitHub and Markdown" — content, not a published outcome |
| BUSI40004, 40005, 40006, 40007, 40008, 40012 | 4/4/5/5/4/5 | same | count correct; wording still paraphrased |

Worked comparison — BUSI40001 (handbook S3 p.30) against the saved record:

| Imperial, as published | This project's record |
|---|---|
| "Recognise matrix notation and have a good understanding of some of the main concepts from linear algebra." | "Manipulate matrices confidently and apply core linear algebra concepts such as rank, independence and eigenvalues" |
| "Solve basic problems requiring probabilistic thinking." | "Solve elementary problems that call for probabilistic reasoning" |
| "Solve problems using calculus." | "Apply single- and multivariable calculus techniques, including gradients, Hessians and Taylor approximations" |
| *(no counterpart)* | "Recognise and exploit convexity and concavity in optimisation settings" |
| "Apply mathematical thinking to key questions in economics and finance." | "Translate questions from economics and finance into precise mathematical form" |

**Classification applied:** `official-topic-paraphrase`, with the unpublished
outcomes named explicitly per module.

## Correction 2 — topic lists are editorial expansions of much shorter published lists

| Module | Published content items | Recorded slugs | Slugs with **no support in any official text** |
|---|---|---|---|
| BUSI40001 | 10 | 11 | — |
| BUSI40002 | **5** | 10 | **`sampling-and-sampling-distributions`, `point-estimation`** |
| BUSI40003 | 5 | 11 | — |
| BUSI40004 | **1 sentence** | 11 | — |
| BUSI40005 | 6 | 11 | — |
| BUSI40006 | 6 | 11 | — |
| BUSI40007 | 6 grouped | 14 | — |
| BUSI40008 | 7 grouped | 13 | — |
| BUSI40012 | **7** | 10 | **`reflective-practice`** |

Probability and Statistics is the sharpest case: **Imperial publishes five content
bullets; the platform lists ten topics**, two of which appear nowhere in any
official source.

**Classification applied:** `editorial-study-structure`, with unsupported slugs
named per module. They remain in the platform as study structure.

## Correction 3 — three published lists are expressly non-exhaustive

Imperial publishes these with explicit hedges, yet the platform renders all three
as fixed, closed, tickable checklists:

| Module | Imperial's own wording |
|---|---|
| BUSI40004 Big Issues | "topics **such as**" (a single sentence, not a list) |
| BUSI40006 Microeconomics 1 | "Topics covered **vary** but can include, **for example**" |
| BUSI40012 Essential Skills 1 | "Topics covered in this module **may include**" |

**Classification applied:** `uncertain-or-non-exhaustive`, recorded as
`publishedListIsExhaustive: false` with the exact hedging wording preserved.

## What changed on disk

- `data/curriculum-research.json` — an `officialProvenance` block added to each of
  the nine Year 1 modules. **Additive only**: no outcome, topic or slug removed.
  The block records the handbook page, the published counts against the recorded
  counts, the unpublished outcomes, the unsupported slugs, whether the published
  list is exhaustive, and the classification.
- `data/uncertainties.js`, `docs/assumptions.md` — updated so the register no
  longer implies the Year 1 lists are handbook-authoritative.
- `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` — a correction notice at the head of
  the Year 1 section.

**Deliberately not changed in this batch:** `data/curriculum-years.js` and the hub
checklists. `tools/gen_curriculum_years.py` copies an explicit field list, so the
new block does not reach runtime data, and the coverage/progress model was out of
scope by instruction. Re-rendering the checklists to show non-exhaustive status is
recorded as outstanding work.

## What this does to the fidelity audit

Part of the "gaps" measured in `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` were gaps
against **topics Imperial never published**. Year 1 per-module ratios must be
re-derived against the handbook before further repair. Two directions of error:

- **Overstated gaps** where the platform was marked short on an editorial topic.
- **Understated fidelity** where the platform teaches Imperial's actual five
  published bullets well but scored poorly against an invented ten.

This is recorded, not yet acted on. It does not affect Years 2-3, whose handbooks
have not been retrieved.

## Other official Year 1 detail now on record

Nine named module leaders (2025-26); exam durations (**BUSI40001 is a 3-hour
paper**; other examined Year 1 modules are 2-hour; BUSI40012 has no exam);
Imperial's own marking bands (Outstanding 85-100, Excellent 70-84, Good 60-69,
Satisfactory 50-59, Pass 40-49, Fail 0-39); compensation rules (band 30.00-39.99%,
capped at 15 ECTS per level, **Core Year 1 modules cannot be compensated**); and
2025-26 term dates. Full detail in `docs/repair/research-y1.md`.

**Verified absent** across both PDFs: no prerequisites, no reading lists, no
per-module contact hours, no ILO-to-assessment mapping, no exam format beyond
duration. Six of nine modules name no software at all.

**Re-checked 6 August 2026: no 2026-27 programme specification exists publicly.**
