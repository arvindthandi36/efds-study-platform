# Phase 6 independent verification — scope `g7-io-health-dev`

**Verifier:** independent (did not author any of this material). **Date:** 8 August 2026.
**Scope:** the G7-added sections (identified by their "August 2026 repair batch (G7)" labels) of
`content/year-3/industrial-organisation.html`, `content/year-3/health-economics.html`,
`content/year-3/development-economics.html`, including their new quiz questions, checked against the
claims in `docs/repair/phase3-G7.md`.
**Method:** blind quiz extraction and solving FIRST (script printed only stem+choices; answers solved
independently in python3 before any file was read in full), then full end-to-end reads, full numeric
recomputation in python3, execution of every runnable code block, byte-matching of every verbatim
quote against `docs/repair/research-y3-econ-a.md`, comparison against the three `officialProvenance`
blocks in `data/curriculum-research.json`, coverage-truth checks against `data/coverage.js`,
problem-set duplication checks against `data/parts/assessments-ps-year3-a.js` / `-b.js`, and
structural checks (tag balance, quiz JSON, KaTeX hygiene, link resolution).

## Verdict: DEFECTS_FOUND — 2 confirmed defects, 3 minor notes; all platform arithmetic clean

---

## 1. CONFIRMED_DEFECT — misdescribed headline figure of a named canonical paper (Bloom et al.)

- **File:** `content/year-3/development-economics.html`, line 338 (Core lesson 8, "Firms" paragraph
  — a G7-added section).
- **Wrong text:** "Bloom, Eifert, Mahajan, McKenzie and Roberts's India textile experiment — free
  consulting that improved basic practices — **raised productivity by roughly a tenth within
  firms**".
- **Fact:** the paper's own abstract (QJE 128(1), 2013) states the intervention "raised productivity
  **by 17% in the first year**" ([QJE](https://academic.oup.com/qje/article-abstract/128/1/1/1838606),
  [NBER w16658](https://www.nber.org/papers/w16658)). "Roughly a tenth" understates the headline
  finding by close to half. The section promises named canonical papers "described qualitatively
  from the published literature", and phase3-G7.md §1d/§4 claims "no fabricated findings or
  figures" and "canonical literature is described qualitatively with authors named and no invented
  figures" — a materially wrong figure attached to a named paper breaches that standard.
- **Exact fix (old → new):** "raised productivity by roughly a tenth within firms" →
  "raised productivity by 17% in the first year within treated firms".
- All other named-paper descriptions in the G7 sections checked out (see §7 below).

## 2. CONFIRMED_DEFECT — `data/coverage.js` now false of the repaired files (stale pre-repair entries)

- **File:** `data/coverage.js` (entries for the three scoped modules; representative lines 1666–1741
  dev, and the `y3-health-economics/*`, `y3-industrial-organisation/*` blocks).
- **Problem:** the coverage map's header says it is "what the PLATFORM teaches … Regenerate after any
  lesson/registry change", and sibling repair batches (G2, C-BIGISSUES) did update their entries
  ("upgraded from partial in the August 2026 repair batch …; pending independent verification").
  G7 did not, so 13 topic entries across the three modules now assert things that are **false of the
  current files**:
  - `y3-industrial-organisation/pricing-in-network-markets` — "no model, no worked example, no
    practice" (Lesson 4 now has all three); `switching-and-search-costs` — "asserting they are
    'estimable…' without showing how" (Lesson 6 now shows two estimators); `vertical-contracting` —
    "no derivation on the page" (Lesson 5 derives it); `data-acquisition-methods` — status
    "uncovered", "no substantive teaching" (Lesson 7 exists).
  - `y3-health-economics/equity-vs-efficiency` and `competition-and-regulation-healthcare` — status
    "uncovered" (Lesson 6 Parts A and B exist); `doctor-patient-agency` — "ONLY a definitions-box
    entry" (Lesson 4 exists); `healthcare-demand-and-supply` — "Grossman appears nowhere on the hub
    (0 hits)" (Lesson 5 is Grossman); `healthcare-market-failure` — "no dedicated taxonomy" (the
    taxonomy section exists); `valuing-costs-and-benefits` — "no cost-benefit analysis, no value of
    a statistical life" (the Lesson 3 extension covers both).
  - `y3-development-economics/womens-economic-empowerment` — "nothing on the hub" (Core lesson 5
    exists); `gender-frictions`, `healthcare-in-lmics`, `education-in-developing-countries`,
    `labour-market-frictions`, `firms-in-developing-countries` — all status "uncovered" (Core
    lessons 5, 7, 8 exist); `intra-household-bargaining` — "hub definition + one trap bullet" (Core
    lesson 6 exists); `misallocation` — "hub key definition + flashcard only" (Core lesson 8 works
    it); `cash-and-asset-transfers` — "no taught evidence" (Core lesson 4 exists).
  - Additionally, `hubEvidence` line references in the IO entries are stale after the G7 insertions:
    "case study L318-326" (now lines ~470–478), "Lesson 1 L85-125" (now ~86–126), "Lesson 2
    L127-185", "Lesson 3 L187-223", key-definitions bullets "L235/L236/L237" (now ~363–365).
