# Content-authoring guide

The binding contract for every lesson, module hub, assessment, project, and
interview card on this platform. Content that violates this guide fails QC.

## 1. Voice and quality

- **British English** throughout (organise, prioritise, maximise, behaviour).
- Banned words when describing steps: *clearly, obviously, trivial, trivially, simply,
  just, of course, easy, easily* (in the sense of dismissing difficulty).
- **Never skip algebraic or logical steps** in worked solutions. Every line follows
  from the previous one; if a step uses a rule, name the rule.
- **Verify every number.** Recompute each worked example and quiz answer from
  scratch before writing it down. An arithmetic error in teaching material is a
  critical defect.
- No placeholders: no "Lorem ipsum", no "coming soon", no empty sections, no
  fake buttons, no invented URLs, no fabricated citations. If a section genuinely
  has nothing to say, remove the section rather than pad it.
- Explain intuitively **before** formal notation. Motivate with an economics,
  finance or data question wherever honest.
- Maths uses KaTeX delimiters: `\(x^2\)` inline, `$$ … $$` display. Escape
  backslashes correctly in quiz JSON (`\\(`, `\\frac`).

## 2. File layout and depth

| Kind | Path | `{base}` prefix |
|---|---|---|
| Module hub | `content/<section-dir>/<module-slug>.html` | `../../` |
| Lesson page | `content/<section-dir>/<module-slug>/lesson-NN-<slug>.html` | `../../../` |

`<section-dir>` is `foundation-companion`, `year-1`, `year-2` or `year-3`.

## 3. Page skeleton (exact)

