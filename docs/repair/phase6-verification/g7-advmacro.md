# Phase 6 independent verification — scope g7-advmacro

**Scope:** `content/year-3/advanced-macroeconomics/lesson-01-growth-and-dynamic-systems.html` (whole file)
and the G7-added sections of `content/year-3/advanced-macroeconomics.html` (lesson roster; learning-order
sentences + checklist provenance callout; Core lessons D, E, F; the five new formula-table rows; the three
appended quiz questions; the corrected assessment paragraph), plus every claim in `docs/repair/phase3-G7.md`
that concerns these two files. **Verifier:** independent (did not author). **Date:** 8 August 2026.
**Method:** every number recomputed from first principles in python3; the pyrunner block executed and diffed
against the printed expected output; all 12 quiz questions solved blind before comparing with stored keys;
verbatim quotes byte-matched against `docs/repair/research-y3-econ-a.md` and the `officialProvenance` block
in `data/curriculum-research.json`; links, tag balance, quiz JSON and KaTeX checked programmatically;
coverage claims checked against `data/coverage.js`.

**Verdict: DEFECTS_FOUND — 1 content defect (a sign-convention inconsistency in the hub's UIP box), 1
record-keeping defect (a row-count overclaim in phase3-G7.md), 2 minor observations. All arithmetic, all
quiz keys, all provenance quotes, all links and all structural checks otherwise verify.**

---

## 1. Findings

### CONFIRMED_DEFECT 1 — UIP exchange-rate definition is inverted relative to the formula and both computed answers

- **File:** `content/year-3/advanced-macroeconomics.html`, Core lesson D, open-economy extension, line 215
  (definition box), with knock-on readings at lines 217 (worked example) and 230 (Solution 2).
- **What is wrong.** The box defines \(E\) as *"foreign currency per pound"* but states UIP as
  \(i = i^{\ast f} + (E^e - E)/E\). That formula is the standard one only for the **opposite** convention
  (\(E\) = home-currency price of foreign currency, i.e. pounds per unit of foreign currency —
  Krugman–Obstfeld), under which \((E^e-E)/E > 0\) is expected **depreciation** of the pound. Under the
  stated foreign-per-pound convention (Blanchard's), UIP is \(1+i = (1+i^{\ast f})\,E/E^e\), and the two
  printed answers come out differently:
  - Worked example (\(i=6.4\%\), \(i^{\ast f}=4\%\), \(E^e=1.20\)): printed \(E = 1.20/1.024 = 1.1719\).
    Correct under the stated definition: \(E = 1.20 \times 1.064/1.04 = 1.2277\) (≈ \(1.20/0.976 = 1.2295\)
    in the approximate form) — today's rate **above** the anchor, not below.
  - Practice Solution 2 (\(i=5\%\), \(i^{\ast f}=3\%\), \(E^e=1.50\)): printed \(E = 1.50/1.02 = 1.4706\).
    Correct under the stated definition: \(\approx 1.5291\)–\(1.5306\).
  - Solution 2's parenthetical *"1.4706 against a 1.50 anchor is a stronger pound than expected to
    persist"* is **false** under the stated definition (fewer units of foreign currency per pound = a
    *weaker* pound).
- **Verified consistency of everything else.** Both printed numbers, the formula, the depreciation check
  \((1.20-1.171875)/1.171875 = 0.024\) exactly, the overshooting narrative, the Solution 2 "stronger
  pound" reading, and the formula-table row ("a rate rise appreciates the currency today") are all
  mutually consistent under the pounds-per-foreign-unit convention. The definition parenthetical is the
  single wrong element.
- **Exact proposed fix (one string, line 215):**
  - old: `(foreign currency per pound, expected next-period value \(E^e\))`
  - new: `(pounds per unit of foreign currency, expected next-period value \(E^e\))`
  - Optional clarity edit at line 217, since with the corrected definition \(E\) itself jumps *down*
    while the pound's *value* jumps up: old `— jumping up today to create room to fall later` →
    new `— the pound jumping up in value today (E falling below its anchor) to create room to fall later`.
- **Severity:** the mechanism taught, the arithmetic and the exam-relevant conclusions are all correct
  under the intended convention; the defect is a definitional inversion that would mislead a student who
  takes the parenthetical literally.

### CONFIRMED_DEFECT 2 — phase3-G7.md overstates the number of formula-table rows added to the hub

- **File:** `docs/repair/phase3-G7.md`, §3 item 3 ("Files changed"), line 118: claims the hub additions
  include **"6 formula-table rows"**.
- **Evidence.** The hub's formula table now has 13 rows. Exactly **5** reference G7 material and carry the
  new-lesson labels: "AD–AS solution (Lesson D)", "UIP (Lesson D)", "Bank-run survival threshold
  (Lesson E)", "AR(1) impulse response (Lesson F)", "Solow steady state (dedicated lesson)". The other 8
  (Euler, two-period solution, Taylor rule, Taylor principle, debt dynamics, steady-state debt, debt path,
  Bellman) are attested pre-repair: `data/coverage.js` (pre-repair audit snapshot) locates the Bellman row
  in the old file's formula table at L205, and `docs/DEPTH_AUDIT.md` L1985-2010 confirms the Bellman
  equation was already "in the definitions/table". 13 − 8 = 5, not 6.
- **Exact proposed fix:** in `docs/repair/phase3-G7.md` line 118, old `6 formula-table rows` → new
  `5 formula-table rows`.
- Note: the parallel counts G7 gives for the other hubs (IO "5 rows", health "6 rows", dev-econ "5 rows")
  are outside this scope and were not checked here.

### MINOR 1 — data/coverage.js is stale relative to the G7 additions (understates, never overstates)

`data/coverage.js` is auto-generated ("Regenerate after any lesson/registry change") and still reflects the
pre-repair audit: `y3-advanced-macroeconomics/open-economy-extensions` and `natural-experiments-in-macro`
are recorded `uncovered` although hub Lessons D and F now teach them; `supply-and-monetary-shocks`,
`financial-crisis-models`, `time-series-identification` and `difference-and-differential-equations` remain
`partially_taught`; every `lessons` array is empty although `y3-advanced-macroeconomics-l01` declares
`officialTopics: ["difference-and-differential-equations", "general-equilibrium-macro",
"dynamic-optimisation"]`; and the hubEvidence line anchors (Lesson A "L93-125", Lesson B "L127-153",
Lesson C "L155-184") predate the G7 insertions (those lessons now sit at L105-137, L139-165, L167-196).
No entry **overstates** coverage, so this is not an honesty defect, and phase3-G7.md never claimed to have
updated coverage.js. Action (outside verifier's write permissions): regenerate via `tools/gen_coverage.py`
after the next build.

### MINOR 2 — "conditional convergence" rate range at the generous edge of the literature

Lesson-01 worked example step 3 says conditional-convergence regressions find "roughly 2–5% per year". The
canonical cross-country figure is ~2%/yr; higher values (up to ~5%+) appear only in panel/fixed-effects
estimates. The claim is hedged ("roughly") and qualitative; no action required.

---

## 2. Numeric recomputation log (all from first principles, python3)

**Lesson-01 (42 checks, all agree):** Solow \(k^\ast=3^{1.5}=5.196152\to 5.1962\); \(y^\ast=1.732051\to
1.7321\); \(sy^\ast = 0.415692 = (n{+}g{+}\delta)k^\ast\) both sides \(0.4157\); \(c^\ast=1.316359\to
1.3164\); \(k_{gold}=(4.1\overline{6})^{1.5}=8.505173\to 8.5052\); \(y_{gold}=2.041241\to 2.0412\);
\(c_{gold}=1.360828\to 1.3608\); \(\lambda=0.053\overline{3}\to 0.0533\); half-life \(12.9965\to 13.0\);
\(\sqrt3=1.7321\to\approx1.73\); Ramsey \(k^\ast=0.36^{-1.5}=4.629630\to 4.6296\) (f′ check 0.12 exact);
\(y^\ast=1.6\overline{6}\to1.6667\); \(\delta k^\ast=0.3704\); \(c^\ast=1.296296\to1.2963\); implied
\(s=0.2\overline{2}\to0.2222=2/9\); stable system det 0.14, disc 0.25, eigenvalues 0.7/0.2 exact, iterates
(0.8,0.6), (0.58,0.40), (0.41,0.276) exact; saddle det 1.02, disc 0.33, \(\sqrt{}=0.574456\to0.5745\),
eigenvalues 1.337228/0.762772 → 1.3372/0.7628; arm ratio −1.457427 → −1.4574; second-row check ≡ 0
(−2.8e−17); practice \(k^\ast=8\), \(y^\ast=2\), \(c^\ast=1.36\), \(s=0.32<1/3\); level rise
\(2/1.7321-1=0.154668\to15.47\%\); practice-3 det 0.32, eigenvalues 0.8/0.4, dominant eigenvector (1,1);
quiz \(5^{0.5}=2.236068\to2.2361\), \(5^{1.5}=11.1803\), \(0.30^{-1.5}=6.085806\to6.0858\to6.09\) (2 d.p.).

**Hub Lesson D (17 checks, all agree):** \(1+\kappa a\phi=1.25\); supply \(u=2\): \(\Delta\pi=1.6\),
\(\pi=3.6\), \(\Delta y=-0.8\), \(i=6.4\), IS check \(r-r^\ast=0.8\); \(\phi=1\): \(\pm1.3333\);
monetary \(\varepsilon=1\): \(\Delta\pi=-0.4\), \(\Delta y=-0.8\), \(a(1-0.4\phi)=0.8\), \(i=4.4\),
real rate 2.8; AD–AS reduced forms re-derived symbolically from IS+rule+Phillips and match the printed
solution. UIP: \(1.20/1.024=1.171875\to1.1719\) and \(1.50/1.02=1.470588\to1.4706\) — correct under the
pounds-per-foreign convention only (see Defect 1); exact depreciation check 0.024.

**Hub Lesson E (12 checks, all agree):** threshold 0.64; liquidation 16.67 units; remainder 73.33 → 80.67
matured → patient payoff 1.008333 → 1.0083; run assets 64 < 100, recovery 0.64; LLR threshold 1.0;
S1 (v=0.5): 0.55, remainder 70 → payoff 0.9625 < 1 (no-run equilibrium vanishes); S2 (L=20): 0.68,
payoff 1.10. Consistency of quiz Q7's \(L+RB=109\ge100\) also checked.

**Hub Lesson F (10 checks, all agree):** IRF(0.8) = 1, 0.8, 0.64, 0.512, 0.4096 → "0.41"; half-life
3.106284 → 3.11; cumulative 5; DiD \((4-(-3))-((-1)-(-3))=7-2=5\); IRF(0.6) 0.6/0.36; half-life
1.356915 → 1.36; cumulative 2.5; "more than twice as fast" (3.11/1.36 = 2.29) and "half the burden" true.

**Hub pre-existing lessons A/B/C re-verified in passing (25 checks, all agree)** including
\(\rho^{10}=0.823509\to0.8235\), \(b_{10}=0.915284\to0.9153\), unstable \(b_{10}=1.323617\to1.3236\),
required surplus −0.0196, practice −0.026471.

**Total: ~110 numeric checks recomputed; 0 arithmetic errors found.** The only numeric issue is Defect 1's
convention inversion, under which two printed answers (1.1719, 1.4706) become directionally wrong as the
text defines \(E\).

## 3. Code runs

- The hub's single pyrunner block (Lesson C debt dynamics, in the case-study section — pre-G7 but run
  anyway) was extracted and executed with python3: output matches the printed `expected-output` block
  **byte-for-byte** (rho = 0.9808, steady state = 0.52; years 1/5/10 = 0.9908 / 0.9556 / 0.9153).
- No other runnable blocks exist in scope (lesson-01 contains none; audit confirms the hub had 0 code
  blocks + 1 pyrunner pre-repair, unchanged).

## 4. Blind quiz solves (12/12 agree with stored keys)

Stems and choices were extracted by script; each question was solved independently (numerics in python3)
before the stored key was read.

| Quiz | Q | My blind answer | Stored | Agree |
|---|---|---|---|---|
| hub (pre-G7) | 1 | 7.5 | 7.5 ± 0.01 | ✓ |
| hub (pre-G7) | 2 | idx 0 (0.95×1.04 = 0.988) | 0 | ✓ |
| hub (pre-G7) | 3 | 61.8 | 61.8 ± 0.1 | ✓ |
| hub (pre-G7) | 4 | idx 1 (borrowing constraints) | 1 | ✓ |
| hub (pre-G7) | 5 | idx 2 (reaction function) | 2 | ✓ |
| hub **(G7)** | 6 | −0.6 (\(-a\phi\cdot1.5/1.25\)) | −0.6 ± 0.01 | ✓ |
| hub **(G7)** | 7 | idx 3 (sequential service + \(L+vB<D\)) | 3 | ✓ |
| hub **(G7)** | 8 | 6.5788 → 6.6 (1 d.p.) | 6.6 ± 0.1 | ✓ |
| lesson (G7) | 1 | \(\sqrt5 = 2.2361\) | 2.2361 ± 0.005 | ✓ |
| lesson (G7) | 2 | idx 2 (level not growth rate) | 2 | ✓ |
| lesson (G7) | 3 | idx 1 (saddle-path selection) | 1 | ✓ |
| lesson (G7) | 4 | \(0.30^{-1.5}=6.0858\) → 6.09 | 6.09 ± 0.05 | ✓ |

Structural: both quiz JSON blocks parse; every MC has `patterns` length = choices length with `null`
exactly at the answer index; all answers in range; all pattern slugs exist in `data/mistake-patterns.js`;
MC key positions varied (hub 0, 1, 2, 3 across the four MCs — the G7 addition at 3; lesson 2 and 1),
matching the phase3-G7 claim "(3 … on the four hubs; 2 and 1 in the lesson quiz)". Tolerances sensible
(6.09 ± 0.05 admits the exact 6.0858; 6.6 ± 0.1 admits 6.5788).

## 5. Provenance (all byte-matched)

| Quote / claim in scoped content | Source checked | Result |
|---|---|---|
| "Models of fluctuations driven by supply and monetary shocks, with open economy extensions" (Lesson D) | research-y3-econ-a.md §4.2 bullet 1 | byte-match ✓ |
| "Models and narratives of crises as episodes of dramatic qualitative change" (Lesson E) | §4.2 bullet 3 | byte-match ✓ |
| "Econometric analysis of time series data and the use of natural experiments in macroeconomics" (Lesson F) | §4.2 bullet 5 | byte-match ✓ |
| "Mathematical techniques such as dynamic optimisation and analysis of systems of equations" (lesson-01) | §4.2 bullet 4 | byte-match ✓ |
| "The following specific topics will be covered:" (checklist callout, "firm wording") | §4.2 + officialProvenance `nonExhaustiveWording` | byte-match ✓ |
| "Build and solve models of long-run growth and short-run fluctuations" presented as *the platform's recorded paraphrase* (lesson-01) | curriculum-research.json LO2 | byte-match (leading clause of the recorded outcome) ✓ |
| "Imperial's official verb is *Construct*" (lesson-01) | §4.2 LO verb list (Demonstrate · Construct · …) | ✓ |
| Bullet ordinals: fluctuations = first, crises = third, econometrics = fifth | §4.2 numbered list | ✓ |
| Handbook cite "Y3 Handbook 2025-26 v2, pp45–46"; Spring; 7.5 ECTS; elective | §2 + §4 header + officialProvenance | ✓ |
| "the handbook's bullet does not say 'financial' — that qualifier is the platform's" (Lesson E, checklist callout) | §4.3 + officialProvenance `contradictions` | ✓ |
| "eight trace to those five bullets"; 13 platform rows vs published count of five | §4.3 ("only 8 of 13"); officialProvenance topics 5/13 | ✓ |
| Assessment: 30% individual project (coursework) / 70% bare "Examination"; "written" would be the platform's assumption | §4.1 (`30% Individual project (Coursework)` / `70% Examination`) | ✓ — the correction G7 claims is present at hub L452 |
| "a model-plus-data investigation … is good preparation" reframed as platform guidance, not a delivery claim | hub L452 wording | ✓ honest |

## 6. Coverage truth

The scoped files claim nothing about coverage.js. Coverage.js's own entries for this module never
overstate (they *understate*, being a pre-repair snapshot — see MINOR 1). The hub roster claims exactly
one dedicated lesson (exists) and six core lessons A–F (all exist). The registry part
`data/parts/module-y3-advanced-macroeconomics.lessons.js` pushes `y3-advanced-macroeconomics-l01` to the
correct module with a URL that exists on disk; the block concatenated into `data/generated.js`
(from L8849) is field-identical; roster/registry/page metadata agree (75 min, application, advanced).

## 7. Links, structure, KaTeX

- **Links:** every relative `href`/`src` in both files resolves on disk (including the cross-module links
  to Econometrics 1 lessons 10–11, Econometrics 2, Macroeconomics 2, and the big-data lesson). External
  links use `target="_blank" rel="noopener"`. 0 broken.
- **Tag balance:** full-parse on both files — empty stack, zero mismatches.
- **Quiz JSON:** both blocks parse (§4).
- **KaTeX:** zero `\[ \]` delimiters; `\(`/`\)` balanced (hub 344/344; lesson 140/140); `$$` counts even
  (20; 8); no raw `<` or `>` inside math (entities used throughout, matching the platform convention
  inside quiz JSON as well).

## 8. Honesty checks

- Every G7-authored section carries "authored in the August 2026 repair batch (G7); pending independent
  verification" (hub L200, L238, L275; lesson provenance box; registry part header; roster row carries the
  same label without the "(G7)" tag — acceptable).