- **Direction:** conservative — coverage *understates* the platform; nothing overstates. But the
  entries are untrue of the files, and `docs/repair/phase3-G7.md` lists `coverage.js` neither under
  "Files changed" nor under "Deliberately untouched" — an unrecorded omission either way.
- **Exact fix:** regenerate or hand-update the 13 entries for the three modules (statuses and notes
  reflecting the post-G7 state, labelled "pending independent verification" per the G2 precedent),
  and refresh the stale line references; alternatively record the deferral explicitly in
  phase3-G7.md.

## 3. MINOR — phase3-G7.md formula-row counts off by one for two files

- phase3-G7.md §3.5 claims **6** formula-table rows added to `health-economics.html`; only **5**
  rows in the table are attributable to G7 sections by their labels (Physician intensity (Lesson 4),
  Arc elasticity (Lesson 5), Equity-weight threshold (Lesson 6), Quality under a regulated price
  (Lesson 6), VSL (extension)). §3.6 claims **5** rows for `development-economics.html`; only **4**
  are attributable (Design effect, Gini (Core lesson 4), Nash bargaining (Core lesson 6),
  Misallocation condition (Core lesson 8)). The IO claim of 5 matches exactly (Double
  marginalisation, Network demand, Switching-cost estimator, Search gain, GUPPI). Without a
  before-state (no git history), an untagged added row cannot be excluded; either the record
  overcounts by one in each of the two files or one row per file lacks its lesson tag. No
  learner-facing arithmetic is affected. No action strictly required; if the record is corrected:
  "6 formula-table rows" → "5 formula-table rows" (health) and "5 formula-table rows" → "4
  formula-table rows" (dev), or tag the orphan rows.

## 4. MINOR — dev design-effect note lacks the full G7 provenance tag

- `development-economics.html` line 157: the heading says "(added in the August 2026 repair batch)"
  but omits "(G7); pending independent verification" carried by every other new section, against the
  record's "provenance badges on everything new". Cosmetic labelling inconsistency.

## 5. MINOR — rounding conventions (no action)

- IO Lesson 7: scraped series "overstates the level by 3%" — exact 3.09% (100 vs 97). Convention.
- Dev DE note: "turn a 'significant' t = 2.4 into an honest t = 1.7" — exact 1.72; the record itself
  says 1.72. Convention.
- IO Lesson 4: g′(0.7) printed 0.43 (exact 0.4286), g′(0.3) printed 2.33 (exact 2.3333). Convention.

---

## 6. Numeric recomputation — every number in the G7 sections recomputed from first principles

**~240 checks run in python3; zero platform-arithmetic failures.** Full list (✓ = recomputed and
matched):

### Industrial Organisation (Lessons 4–7, formula rows, quiz Q6–Q8, plus context spot-checks)
- Network `n(1−n)=p`: p=0.21 → disc 0.16, roots 0.3/0.7 ✓; stability g′=p/n²: 0.21/0.49=0.43<1 ✓,
  0.21/0.09=2.33>1 ✓; ceiling p=¼ at n=½ ✓; practice p=0.16 → disc 0.36, roots 0.2/0.8 ✓; quiz
  p=0.24 → disc 0.04, roots 0.4/0.6 ✓. Map derivation n=1−p/n̂ and fixed point re-derived ✓.
