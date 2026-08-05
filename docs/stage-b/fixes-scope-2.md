# Stage B — fixes applied, scope 2

Applied by the scope-2 apply agent. 5 defect ids, 6 individual string edits, 3 files.
No `data/generated.js`, `data/assessments.js`, or `data/parts/` file was touched. `tools/build.py` was NOT run.

---

## B-fc-integration-b-001 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/integration/lesson-09-monte-carlo-finance.html`
- **Location:** line 557, "Next action" block
- **Anchor check before edit:** 1 occurrence, exact byte match.

**OLD**
```
<p>This is the final lesson of the module. Head back to the <a href="../../../content/foundation-companion/integration.html">Integration and its applications hub</a> to consolidate with the module-level material, and log your confidence-check result.</p>
```

**NEW**
```
<p>Next lesson: <a href="../../../content/foundation-companion/integration/lesson-10-improper-type-ii-and-failures.html">Lesson 10 — Unbounded integrands and failing expectations</a>, which closes the improper-integral thread Lesson 7 opened. After that, head back to the <a href="../../../content/foundation-companion/integration.html">Integration and its applications hub</a> to consolidate with the module-level material, and log your confidence-check result.</p>
```

**Post-edit verification**
- Re-read line 557: bytes are exactly as intended.
- Dash codepoint audit of the new line: the only non-ASCII character is `—` = U+2014 (em dash), as specified.
- Tag balance on the line: `<p>`×1 / `</p>`×1, `<a `×2 / `</a>`×2.
- Link target exists: `content/foundation-companion/integration/lesson-10-improper-type-ii-and-failures.html` is present on disk. The `../../../` prefix resolves from `content/foundation-companion/integration/` back to the repo root, then down the full path — the same long-path form already used by the adjacent "Previous lesson" line 558.
- Link text matches the target's own `<h1>` and `<title>` exactly: "Unbounded integrands and failing expectations".

---

## B-fc-integration-b-002 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/integration/lesson-09-monte-carlo-finance.html`
- **Location:** line 434, opening sentence of the Challenge task solution
- **Anchor check before edit:** 1 occurrence, exact byte match.

**OLD**
```
<p>Reusing the same draws for both options makes the parity check sharp: the sampling noise largely cancels in \(C - P\).</p>
```

**NEW**
```
<p>Reusing the same draws for both options makes the parity check direct: on every path \(\max(S_T - K,\,0) - \max(K - S_T,\,0) = S_T - K\), so the simulated \(C - P\) is exactly \(e^{-rT}(\bar{S}_T - K)\) and the check asks only whether \(e^{-rT}\bar{S}_T\) matches \(S_0\). The sampling noise does not cancel, though: the two payoffs are never both positive, so they are negatively correlated and \(C - P\) carries a larger standard error (about 0.045 here) than either price on its own.</p>
```

**Post-edit verification**
- Re-read line 434: bytes are exactly as intended.
- KaTeX delimiter balance on the line: 6 `\(` and 6 `\)`, single-backslash HTML form preserved throughout (this is an HTML file, not a JS string literal or JSON block).
- No non-ASCII characters introduced on this line; no `&lt;` escapes were present or added.
- Tag balance: `<p>`×1 / `</p>`×1. Line sits inside the existing `<details class="solution">` block, which is otherwise untouched.
- The code block, printed outputs and the 0.0363 figure further down the solution were left exactly as they were, per the brief (only the causal explanation was wrong).

---

## B-fc-hubs-b-004 — applied (TWO edits, both required, both applied)

