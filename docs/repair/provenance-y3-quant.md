# Provenance working notes — Year 3 quant electives

**Derived from:** `docs/repair/research-y3-quant.md` (deep official-source pass, researched 6 Aug 2026)
read against the four saved records in `data/curriculum-research.json`.
**Rule applied:** every claim below is taken strictly from what the research report documents. Where
the report does not settle a slug, the provenance value is `uncertain`. No new source fetching was
done for this pass.

**Sole official source for module content:** Year 3 Programme Handbook 2025-26 v2 (55 pp, MD5
`58308eeb17ab59629af651fdc303f22c`), plus the Programme Specification 2025-26 for structure-table
rows. There is **no public Imperial module catalogue page** for any of the four codes (report §1,
fetches #15–18 all 404). Prospectus/marketing pages publish **title only** (report §3).

---

## Provenance taxonomy as applied

| Value | Meaning as used here |
|---|---|
| `official_exact` | Named in the module's published topic bullets / named sub-topics, verbatim or the same words reordered/merged |
| `official_paraphrase` | Not a published topic-list item, but the substance is stated in other official module text (description, learning-outcome wording, Module Content prose) and rendered faithfully |
| `editorial` | Platform-derived; the specific framing or a load-bearing term goes beyond any official wording |
| `prerequisite` | Background topic included for preparation, not official module content (not used — no slug fits) |
| `enrichment` | Platform addition with no official anchor (used once, per the report's own recommended label) |
| `cross_module` | Content imported from another module's official material (not used — no slug fits) |
| `uncertain` | The report does not settle the slug (not needed — the report settles all 46 slugs) |

---

## Tasking discrepancy flagged before the per-module detail

The tasking for this pass stated the report found "7 of 11 IPM topics unpublished." That figure does
not belong to IPM:

- **IPM (BUSI60051) has 14 saved topics**, not 11. Imperial publishes **no topic list at all** for it
  (Module Content is prose — report §6.3.3, §8.2), so **0 of 14 are published list items**, while
  **all 14 have official prose anchors** (Module Content or Description).
- **"of 11" is the Advanced ML figure.** Report §7.3 headline: "Seven of the eleven saved topics are
  not published topics." That arithmetic reads as 11 saved minus 4 published bullets = 7 saved items
  that are not themselves published list items. But the report's own enumeration in the same
  paragraph says the four official bullets **cover seven** of the saved slugs and only **four**
  (`fine-tuning-pretrained-models`, `algorithm-selection`, `hyperparameter-tuning`,
  `prediction-vs-causal-evaluation`) are derived from learning outcomes rather than the topic list.
  The headline and the enumeration are in tension; the per-slug assignments below follow the
  **enumeration** (content coverage), which is the level provenance operates at.

---

## 1. BUSI60050 — Financial Engineering and Stochastic Calculus (`y3-financial-engineering-and-stochastic-calculus`)

**Handbook location:** module outline Handbook 2025-26 p37 (Autumn outlines from p30); staff pp14
& 37 (Module Leader Harjoat Bhamra, Tutorial Lead Farid Kaveh); structure row p18 and Spec 2025-26
p9; skills mapping p9; year planner p19.

**Learning outcomes:** published 4 / recorded 4. All four correspond; official verbs *Analyse ·
Appraise · Evaluate · Compose*, saved wording lightly rephrased, "no substantive difference"
(report §4.3.4). **No recorded outcome is unpublished.**

**Topics:** published **5 grouped headings (~14 named sub-topics)** / recorded **12 flat topics**
(report §4.2, §8.2). The saved list is a flat decomposition of the grouped structure, reusing
Imperial's sub-topic names — the report finds **no saved topic without official support**. It finds
the reverse gap: official sub-topic **"Factor Structure and Time-Series Properties"** (under the SDF
heading, p37) has **no saved counterpart** (§4.2, §8.4).

**Exhaustive?** Yes as published — no hedge wording on this outline (the provisional-list hedge is
unique to BUSI60048, §5.2).

**Contradictions (report §4.3, §8.4, §8.6):**
1. Saved description says "portfolio choice" where the official description says "optimal
   **consumption-portfolio** decisions" — the dropped word is load-bearing (the Merton/
   Euler-equation reading), and it directly corroborates the audit's finding that intertemporal
   consumption-portfolio choice is not taught on the platform.
2. Saved "70% **written** examination" over-specifies the handbook's bare "70% Examination"
   (unsupportable given BUSI60048's exam is oral).
3. Saved `description` is platform prose (a syllabus-arc summary) carried as though published; it
   also drops the official calibration word "**basics**" of stochastic calculus.
4. Official sub-topic "Factor Structure and Time-Series Properties" missing from `topics[]` — a
   likely thirteenth uncovered topic that would worsen the audit ratio.

**Per-slug provenance (12/12):** all twelve saved topics reproduce named official sub-topics or
grouped headings verbatim (allowing reorder/merge), so all are `official_exact`:

| slug | value | anchor (Handbook p37) |
|---|---|---|
| optimal-portfolio-choice | official_exact | "Optimal Portfolio Choice and Mean-Variance Analysis" (heading 1) |
| capm | official_exact | "Capital Asset Pricing Model" (heading 1) |
| apt-and-factor-models | official_exact | "Arbitrage Pricing Theory" + "Multifactor Models" merged (heading 1) |
| cross-section-of-returns | official_exact | "Cross-section of Expected Returns" (heading 1) |
| stochastic-discount-factor | official_exact | heading 2 + "Complete Markets, Incomplete Markets" |
| volatility-and-entropy-bounds | official_exact | "Volatility and Entropy Bounds" (heading 2) |
| dynamic-programming-intertemporal-risk | official_exact | heading 3 "Intertemporal Risk and Dynamic Programming" |
| random-walks-brownian-motion | official_exact | "Random Walks and Brownian Motion" (heading 4) |
| ito-calculus | official_exact | "Ito Calculus" (heading 4) |
| girsanov-risk-neutral-measures | official_exact | "Girsanov's Theorem" + "Physical and Risk-Neutral Probability Measures" merged; "Physical" dropped in the saved title |
| intertemporal-capm | official_exact | heading 5 |
| martingales-and-risk-premia | official_exact | "Risk Premia, Martingales" merged (heading 5) |

---

## 2. BUSI60048 — Derivatives and Structured Products (`y3-derivatives-and-structured-products`)

**Handbook location:** module outline Handbook 2025-26 p48 (Spring outlines); staff p15 (Module
Leader Savitar Sundaresan, Tutorial Lead tbc); structure row p18 and Spec p9; contents p3, planner
p19; skills mapping p9.

**Learning outcomes:** published 4 / recorded 4. "Four learning outcomes match (official verbs:
*evaluate · estimate · explain · propose*)" (report §5.1). **No recorded outcome is unpublished.**

**Topics:** published **5** / recorded **9**. Official bullets (p48): Introduction to Derivatives ·
Option pricing using the Binomial Model · Risk-neutral pricing of financial products · Black Scholes
Model · Hedging in the Black-Scholes Model.

**Exhaustive?** **No — explicitly hedged**, and this hedge appears on no other Year 3 outline the
researcher read. Verbatim (p48): *"The topics covered will vary but could include a selection from
the following examples:"*. The saved record does not carry this hedge.

**Unsupported saved slugs — 4 of 9 are not published topics (report §5.3.1):**
`no-arbitrage-principle`, `structured-products`, `replication-arguments`,
`market-data-applications`. The report grades them: no-arbitrage is a named learning outcome and
structured products is in the title and description (defensible derivations); replication-arguments
is "a reasonable inference from binomial pricing"; **`market-data-applications` has no official
anchor at all** and "should probably be demoted to enrichment, or dropped" (§8.3).

**Contradictions (report §5.1, §5.3, §8.3):**
1. **Title conflict, officially reproduced:** Spec p9 and Handbook p18 structure tables print
   "Derivatives and Structured **Projects**"; handbook pp3, 15, 19 and 48 print "**Products**".
   Confirms `docs/assumptions.md` independently.
2. Saved description sentence "Pricing logic is exercised against real market data" is
   **unsupported by any official text** and at odds with the handbook skills mapping, which gives
   BUSI60048 **no Data-analysis star** (one of only three Year 3 modules without one).
3. The saved record presents nine unhedged topics where Imperial publishes five explicitly
   provisional examples.
4. Correct as saved (do not "fix"): plain "20% class participation" — the handbook does **not** tag
   it `(Practical)` for this module (§5.3.3). Audit reframing: against Imperial's five published
   examples the platform covers 5 of 5, so "8 of 9" understates fidelity while the market-data
   over-claim sharpens (§8.3).

**Per-slug provenance (9/9):**

| slug | value | basis |
|---|---|---|
| introduction-to-derivatives | official_exact | bullet 1 verbatim (saved title appends "forwards, futures, options" — elaboration) |
| binomial-option-pricing | official_exact | bullet 2, same words reordered |
| no-arbitrage-principle | official_paraphrase | not a published topic; anchored in the official LO "Explain no-arbitrage reasoning and risk-neutral pricing" — report calls the derivation defensible |
| risk-neutral-valuation | official_paraphrase | bullet 3 "Risk-neutral **pricing** of financial products", reworded to "valuation" |
| black-scholes-model | official_exact | bullet 4 |
| hedging-and-the-greeks | official_paraphrase | bullet 5 "Hedging in the Black-Scholes Model"; "the Greeks" is the platform's addition |
| structured-products | official_paraphrase | not a published topic; anchored in the official title and the one-sentence official description ("more complex structured products") |
| replication-arguments | editorial | "a reasonable inference from binomial pricing" — no official text names replication |
| market-data-applications | enrichment | no official anchor at all; contradicted in spirit by the skills mapping (no Data-analysis star); report's own recommendation is demote to enrichment or drop |

---

## 3. BUSI60051 — Investment and Portfolio Management (`y3-investment-and-portfolio-management`)

**Handbook location:** module outline Handbook 2025-26 p51 (Spring outlines); staff p15 (Module
Leader Andrea Buraschi, Tutorial Lead tbc); structure row p18 and Spec p9; skills mapping p9.

**Learning outcomes:** published **0 bullets** / recorded **4**. This is the report's headline
contradiction (§6.3.1, §8.1): BUSI60051 is the only Year 3 outline whose Learning Outcomes section
is a **single prose paragraph** with no bullets. The saved four bullets are a **platform
decomposition** of that paragraph, not a transcription. Saved LOs 1–3 paraphrase the paragraph's
content; **saved LO 4 has no support even in the paragraph**:

> Recorded outcome Imperial does not publish, verbatim:
> **"Situate investment decisions within sustainable-finance and ESG frameworks"**

The official LO paragraph makes no mention of ESG, sustainability or the SDGs; ESG appears only in
the Module Description. **The fidelity audit's IPM criterion rests on this unpublished outcome**
(`docs/FULL_CURRICULUM_FIDELITY_AUDIT.md` calls it "a named OFFICIAL LEARNING OUTCOME" — "false
against the handbook", report §8.1). What survives: the audit's under-delivery verdict on ESG still
stands, but as under-delivery against a *description* element, not a failed learning outcome.

**Topics:** published **0 list items** ("prose, no list", §8.2) / recorded **14**. All 14 are
platform-derived, but **all 14 have official prose anchors**: topics 1–11 track the Module Content
prose run (portfolio choice → CAPM and Consumption-CAPM with empirical testing → market efficiency →
alpha vs beta → value vs momentum → multi-factor frameworks and machine learning → event studies →
behavioural finance incl. prospect theory → interest-rate risk and fixed-income → liquidity and
intermediation frictions); `yield-curve-analysis` and `arbitrage-strategies` come from the
**Description**, one paragraph earlier ("Both are official; the attribution differs", §6.3.3);
`esg-and-sustainable-investing` is anchored in the Description only. **No saved slug lacks official
textual support — but none is a published topic-list item.**

**Exhaustive?** Not applicable as a list — Imperial publishes no topic list for this module. No
hedge wording is recorded, but there is nothing list-shaped to be exhaustive.

**Contradictions (report §6.2, §6.3, §8.1, §8.6):**
1. No bulleted official LOs exist; the saved four are a decomposition — the audit's provenance claim
   that they "come from the 2025-26 Year 3 Programme Handbook" is false.
2. Saved LO 4 (ESG) is not an official learning outcome (see above) — audit "over-trust" mechanism
   needs rewording.
3. Saved "70% **written** examination" vs handbook's bare "70% Examination".
4. Official audience list is wider: the saved description drops "**risk managers**" and
   "**structured product teams**" (p51).
5. Official "equity and **macro** strategies" has no saved counterpart — no macro-strategies topic
   at all.
6. Official "**dynamic** portfolio choice" (named first in the official strategy list) vs the saved
   static-sounding `portfolio-choice-foundations`.
7. Official "themes related to the UN Sustainable Development Goals" absent from the saved record,
   which frames sustainability as "ESG investing" only.
8. `yield-curve-analysis` and `arbitrage-strategies`: official, but sourced from the Description,
   not Module Content — attribution differs.

**Per-slug provenance (14/14):** Imperial publishes no topic list, so nothing can be
`official_exact`; every slug renders official prose faithfully → `official_paraphrase` throughout.

| slug | value | anchor (Handbook p51) |
|---|---|---|
| portfolio-choice-foundations | official_paraphrase | Module Content prose "portfolio choice"; note official Description says "dynamic portfolio choice" |
| capm-and-consumption-capm | official_paraphrase | prose "CAPM and Consumption-CAPM with empirical testing" |
| market-efficiency-debates | official_paraphrase | prose "market efficiency" |
| alpha-vs-beta | official_paraphrase | prose "alpha vs beta" |
| value-vs-momentum | official_paraphrase | prose "value vs momentum" |
| multi-factor-models | official_paraphrase | prose "multi-factor frameworks" |
| ml-for-return-prediction | official_paraphrase | prose "…and machine learning" (return-prediction framing is the platform's) |
| event-studies | official_paraphrase | prose "event studies" |
| behavioural-finance | official_paraphrase | prose "behavioural finance incl. prospect theory and momentum effects" |
| interest-rate-risk | official_paraphrase | prose "interest-rate risk and fixed-income portfolio management" |
| liquidity-and-intermediation | official_paraphrase | prose "frictions (liquidity, financial intermediation)" |
| esg-and-sustainable-investing | official_paraphrase | Description only (ESG + SDG themes); NOT a learning outcome |
| yield-curve-analysis | official_paraphrase | Description, not Module Content |
| arbitrage-strategies | official_paraphrase | Description, not Module Content |

---

## 4. BUSI60011 — Advanced Machine Learning (`y3-advanced-machine-learning`)

**Handbook location:** module outline Handbook 2025-26 p44 (Spring outlines); staff p15 (Module
Leader Jonas Lieber, Tutorial Lead tbc); structure row p18 and Spec p9; skills mapping p9 (starred
on **all six** skills — one of only three Year 3 modules with a full row).

**Learning outcomes:** published 6 / recorded 6. "All six saved learning outcomes correspond to the
six official bullets" (§7.1). **No recorded outcome is unpublished**, but one carries an unsupported
addition: official LO reads *"Develop specialised machine learning algorithms using fine-tuning"*;
saved reads *"Build specialised models via fine-tuning **of pre-trained models**"* — "the official
text never says *pre-trained*" (§7.3.2).

**Topics:** published **4 bullets** / recorded **11**. Official bullets (p44): Multi-armed bandits
and reinforcement learning · Advanced architectures for neural networks · Language Models,
self-supervised learning · Applications of Machine Learning to causal inference and economic
analysis.

**Exhaustive?** Treated as exhaustive per the report, which states the BUSI60048 provisional-list
hedge "appears on no other Year 3 module outline I read". Caveat left unresolved by the report: the
Module Content preamble it quotes verbatim ends *"…including topics such as:"* immediately before
the bullets — soft wording the report reads as a prerequisite statement, not a hedge.

**Unsupported saved slugs — not published topics (report §7.3.1):**
`fine-tuning-pretrained-models`, `algorithm-selection`, `hyperparameter-tuning`,
`prediction-vs-causal-evaluation` — "derived from the **learning outcomes**, not the topic list."
(On the "7 of 11" headline vs this 4-slug enumeration, see the tasking-discrepancy note above.)

**Contradictions (report §7.2, §7.3, §8.5):**
1. Internal report inconsistency: §7.3 headline "Seven of the eleven saved topics are not published
   topics" vs its own enumeration (four LO-derived slugs; seven covered by the four official
   bullets). Provenance below follows the enumeration.
2. "pre-trained" is a platform addition to LO 4 and to the topic slug; the `<meta>` description
   advertising "fine-tuning and self-supervised learning" is "over-claiming twice over" (§8.5).
3. Saved description is a cross-section merge: it imports self-supervised learning (topic bullet 3)
   and fine-tuning (LO 4) into the description, which officially says only "incorporating and
   expanding on knowledge of other machine learning tools and paradigms" (§7.3.3).
4. The "prediction vs causation … fundamental rather than incidental" framing the saved description
   leads with is the platform's editorial judgement; official support exists only in LOs 5–6 and
   topic bullet 4 (§7.3.4).
5. Positive finding, not a contradiction: the handbook's Module Content preamble names **Data
   Structures and Algorithms (Year 1)** and **Machine Learning (Year 2)** — official corroboration
   of the saved `prereqs`, upgradeable from editorial to source-supported **for this module only**
   (§7.2, §9).

**Per-slug provenance (11/11):**

| slug | value | basis |
|---|---|---|
| multi-armed-bandits | official_exact | bullet 1 |
| reinforcement-learning | official_exact | bullet 1 |
| advanced-neural-architectures | official_exact | bullet 2, same words reordered |
| language-models | official_exact | bullet 3 |
| self-supervised-learning | official_exact | bullet 3 |
| fine-tuning-pretrained-models | editorial | LO-derived, not a published topic, and "pre-trained" is not Imperial's word — platform framing exceeds official wording |
| algorithm-selection | official_paraphrase | not a published topic; faithful rendering of official LO 1 (select suitable algorithms for supervised/unsupervised/RL tasks) |
| hyperparameter-tuning | official_paraphrase | not a published topic; derived from official LO 2 (strategies for improving an algorithm's performance); "hyperparameter" is the platform's specification, unflagged by the report |
| prediction-vs-causal-evaluation | official_paraphrase | not a published topic; official support in LOs 5–6 (report §7.3.4) |
| ml-for-causal-inference | official_exact | bullet 4 |
| economic-financial-applications | official_paraphrase | bullet 4 says "economic analysis"; saved adds "financial" |

---

## Cross-module notes carried from the report

- **"Written examination" is unsourced** on BUSI60050 and BUSI60051 — handbook says bare
  "Examination", and the programme demonstrably uses oral exams (§8.6).
- **Audit denominators are platform lists, not Imperial lists** (§8.2): every "N of M official
  topics" figure should be relabelled "N of M platform-derived topics" with Imperial's published
  count alongside (Derivatives 5, Advanced ML 4, Fin. Engineering 5 headings/~14 sub-topics, IPM
  prose/no list).
- **Not published for any of the four:** reading lists, module-level software, contact-hour
  breakdowns, exam durations/word counts; prerequisites unpublished **except BUSI60011**. Saved
  `prereqs` for the other three remain editorial (§9).
- Year-attribution: all module-outline facts are **2025-26 teaching-year** facts (handbook), not
  entry-cohort facts; the 2026-27 spec is officially "in development" and unpublished as of
  6 Aug 2026 (§2).