- Double marginalisation (a=110,b=1,c=20): w*=65 ✓, Q=22.5 ✓, P=87.5 ✓ (=(3a+c)/4 ✓); profits
  1012.5/506.25, total 1518.75 ✓; CS 253.125 ✓; integrated Q=45, P=65, π=2025, CS 1012.5 ✓; gains
  506.25 and 759.375 ✓; two-part-tariff fee cap 2025 ✓; structural w=a−2bQ=65 ✓. Practice
  (a=140,b=2): 80/15/110; 900/450 vs 1800; CS 225 vs 900, gain 675; tariff fee ≤1800 ✓ all.
- Switching/search: Ŝ=80/0.2=400, mean 200 ✓; 0.8×80=£64/yr ✓; search gain (80−60)²/80=5 ✓; practice
  240/120 ✓ and 11.25 ✓.
- Data acquisition: 240+120+40=400 ✓, D=0.6 ✓, GUPPI 0.18 ✓; scraped 0.7·100+0.3·90=97 ✓; practice
  175/350=0.5, GUPPI 0.125 ✓.
- Context (pre-existing, spot-checked): Cournot 30/60/50, π 900, Lerner 0.6 both routes, welfare
  3600/4050/3037.5, DWL 450/1012.5 ✓; Stackelberg 45/22.5, limit output 50, deter 2000 vs 1012.5,
  practice flip at F=25 (q_L>80, 800<1012.5) ✓; case study HHIs 3333→5000 (+1667), +17.6%, CS
  −478.125; four-to-three exercise 2500/2592/38, +4.5 (11.8%), −313.875, +833 ✓.

### Health Economics (taxonomy, Lesson 3 extension, Lessons 4–6, quiz Q6–Q8, context)
- Vaccination externality: private Q=30 ✓, social Q=40 ✓, DWL=100 (verified by triangle AND by
  integral of social MB−MC) ✓, subsidy 20 → Q=40 ✓; practice ext=30: Q=45, DWL=225 (both routes) ✓.
- VSL extension: 600/0.0001=£6.0m ✓; annuity (1−1.035⁻⁴⁰)/0.035=21.355072 ✓; VSLY
  6,000,000/21.355072=280,963.7 → "£281,000 nearest £1,000" ✓; practice 400/0.00005=£8.0m ✓.
- Agency (FOC re-derived from αNB(x)+mx): x*=6 ✓; x_FFS=8, x_CAP=4, losses 2/2 ✓; NB(6)=18,
  NB(8)=16, NB(4)=16 ✓; α=1 → 7/5, losses 0.5 ✓; blend m′=e → x* ✓; loss formula ½(x−x*)² re-derived
  ✓; practice x*=8, x_FFS=10.5, loss 3.125 ✓; quiz m=1.5, α=0.5 → 9 ✓, loss 4.5 ✓.
- Arc elasticity: (20→60, 5.5→4.5) → −0.2 ✓; practice (10→30, 6.3→5.7) → −0.1 ✓.
- Equity/quality: w*=100/80=1.25 ✓, 1.5×80=120>100 ✓; q*=β(P−c)/γ re-derived, 10/5/16 ✓; practice
  w*=1.2, 86.25<90 ✓, q*=16 ✓; quiz β=4 → 8 ✓.
- Context: risk premium chain EU 9→CE 81→RP 3→π_max 19 ✓; ln-utility 6.630496/757.86/92.14/242.14 ✓;
  moral-hazard DWL 200 and 50, practice 900 and 400 ✓; unravelling 396/1900/1080/1800/360, continuum
  π*=6000/7=857.14, μ*=714.29, 28.57%, k=1.5 → 750/500/50% ✓, μ*=T/(2k−1) algebra ✓; ICER 24000,
  NMB 34000/36000 and 59000/56000, break-even 44000=44000 ✓; discounted QALYs 3.673079/2.441465 →
  4.4033 (−12%) ✓; quiz 1/1250/30000 ✓.