Every page uses this skeleton. Replace `{base}`, `{title}`, `{desc}`, the body
attributes and the main content. Do not add or remove script tags.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} — EFDS Companion</title>
<meta name="description" content="{desc}">
<link rel="icon" href="{base}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{base}css/main.css">
<script>(function(){try{var t=localStorage.getItem('efds:v1:theme');if(t)document.documentElement.dataset.theme=JSON.parse(t);else if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';}catch(e){}})();</script>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"
  onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false});"></script>
</head>
<body data-page-id="{page-id}" data-page-title="{short title}" data-crumbs="{Crumb|url;Crumb2|url2}">
<div id="app">
  <aside id="sidebar" aria-label="Main navigation"></aside>
  <div class="main-col">
    <header id="topbar"></header>
    <main id="content">
      <!-- PAGE CONTENT -->
    </main>
    <footer id="site-footer"></footer>
  </div>
</div>
<script src="{base}data/current-plan.js"></script>
<script src="{base}data/mistake-patterns.js"></script>
<script src="{base}data/subjects.js"></script>
<script src="{base}data/curriculum.js"></script>
<script src="{base}data/curriculum-years.js"></script>
<script src="{base}data/mappings.js"></script>
<script src="{base}data/resources.js"></script>
<script src="{base}data/projects.js"></script>
<script src="{base}data/interview.js"></script>
<script src="{base}data/assessments.js"></script>
<script src="{base}data/generated.js"></script>
<script src="{base}data/sources.js"></script>
<script src="{base}data/uncertainties.js"></script>
<script src="{base}js/core.js"></script>
<script src="{base}js/validate.js"></script>
<script src="{base}js/engine.js"></script>
<script src="{base}js/quiz.js"></script>
<script src="{base}js/render.js"></script>
<script src="{base}js/pyrunner.js"></script>
</body>
</html>
```

- `data-page-id` = path without `.html`, e.g.
  `content/foundation-companion/integration/lesson-04-substitution`.
- `data-crumbs` example for a lesson:
  `Foundation companion|foundation.html;Integration|content/foundation-companion/integration.html`.

## 4. Lesson-page structure (the 22 sections)

Every mathematical/statistical/quantitative lesson contains, in order (use `<h2>`
for each; omit a section ONLY if genuinely inapplicable, e.g. no code in a pure
proof lesson):

1. **Learning objective** — one or two sentences.
2. **Connection to your current plan** — `<div class="box connect">` naming the
   plan topic(s) this reinforces/applies.
3. **Why this matters in EFDS** — where the idea appears in the degree.
4. **Prerequisites** — bulleted, each linking to the relevant page.
5. **Readiness** — exactly: `<div data-readiness-lesson="{lessonId}"></div>`
   (the shell paints it live from the user's plan).
6. **Intuitive explanation** — plain prose, a picture in words.
7. **Formal definition** — `<div class="box def">`.
8. **Recognition rule** — how to spot that this tool is the one to use.
9. **Formula / method** — `<div class="box method">` with a numbered universal
   checklist.
10. **Simple example** — fully worked, every step.
11. **Intermediate example** — fully worked.
12. **Difficult example** — fully worked.
13. **Applied EFDS example** — economics/finance/statistics use, fully worked.
14. **Common mistake** — `<div class="box trap">`.
15. **Diagnosis** — why that mistake happens and how to self-detect it; name the
    mistake-pattern id (see §6).
16. **Universal checklist** — the method box repeated as a compact list if not
    already covered in §9.
17. **Practice questions** — numbered; at least 4 per lesson.
18. **Complete solutions** — one `<details class="solution">` per question,
    every step shown.
19. **Confidence check** — a 3–5 question quiz (see §5), `data-module` set.
20. **Interview explanation** — 2–4 sentences you could say aloud.
21. **Project connection** — link to a relevant project if one exists.
22. **Next action** — link to next lesson AND a "return to your main plan" note.

End every lesson with:
```html
<p><button class="btn" data-lesson-complete="{lessonId}">Mark lesson as completed</button></p>
```

### Coding lessons additionally contain
explanation → runnable commented code in `<pre><code>` → **expected output** in
`<pre class="expected-output">` → small task → medium task → challenge task →
collapsible solutions → a debugging task (broken code + fix in a solution block).
Where interactivity helps, add a runner:

```html
<div class="pyrunner">
<textarea aria-label="Python code" rows="8">> your starter code</textarea>
<button class="btn small" data-run>Run ▸</button>
</div>
```

## 4b. Deep-lesson UX layer (Stage A onwards)

Lesson pages written for the depth upgrade additionally use:

- **Opt-in attributes on `<body>`**: add `data-lesson-toc` — the shell then
  builds the sticky contents rail from your `<h2>`s and injects the
  Essentials/Full study-mode toggle under the `<h1>`. Do not build either
  by hand.
- **Study modes**: wrap deep material — long derivations, proofs, extra
  worked examples, extended applications — in `<div class="full-only">…</div>`.
  Everything outside `.full-only` is the Essentials view, which must remain a
  coherent mini-lesson on its own: objectives, must-know definitions and
  formulas, ONE central worked example, common mistakes, checklist, quiz.
  Never put the quiz, the mistakes box or the formula list inside `.full-only`.
- **Stop-and-practise checkpoints** (2–3 per lesson, after major sections):

```html
<div class="checkpoint">
<div class="box-title">Stop and practise</div>
<p>Compute \(…\) before moving on.</p>
<details><summary>Check your answer</summary><div>…full working…</div></details>
</div>
```

- **Hub lesson rosters**: the hub page lists lessons in a
  `table` with class `lesson-roster`; each row carries
  `<span data-lesson-state="{lessonId}"></span>` (the shell paints ✓/not
  started), the estimated minutes, and the lesson type. Hubs keep ALL their
  existing content (checklist, quizzes, formula sheet, resources) — hub edits
  are additive only.
- **Registry additions** go in `data/parts/module-<id>.lessons.js`
  (`EFDS.moduleData["<id>"].lessons.push({...})` per lesson — the base part
  already initialised the object). Question-bank growth goes in
  `module-<id>.qbank.js` (`.questions.push`, `.flashcards.push`); extra
  assessments (second timed set, cumulative module test) in
  `data/parts/assessments-<id>-extra.js`. Never edit the base part files.
- **Lesson ids** are `<module-id>-lNN` matching the file
  `lesson-NN-<slug>.html`; the readiness div and completion button use this id.

## 5. Quiz JSON (exact schema)

```html
<div class="quiz" data-module="{moduleId}" data-subject="{subjectId}">
<script type="application/json">
{
  "id": "{moduleId}-quiz-1",
  "title": "Confidence check: …",
  "questions": [
    { "type": "mc", "q": "… \\(x^2\\) …",
      "choices": ["…", "…", "…", "…"],
      "answer": 2,
      "patterns": [null, "sign-error", null, "wrong-limits"],
      "explain": "Full reasoning, every step." },
    { "type": "numeric", "q": "…", "answer": 12.5, "tolerance": 0.01,
      "pattern": "algebra-slip", "explain": "…" }
  ]
}
</script>
</div>
```

- `answer` is a 0-based index (mc) or a number (numeric).
- `patterns[i]` diagnoses choosing wrong choice `i`; `null` for the correct one
  or undiagnosed distractors. Timed assessments add `"mode": "exam",
  "timeLimitMin": N`.
- Quiz ids must be globally unique. Double-check every `answer` index points at
  the correct choice.

## 6. Mistake-pattern ids

`sign-error, wrong-limits, missing-chain-factor, deriv-integral-confusion,
conditions-ignored, algebra-slip, inequality-direction, notation-misread,
probability-misinterpretation, code-syntax, data-leakage,
causal-misinterpretation, units-scaling, compounding-convention`

## 7. Plan-topic ids (for gates and connections)

`algebra, functions-graphs, limits, continuity, differentiation, product-rule,
quotient-rule, chain-rule, implicit-differentiation, logarithmic-differentiation,
derivative-applications, curve-sketching, optimisation, mean-value-theorem,
rolles-theorem, linear-approximation, newton-raphson, riemann-sums,
definite-integration, ftc, substitution, integration-by-parts, partial-fractions,
improper-integrals, sequences-series, multivariable-calculus, partial-derivatives,
constrained-optimisation, linear-algebra, probability, statistics, econometrics,
python, data-analysis, quant-finance-applications`

Levels: 0 Not studied · 1 Currently studying · 2 Understand with help ·
3 Mostly confident · 4 Can solve independently · 5 Can explain to someone else.

## 8. Module data part (one file per module)

Path: `data/parts/module-{moduleId}.js`. Concatenated into `data/generated.js`
by `tools/build.py`. Format:

```js
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["{moduleId}"] = {
  lessons: [
    { id: "{moduleId}-l01", title: "…", url: "content/…/lesson-01-….html",
      type: "reinforcement",            // reinforcement | application | extension
      estMinutes: 40, difficulty: "foundation",
      required: [{ topic: "ftc", level: 2 }],
      recommended: [],
      appliesTopics: ["definite-integration"],
      domains: ["mathematics"],          // subject ids
      stretch: false,
      summary: "One sentence for search." }
  ],
  flashcards: [
    { front: "…", back: "…", type: "definition", subject: "mathematics" },
    { front: "Name — formula", back: "\\(…\\)", type: "formula", subject: "mathematics" }
  ],
  questions: [
    { q: "…", choices: ["…"], answer: 0, explain: "…", subject: "mathematics" }
  ]
};
```

≥ 10 flashcards (mix of `definition` and `formula`) and ≥ 6 bank questions per
reference module. Lesson `required`/`appliesTopics` are specified per lesson in
your task brief — copy them exactly; they drive the readiness engine.

## 8b. Problem sets & practice sheets (assessment expansion)

Problem sets live in `data/parts/assessments-ps-*.js` files appending to
`EFDS.assessments.problemSets`. Exact field set:

```js
EFDS.assessments.problemSets.push({
  id: "ps-differentiation-2",          // globally unique, kebab-case
  title: "Differentiation — problem set 2 (intermediate)",
  moduleId: "fc-differentiation",       // owning module id, or null
  subject: "mathematics",               // one subject id
  level: "foundation" | "intermediate" | "exam",
  required: [{ topic: "chain-rule", level: 2 }],   // plan-topic gates
  estMinutes: 60, marks: 30,
  difficulty: "foundation|intermediate|advanced",  // mirrors level
  brief: "<p>…what this set practises and how to attempt it…</p>",
  questionsHtml: "<ol><li>…multi-part questions, parts (a)(b)(c) with mark tags like <em>[4]</em>…</li></ol>",
  markScheme: "<p>…per-part mark allocation with method/accuracy split…</p>",
  solutionsHtml: "<div>…COMPLETE step-by-step solutions, no skipped algebra…</div>",
  commonErrors: ["…", "…"]
});
```

Sizing conventions: **foundation** ≈ 20 marks / 30–40 min / 5–6 questions;
**intermediate** ≈ 30 marks / 45–60 min / 5–6 harder multi-part questions;
**exam** ≈ 40 marks / 60 min / 4–5 exam-standard questions (state that the
70/60/50/40 practice bands apply and are not Imperial boundaries).
Exception: the twelve **Year 3 elective exam sets** deliberately use
`estMinutes: 75` (40 marks / 75 min), stated in each brief — the advanced
discursive parts need the extra reading and writing time. Do not flag this
in QC.
Mark schemes use the M/A method–accuracy split for computational parts;
wholly discursive sets (e.g. research-methods or essay-style content such as
`ps-y3-final-project-questions-and-methods`) may use B (independent) marks
throughout by design.
Every number in questions AND solutions must be recomputed with python3 before
writing. Solutions must show every algebraic step and name the rule used.
Ladder sets must be genuinely disjoint in questions but coherent in coverage;
harder sets may assume the earlier ones.

## 9. Content statuses

Module `contentStatus` in the curriculum data: `planned → drafted → reviewed →
tested → complete`. Only the build coordinator changes it, only truthfully:
`complete` requires the full reference-module checklist (≥8 lessons, ≥15 worked
examples, ≥30 practice questions with solutions, 2 quizzes, 1 problem set,
1 timed assessment, 1 project link, formula sheet, verified resources, plan
mappings) plus a passed arithmetic-verification pass.

## 10. Module hub pages

Contain: title + badges, `<div data-readiness-module="{id}"></div>`, module
overview, why it matters, prerequisite list with plan links, the lesson list in
recommended order (linking every lesson, with type and minutes), the topic
checklist (`<ul class="topic-list">` of
`<li class="topic-item"><label><input type="checkbox" class="topic-check"
data-topic="{moduleId}/{slug}"> {topic title}</label></li>` using EXACTLY the
slugs from the curriculum data), a progress bar
(`<div class="progressbar" data-progress-module="{id}"><span></span></div>`),
the formula sheet, the problem set and timed assessment (or links to them),
recommended textbooks (honest, no links needed) and verified free resources
(only URLs from `data/resources.js`), and links to prerequisite / subsequent
modules.