- **File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/probability.html`

### Edit 1 of 2 — method box, "Sanity checks, always" (line 126)

Anchor check before edit: 1 occurrence, exact byte match.

**OLD**
```
a posterior sits between the prior and certainty, and a small prior drags the posterior down however good the test
```

**NEW**
```
a posterior sits above the prior only when the observation was more likely under the hypothesis than against it, and a small prior drags the posterior down however good the test
```

### Edit 2 of 2 — Universal checklist (line 198)

Anchor check before edit: 1 occurrence, exact byte match.

**OLD**
```
posterior between prior and 1
```

**NEW**
```
posterior above the prior only for confirming evidence
```

**Post-edit verification**
- Re-read lines 126 and 198: bytes are exactly as intended.
- Surrounding KaTeX on both lines is untouched and still uses the single-backslash HTML form: line 126 retains `\([0,1]\)`, `\(B\)`, `\(P(B)\)`, `\(P(A)\)`; line 198 retains `\([0,1]\)` and `\(\geq0\)`.
- List-item structure preserved: line 126 is still a single `<li><strong>Sanity checks, always:</strong> … </li>` inside the `<ol>`; line 198 is still a single `<li>…</li>` inside the `<ul>`. No `<li>` opened or closed by the edits.
- Semicolon/comma separators in both lists preserved, so the enclosing sentence structure is unchanged.
- Neither edit touched the page's worked example (P(G)=0.10, P(F|G)=0.80, P(F|Gᶜ)=0.20, posterior 0.308), which remains correct.

---

## B-fc-hubs-c-001 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python.html`
- **Location:** line 138, "Try it live" paragraph
- **Anchor check before edit:** 1 occurrence, exact byte match.

**OLD**
```
more than £2,900 above the £2,500 start
```

**NEW**
```
nearly £2,900 above the £2,500 start
```

**Post-edit verification**
- Re-read line 138: bytes are exactly as intended.
- Both `£` signs (U+00A3) inside the replaced span preserved; the rest of the sentence, including `£5,397.31`, the `<em>not</em>` emphasis and `£3,700.61`, is byte-identical to before.
- Arithmetic re-confirmed independently in `python3`: `2500*1.08**10 - 2500 = 2897.31`, so "nearly £2,900" is true and "more than £2,900" was false.

---

## B-fc-hubs-c-002 — applied

- **File:** `/Users/arvindthandi/efds-study-platform/content/foundation-companion/python.html`
- **Location:** line 315, Debugging task narration
- **Anchor check before edit:** 1 occurrence, exact byte match.

**OLD**
```
\(((1200 \times 1.05) + 1200) \times 1.05\) grown one more year, i.e.
```

**NEW**
```
\((((1200 \times 1.05) + 1200) \times 1.05 + 1200) \times 1.05\), i.e.
```

**Post-edit verification**
- Re-read line 315: bytes are exactly as intended.
- Parenthesis balance inside the new expression: 3 open, 3 close.
- Single-backslash `\( … \)` HTML delimiter form preserved (this is an HTML file).
- Arithmetic re-confirmed independently in `python3`: `(((1200*1.05)+1200)*1.05+1200)*1.05 = 3972.15`, matching the closed form `1200 × 1.05³ + 1200 × 1.05² + 1200 × 1.05 = 3972.15` quoted immediately after, and matching the corrected solution trace later on the page (1260.00 → 2583.00 → 3972.15).
- The trailing `, i.e.` splice reads correctly against the preceding clause: "…the pot should hold \((((…)))\), i.e. \(1200 \times 1.05^3 + … = 3972.15\)."

---

## Global post-edit checks

- `git diff` restricted to the three files in scope shows exactly 6 changed lines and nothing else. No incidental whitespace, reflow or wording changes.
- No `.js` file was edited in this scope, so no quote/brace balance check was applicable.
- No quiz JSON block was edited in this scope, so no JSON parse check was applicable.
- No element id, URL, file name, quiz `answer` index, `choices` length, `patterns` length or navigation structure was altered. The one new URL added (the Lesson 10 link in B-fc-integration-b-001) is the fix itself, as the brief specifies.

---

## OBSERVATIONS (noticed, NOT fixed — out of scope)

1. **Inconsistent internal-link path style within `lesson-09-monte-carlo-finance.html`.** The file mixes two forms for links to sibling lessons in the same directory: the short relative form on line 554 (`<a href="lesson-08-densities-expected-values.html">Lesson 8</a>`, inside "Project connection") and the long root-relative-ish form on line 558 (`<a href="../../../content/foundation-companion/integration/lesson-08-densities-expected-values.html">`). Both resolve correctly, so this is cosmetic only. The new Lesson 10 link added by B-fc-integration-b-001 deliberately follows the long form to match its immediate neighbour on line 558, per the brief's exact edit. Not a defect; recorded only so a future style pass knows the inconsistency predates this change.

2. **`lesson-10-improper-type-ii-and-failures.html` line 530 claims the final-lesson role.** This is now correct and consistent with the repaired lesson-9 next-action, since Lesson 10 genuinely is last in the hub's ordered list. No action needed — noted here so the pairing is on record.

No other defects were noticed in the edited regions.