### Development Economics (Core lessons 4–8, DE note, quiz Q6–Q8, context)
- Trap: steady states 10/0.25=40, 25/0.25=100 ✓; from 65: 73.75, 80.31, 85.23, 88.93→100 ✓
  (iterated); from 55: 51.25, 48.44, 46.33→40 ✓; min transfer 20 ✓; lump 22 → 62≥60 escapes ✓; drip
  4×5.5 iterated payment-then-transition: 45.5→44.125, 49.625→47.219, 52.719→49.539, 55.039→51.279,
  max 55.04<60, never escapes ✓ (year by year).
- Gini: pairwise sum (both orders) 1520, G=1520/5000=0.304 ✓; after transfer mean 104, sum 1360,
  G=1360/5200=0.2615 ✓.
- Empowerment: c_safety=30, net 70>60 ✓; friction eats 30/40=¾ of surplus ✓; r=75 non-participant,
  flips at p=0.02 (net 94) ✓; inframarginal gain 24 ✓; practice net 70>55 ✓, indifference
  p=35/250=0.14 ✓.
- Bargaining: (140; 30/70) → S=40, 50/90 ✓; redirect → 70/70 ✓; practice (160; 40/60) → 70/90;
  redirect → 100/60, ±30 ✓.
- Health/education: bednet Q=100−160p at 0/0.25/0.5 → 100/60/20 ✓; fee $0.50: revenue $10, forgone
  80×$10=$800, 80:1 ✓; fee $0.10: Q=84, forgone $160, revenue $8.40 ✓; schooling PV
  160×15.372451=2,459.6 (≈4.9× cost) ✓; at 10%: 160×9.426914=1,508.3 (≈3×) ✓.
- Labour/firms: 15/3=5 applications ✓; 1−0.95⁵=0.226 ✓, 1−0.95¹⁰=0.401 ✓; 1−0.95⁸=0.3366 ✓,
  8th-application increment 0.95⁷×0.05=0.0349 ✓; misallocation (a₁=10,a₂=14,K̄=12): efficient (4,8),
  output 32+80=112 ✓ vs equal-split 42+66=108 ✓, loss 3.7% ✓, MPs 4/8, τ=0.5 ✓; practice a₂=16:
  (3,9), 25.5+103.5=129 vs 42+78=120, gain 7.5%, MPs 7=7 ✓.
- DE note: DE=1+19×0.05=1.95 ✓, √DE=1.3964 ✓, 2.4/1.3964=1.72 ✓.
- Context: FGT P₀/P₁/P₂ = 0.6/0.24/0.112 ✓, Option A 0.2/0.072, Option B 0.4/0.2/0.104 ✓, z=125:
  0.8/0.32/0.1728 ✓; RCT SE=√0.08=0.2828, t=2.83, CI (0.246, 1.354), MDE 0.792, n=1003.52→1004,
  1.58²≈2.5 ✓; DiD 15−7=8=10−2 ✓ and quiz 12−8=4 ✓; quiz-Q5 CI −0.488/0.688, LATE 0.4 ✓.

## 7. Code runs

- **IO Lesson 2 simulation** (numpy, seed 3, n=5000): executed verbatim; output
  `OLS slope: -0.831` / `IV slope : -1.530` — **bit-identical to the printed expected-output
  block**; analytic biased plim −1.5+0.5/0.75=−0.8333 confirms the in-text "−0.83̄" claim ✓.
- **Health Lesson 2 pyrunner** (unravelling fixed-point loop): executed verbatim; output
  `857.14 / 714.29 / 0.2857` — matches the page's "Expected output" line exactly; `loading = 1.5`
  variant → 750/500/0.5, matching the page's claim ✓.
- The G7 sections themselves contain no runnable code blocks; both blocks above are the scoped
  files' only runnable code and both were run.

## 8. Blind quiz solves — 24/24 agree with stored keys

Stems+choices extracted by script with answer/explain/patterns suppressed; solved independently
(numerics in python3) **before** the full files were read; then compared.