- Stylised numbers labelled: the gold-standard DiD is flagged "stylised (illustrative, not historical)"
  both in the hub and in phase3-G7.md.
- The checklist callout correctly refuses to present the 13 rows as Imperial's list; "financial" flagged
  as the platform's addition in both places it matters.
- Dynamic programming honestly labelled as "surveyed … until you have worked" the PS question (hub L86),
  matching phase3-G7 §5.
- No claimed section, lesson or coverage that does not exist. No numeric duplication with the problem set:
  hub bank run uses v = 0.6 vs the PS's 0.8 (checked in `assessments-ps-year3-c.js`); Lesson D's AD–AS
  calibration does not reproduce PS Q2.
- phase3-G7.md claims audited against files: quiz answers/indices ✓, roster + `data-lesson-state` ✓,
  provenance callouts ✓, assessment corrections ✓, registry/generated.js status ✓, §4 arithmetic ✓
  (every scoped value in the §4 verification lists reproduced) — the single false claim found is the
  "6 formula-table rows" count (Defect 2).

## 9. Classification summary

| # | Class | Location | Finding |
|---|---|---|---|
| 1 | CONFIRMED_DEFECT | hub L215 (Lesson D UIP box) | \(E\) defined as "foreign currency per pound" contradicts the formula and both computed answers (1.1719, 1.4706), and makes Solution 2's "stronger pound" reading false as stated; fix: define \(E\) as pounds per unit of foreign currency |
| 2 | CONFIRMED_DEFECT | phase3-G7.md L118 | "6 formula-table rows" added to the hub — actual count is 5 |
| 3 | MINOR | data/coverage.js (module entries) | pre-repair snapshot: statuses/lesson arrays/line anchors stale, understating only; regenerate after next build |
| 4 | MINOR | lesson-01, Part 1 step 3 | "2–5% per year" convergence range is at the generous edge of the literature; hedged, no action |
| — | OK | everything else in scope | ~110 numeric recomputations, pyrunner run, 12/12 blind quiz solves, provenance byte-matches, links, tag balance, JSON, KaTeX, honesty labels — all verified |
