# Phase 3 repair record — C-DB: Databases and Cloud Computing (BUSI50006)

Job key: **C-DB**. File owned and changed: `content/year-2/databases-and-cloud-computing.html` (plus this report). No other file touched.

## 1. Evidence table (built BEFORE any edit)

Published items are quoted verbatim from `docs/repair/research-y2.md` (§ BUSI50006, which byte-matches the Year 2 Programme Handbook 2025-26, p.38, source #16; the research doc hard-wraps some quotes mid-phrase — wording identical). Platform coverage judged from a full read of the hub as it stood before this repair, cross-checked against the module block in `docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` (audit: 8 dedicated / 2 partial / 0 absent of 10 recorded slugs).

### Published Module Content — 6 bullets

| # | Published bullet (verbatim) | Where taught on the hub (before repair) | Classification |
|---|---|---|---|
| 1 | "Relational structure and normal-form" | Lesson 1: 1NF/2NF/3NF with "key, whole key, nothing but the key", 5-step normalisation checklist, worked 3NF decomposition (clients/accounts/trades) with anomalies re-checked, practice 1 (2NF partial dependency) with solution, quiz MC, PS Q2 | substantively taught |
| 2 | "Primary and foreign keys" | Lesson 1 formal definitions + referential integrity; practice 2 (PK vs FK violation) with solution; quiz MC on REFERENCES; PS Q1 | substantively taught |
| 3 | "Joins" | Lesson 2: INNER vs LEFT semantics, m×k row-multiplication rule, runnable verified sqlite3 example (5676 aggregate hand-checked), practice 1 (double LEFT JOIN, WHERE-vs-ON trap, COALESCE) and 2 (4-row join count), quiz MC + numeric, PS Q3 | substantively taught |
| 4 | "SQL" | Lesson 2 querying (SELECT/JOIN/GROUP BY/HAVING/ORDER BY, verified outputs) + loading (CREATE TABLE with constraints, INSERT, executemany), pyrunner block, applied round-trip exercise, PS Q4 | substantively taught |
| 5 | "Non-SQL databases" | Lesson 3: four families with exemplars, ACID vs eventual consistency, scale-up vs scale-out, practice 1 (four datasets → four stores), PS Q5 | substantively taught (at the descriptive level the published outcome asks) |
| 6 | "Some approaches to cloud computing and storage" | Lesson 3: IaaS/PaaS/SaaS, object storage, metered pricing, verified cost example (£21.35; £72 counterfactual), reserved-vs-on-demand break-even (14.58 h), PS Q6 | substantively taught for the hedged "Some approaches" as published; the platform's own broader editorial slug `cloud-storage-and-compute` was rated PARTIAL by the audit (no storage classes/tiering, no warehouses/serverless, no regions/AZs) |

### Published learning outcomes — 5

| # | Published LO (verbatim) | Where taught (before repair) | Classification |
|---|---|---|---|
| 1 | "Understand the theory of relational databases" | Lesson 1 in full | substantively taught |
| 2 | "Build relational databases and use SQL to interact with them for management and analytic purposes" | Lessons 1–2 + applied round-trip exercise + PS Q1–Q4 | substantively taught |
| 3 | "Connect with SQL databases from R and / or Python" | Python end-to-end (sqlite3 connect/execute/iterate, driver-swap note, `pd.read_sql_query`, PS Q4(c) on placeholders); R explicitly scoped out on the hub and in the PS brief, consistent with `docs/assumptions.md` line 27 | substantively taught (Python branch of Imperial's own "and / or"); R exclusion transparently labelled — not a fidelity gap |
| 4 | "Describe the basic ideas behind non-SQL databases" | Lesson 3 (see bullet 5) | substantively taught. NOTE: the hub's LO paraphrase adds the unpublished clause "and when to prefer them" — provenance defect, repaired by disclosure (below) |
| 5 | "Discuss the concepts and techniques for storing data in the cloud and cloud computing" | Lesson 3 concepts fully; "techniques" breadth thin before repair (audit: storing-unstructured-data PARTIAL — decision taught, handling absent; cloud-storage-and-compute PARTIAL — cost model only) | partially taught on the "techniques" clause → upgraded (below) |

**Headline finding: no published item was at mention-only, checklist-only, or absent.** All 6 published bullets and 4 of 5 published LOs were substantively taught before this repair; LO5's "techniques" clause was partial via the two editorial slugs the audit rated PARTIAL. The audit's own verdict ("the most honest hub in the batch") stands. The genuine defects were (a) provenance: the 10-item checklist was presented without disclosure that Imperial publishes only 6 bullets, and the hub's LO4 paraphrase silently adds a clause; (b) the two thin areas feeding LO5/bullet 6.

## 2. Repairs applied (smallest sufficient form: sections on the existing page — no new lesson, no new page)

All additions; nothing removed or reworded except one sentence appended to the existing muted checklist paragraph. Every addition labelled "August 2026 repair batch (C-DB); pending independent verification".

1. **LO provenance note** (muted paragraph under Learning outcomes): quotes all five published LOs verbatim, flags "and when to prefer them" as the platform's addition, and notes Imperial writes "no-SQL"/"non-SQL", never "NoSQL". Resolves the `officialProvenance.contradictions` entry by disclosure (existing paraphrase preserved, per house rules).
2. **Checklist provenance note** (muted paragraph under the topic checklist): quotes the six published Module Content bullets verbatim; states the 10-item checklist is the platform's editorial expansion of a non-exhaustive published list; identifies the three no-bullet slugs (relational model, R/Python connectivity, storing unstructured data) as description/LO-derived and notes bullet 6 is split across the last two checklist items; states tick-state is study progress, not Imperial's syllabus. Directly implements the `officialProvenance.topics.note` requirement.
3. **One sentence appended** to the existing "three lessons" muted paragraph pointing to the new extension and honestly re-scoping what still belongs to the Imperial course (multi-region architecture, distributed warehouses at production depth).
4. **New section "Lesson 3 extension — approaches to cloud storage and handling unstructured data"**, upgrading the two audit-PARTIAL areas:
   - Approaches to cloud storage: block vs file vs object storage; storage classes and lifecycle rules; regions/availability zones and durability-by-replication; egress note. Definitions box.
   - Worked example (lifecycle tiering), every number verified: all-hot £46.00, all-cool £20.50, all-archive £5.00; cool-vs-hot retrieval break-even 2,600 GB; explicit limitation paragraph (real menus add per-request charges, minimum durations, restore tiers).
   - Managed and serverless compute: managed database (PaaS) as Lesson 2's pattern with the operations outsourced, managed warehouse (per-TB-scanned pricing), serverless as the endpoint of switch-it-off; utilisation as the decision rule.
   - Handling unstructured data: schema-on-write vs schema-on-read formally; runnable standard-library worked example (JSON documents of varying shape stored raw in SQLite, read with `dict.get` defaults, projected into a relational metadata catalogue, then queried in SQL) with expected output; interpretation paragraph (where silent data-quality bugs enter; the blob + catalogue production pattern; the projection as a design decision); Parquet aside labelled enrichment.
   - Practice: 3 questions — routine (tiered-bill computation), transfer (PDF + JSON-sidecar storage design, metadata-catalogue pattern, failure mode), interpretation-with-numbers (serverless vs flat-rate: cost, break-even, decision, principle) — all with full solutions.
5. **Key definitions**: 3 new bullets (storage class/lifecycle rule; schema-on-write vs schema-on-read; serverless), each tagged "(Lesson 3 extension, repair batch C-DB.)".
6. **Common mistakes**: 1 new bullet (tiering by per-GB price alone, ignoring retrieval; mistake pattern conditions-ignored).
7. **Quiz**: 2 new questions appended (existing 5 untouched — ids, answers, indices, array lengths preserved; quiz id unchanged). MC answer indices across the quiz now 2, 1, 1, 0 — varied.

## 3. Every number verified (python3, computed BEFORE printing)

| Claim | Computation | Result |
|---|---|---|
| All-hot storage | 2000 × 0.023 | 46.0 → £46.00 |
| All-cool | 2000 × 0.010 + 50 × 0.01 | 20.5 → £20.50 |
| All-archive | 2000 × 0.002 + 50 × 0.02 | 5.0 → £5.00 |
| Cool-vs-hot break-even | (46 − 20)/0.01 | 2600.0 GB |
| Practice 1 tiered | 200×0.023 + 1000×0.002 + 10×0.02 | 6.8 → £6.80 |
| Practice 1 all-hot | 1200 × 0.023 | 27.6 → £27.60 (float 27.599999… — decimal exact) |
| Practice 1 saving | 27.60 − 6.80 | 20.8 → £20.80 |
| Practice 3 serverless | 4 × 0.8 × 4 | 12.8 → £12.80 |
| Practice 3 break-even | 60 / 4 | 15.0 TB/month (team scans 4 × 0.8 = 3.2 TB) |
| Quiz Q6 | 500×0.002 + 30×0.02 | 1.6 → £1.60 |

Code example: extracted from the final HTML (entities decoded) and executed; stdout byte-matches the `expected-output` block (schema-on-read lines + catalogue counts ('BP', 2) / ('HSBA', 1) / ('SHEL', 1)). The pre-existing Lesson 2 sqlite3 example was re-extracted and re-run as a regression check: still passes, output byte-matches.

## 4. Quiz solves (independent, from the stems as written)

- **New Q6 (numeric).** Stem: 500 GB at £0.002/GB-month + 30 GB retrieved at £0.02/GB. Independent solve: 500×0.002 = 1.00; 30×0.02 = 0.60; total **1.60** (python3: 1.6). Stored key: `1.6`, tolerance 0.01 — **agrees**.
- **New Q7 (MC).** Stem: variably-structured filings stored as raw JSON text, structure imposed at analysis time. That is the definition of schema-on-read (schema-on-write validates at insertion; referential integrity and 3NF presuppose a declared schema). Independent answer: choice index **0**. Stored key: `0` — **agrees**.

Structural checks run on the final file: quiz JSON parses; every MC `patterns` array length equals its `choices` length with `null` at the keyed index; all HTML tags balanced; 10 topic checkboxes, quiz id, and `data-lesson-complete` id unchanged; 57 inline-math segments contain no raw `<`/`>`; no `$$` in content (the two `$$` occurrences are the KaTeX config line). No new page-level ids introduced (quiz questions carry no individual ids), so no `docs/id-baseline.json` collision surface.

## 5. Files changed

- `/Users/arvindthandi/efds-study-platform/content/year-2/databases-and-cloud-computing.html` — additions only, as itemised in §2.
- `/Users/arvindthandi/efds-study-platform/docs/repair/phase3-G4-db.md` — this report.

Not touched: `data/generated.js`, `data/assessments.js`, `data/parts/*` (module has no `.lessons.js` and none was needed — no new lesson created), all shared files listed in the house rules. `tools/build.py` not run; the central rebuild will pick up the two new quiz questions from the hub's inline JSON.

## 6. Unresolved / honest labels

- **R connectivity** remains deliberately out of scope; the existing honest label is preserved and the published LO's own "R and / or Python" wording means this is not a fidelity gap. No action.
- **Still excluded and now explicitly named on the hub:** multi-region architecture and distributed warehouses at production depth (appended sentence under the checklist). The audit's secondary omissions inside otherwise-dedicated topics (BCNF/4NF, FD closure; RIGHT/FULL OUTER joins, subqueries/CTEs, window functions; UPDATE/DELETE, indexing, EXPLAIN, transactions/isolation; hands-on NoSQL query syntax) are unchanged — they sit inside topics the audit already rated DEDICATED, are not published bullets, and repairing them would inflate a strong-fidelity module. Left as recorded audit notes.
- **Text/blob ingestion at scale** is taught as pattern + design exercise (metadata catalogue, practice 2), not as a large-corpus hands-on; the projects link to the news-sentiment project remains the hands-on route. File formats (Parquet) are a labelled enrichment aside only.
- Nothing claimed on the hub exceeds what is in the file as committed: every section, example, practice item and quiz question referenced above exists at the stated location.

## 7. PROPOSED CENTRAL UPDATES (for the orchestrator — I edited none of these files)

**docs/coverage-overrides.json** — replace the two PARTIAL entries:

```json
"y2-databases-and-cloud-computing/cloud-storage-and-compute": {
 "hubEvidence": "Lesson 3 extension (Aug 2026 repair batch C-DB): block/file/object storage distinguished; storage classes and lifecycle rules with a verified tiering example (all-hot £46.00 vs cool £20.50 vs archive £5.00 on 2,000 GB; cool-vs-hot retrieval break-even 2,600 GB); regions/availability zones and durability-by-replication; managed database, managed warehouse (per-TB-scanned) and serverless compute with a verified £12.80-vs-£60 flat-rate decision (break-even 15 TB/month); practice 1 and 3 with solutions; new quiz numeric (archive bill £1.60); common-mistakes bullet on tiering by price alone.",
 "note": "upgraded from partial in the August 2026 repair batch (C-DB); pending independent verification",
 "status": "substantively_taught"
},
"y2-databases-and-cloud-computing/storing-unstructured-data": {
 "hubEvidence": "Lesson 3 extension (Aug 2026 repair batch C-DB): schema-on-write vs schema-on-read taught formally; runnable verified standard-library worked example storing variably-shaped JSON documents raw in SQLite, reading with defaults, and projecting a relational metadata catalogue queried in SQL (expected output byte-verified); the blob-plus-catalogue production pattern named with its failure mode; practice 2 (5,000 PDFs + JSON sidecars design exercise) with full solution; new quiz MC on schema-on-read (answer index 0); Parquet aside labelled enrichment. Pre-existing decision-level coverage (object storage, PS Q5(c)) retained.",
 "note": "upgraded from partial in the August 2026 repair batch (C-DB); pending independent verification",
 "status": "substantively_taught"
}
```

**docs/FULL_CURRICULUM_FIDELITY_AUDIT.md** (BUSI50006 block):
- "Thin or missing topics" line: mark both THIN entries repaired — storing-unstructured-data now has JSON/document modelling, schema-on-read practice and a metadata-catalogue exercise (file formats remain enrichment-only; large-corpus text ingestion remains via the linked project); cloud-storage-and-compute now covers storage classes/lifecycle tiering, regions/AZs, managed warehouses and serverless at introductory level (production-depth architecture still excluded and said so on the hub).
- Per-topic coverage: storing-unstructured-data PARTIAL → DEDICATED; cloud-storage-and-compute PARTIAL → DEDICATED (both "pending independent verification", August 2026 repair batch C-DB).
- "Could a learner over-trust this module?" note may add: the checklist and LO list now carry explicit verbatim-published-list provenance notes, closing the paraphrase-presented-as-official risk recorded in officialProvenance.

**data/curriculum-research.json** (owner's decision, not mine): `officialProvenance.contradictions` for BUSI50006 can record that the hub now discloses both the "and when to prefer them" clause and the "no-SQL"/"non-SQL" spelling divergence on-page (August 2026 repair batch C-DB). The editorial LO4 paraphrase itself was preserved, per the preserve-all-content rule.

**docs/assumptions.md / data/uncertainties.js**: no change required — the Python-over-R assumption (line 27) is unchanged and remains disclosed on the hub and PS brief.

**Quiz/bank regeneration**: central rebuild will ingest the 2 new questions in `y2-databases-and-cloud-computing-quiz` (now 7 questions; existing 5 byte-identical).