| File | Q# (0-idx) | Type | My blind answer | Stored | Agree |
|---|---|---|---|---|---|
| IO | 0 | mc | 1 (conditional optimum) | 1 | ✓ |
| IO | 1 | num | 30 | 30 | ✓ |
| IO | 2 | num | 0.75 | 0.75 | ✓ |
| IO | 3 | mc | 1 (attenuation) | 1 | ✓ |
| IO | 4 | num | 12 | 12 | ✓ |
| IO | **5 (G7)** | num | 87.5 | 87.5 | ✓ |
| IO | **6 (G7)** | num | 0.4 | 0.4 | ✓ |
| IO | **7 (G7)** | mc | 3 (survey) | 3 | ✓ |
| Health | 0 | num | 1 | 1 | ✓ |
| Health | 1 | mc | 1 | 1 | ✓ |
| Health | 2 | num | 1250 | 1250 | ✓ |
| Health | 3 | mc | 1 | 1 | ✓ |
| Health | 4 | num | 30000 | 30000 | ✓ |
| Health | **5 (G7)** | num | 9 | 9 | ✓ |
| Health | **6 (G7)** | num | 8 | 8 | ✓ |
| Health | **7 (G7)** | mc | 2 (demand vs supply side) | 2 | ✓ |
| Dev | 0 | num | 0.24 | 0.24 | ✓ |
| Dev | 1 | mc | 1 | 1 | ✓ |
| Dev | 2 | num | 4 | 4 | ✓ |
| Dev | 3 | mc | 1 | 1 | ✓ |
| Dev | 4 | mc | 1 (LATE ≈ 0.4) | 1 | ✓ |
| Dev | **5 (G7)** | num | 20 | 20 | ✓ |
| Dev | **6 (G7)** | mc | 0 (rejects pooling) | 0 | ✓ |
| Dev | **7 (G7)** | num | 1.95 | 1.95 | ✓ |

Structure: all three quiz JSON blocks parse; every MC has `patterns.length == choices.length` with
`null` exactly at the answer index; all answers in range; new-question MC key positions across the
batch are 3 (IO), 2 (health), 0 (dev) — varied, as the record claims. Explanations of the new
questions re-checked (IO Q6 roots 0.4/0.6 ✓; health Q5 loss 4.5 ✓; dev Q4 CI/LATE numbers ✓).

## 9. Provenance — every verbatim quote byte-matched

All 26 quoted strings in the three files' G7 provenance callouts and section headers byte-match
(whitespace-normalised) `docs/repair/research-y3-econ-a.md`: the IO double hedge (both sentences),
the five IO example topics, the sector sentence and the data-acquisition sentence; health's hedge
"Topics covered include:", all six health bullets, "30% Individual project", "70% Examination";
dev's "Main topics for module:", all six grouped bullets and the three quoted sub-points, and LO4's
"empirical tools, such as randomised controlled trials and difference in differences among others".
Handbook page citations (p43 / p33 / pp49–50) match the research doc's locations. The
`officialProvenance` blocks in `data/curriculum-research.json` are consistent with everything the
pages assert: IO's "(Coursework)" tag official but "written" not; health's "(coursework)" and
"written" both platform additions (disclosed on the page); dev's "(Practical)" tag, 2-hour written
duration and 1,200/2,500 word counts all official (stated on the page as such); IO leader-tbc noted;
"online shopping"→"online retail" paraphrase flagged; "Main topics" hedge characterised correctly.
LO-number attributions verified: health agency = published LO3 ("Formulate…", third of six),
competition/regulation = LO5 ("Assess…", fifth) — both match the on-page lists and the research doc.

Named-paper accuracy in the G7 sections: Lundberg–Pollak–Wales (1997), Duflo (2003), Bursztyn–
González–Yanagizawa-Drott (Saudi), Borker (Delhi), Banerjee et al. graduation (2015), Balboni et al.
(2022), Cohen–Dupas (bednets), Miguel–Kremer (deworming), Jensen (returns information), Chaudhury et
al. (absence ≈ one fifth teachers, health workers higher — matches the paper's 19%/35%),
Hsieh–Klenow (tens of per cent), Franklin (Addis transport), Progresa, RAND (−0.2), NICE
(£20k–£30k, 3.5%, severity modifiers) — all accurate as described, **except the Bloom et al. figure
(Defect 1)**.

## 10. Problem-set duplication claims — verified true

- IO Lesson 5 uses a=110; PS (assessments-ps-year3-b.js, IO Q3) uses P=100−Q ✓ different, and the
  claim that Lesson 5 "teaches the model the problem set assesses (PS question 3)" is true ✓.
- Dev Core lesson 6 uses (Y=140; 30/70), practice (160; 40/60); PS Q4 uses (120; 30/50 → 55/65) ✓
  different, claim "the problem set's question 4… with different numbers" true ✓.
- Dev Core lesson 8 uses linear-quadratic sectors; PS Q5 uses Y=A√K (K=(20,80), τ=0.625) ✓
  different technology as claimed ✓.
- Health Lesson 4: PS Q3 assesses agency qualitatively (predict/design/Grossman implications — no
  intensity model numbers) ✓ claim true.

## 11. Coverage truth

See Defect 2. hubEvidence claims for the **pre-existing** substantively-taught rows were also
checked against the files and are true (dev DiD "15−7 = 10−2 = 8" ✓, RCT "n=1,004" ✓, health
Lesson 1/2/3 numbers ✓, IO case-study numbers ✓, IO simulation "−0.831" ✓) — only their line-number
references and the 13 repaired-topic statuses/notes are stale.

## 12. Links and structure

- Tag balance: all three files parse to an empty stack, zero mismatches ✓.
- Quiz JSON: all three blocks parse ✓ (structure in §8).
- KaTeX: no raw `<`/`>` inside any of the 1,040 inline + 15 display math segments (all comparisons
  HTML-escaped) ✓; `\(`/`\)` counts balanced per file (423/340/277) ✓; `$$` counts even ✓; no `\[ \]`
  delimiters ✓.
- Internal links: every relative href/src in all three files resolves on disk ✓. The three
  hash-fragment targets (`assessments.html#problem-sets`, `projects.html#consumer-demand`,
  `projects.html#did-policy-evaluation`) are client-rendered anchors — confirmed present in
  `js/render.js` (line 438) and `data/projects.js` (project ids) ✓.

## 13. Honesty checks

- Every G7 section carries "Authored in the August 2026 repair batch (G7); pending independent
  verification" (IO ×4, health ×5, dev ×5) — except the dev DE note's shorter label (Minor 4).
- The three checklist provenance callouts ("recorded 7 August 2026") quote Imperial's counts and
  hedges verbatim ✓. IO's former false "surveyed in the definitions section" claim is gone ✓ and the
  sector-case honesty sentence is present ✓. Health's learning-order paragraph names pharma as the
  remaining surveyed-only row — true of the file (definitions-box entry + PS Q4(c)(d)) ✓. Dev's
  individual-study substitutions are labelled "(platform's, not Imperial's)" ✓. Assessment sections
  match the official record exactly (§9). No claimed section, lesson or coverage that does not
  exist; stylised numbers are labelled stylised (empowerment wedges, bednet demand, RAND arc
  example, gold-standard-free health arcs) ✓.

## 14. Record-claim reconciliation (phase3-G7.md §3–§4 vs files)

Every §4 number for the three scoped files recomputed and confirmed (network roots and ceilings;
double-marg full set incl. practice; switching/search; diversion/GUPPI/scraped bias; vaccination;
agency incl. α=1 and quiz variants; arc elasticities; equity; quality; VSL/annuity/VSLY; DE; trap
iterations both directions; drip year-by-year; Gini pair-sums 1520/1360; empowerment; bargaining;
bednets; schooling PVs; search probabilities; misallocation both parameterisations; quiz keys
−/87.5/0.4/idx3, 9/8/idx2, 20/idx0/1.95). §3 addition lists confirmed present, with the two
formula-row-count discrepancies (Minor 3). The §5 note about `generated.js`/the adv-macro lesson is
outside this scope and was not verified here.
