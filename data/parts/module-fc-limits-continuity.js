/* module-fc-limits-continuity.js — lesson registry, flashcards and question bank
   for the "Limits and continuity" support lesson.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["fc-limits-continuity"] = {
  lessons: [
    { id: "fc-limits-continuity-main",
      title: "Limits and continuity",
      url: "content/foundation-companion/limits-continuity.html",
      type: "reinforcement", estMinutes: 50, difficulty: "foundation",
      required: [],
      recommended: [],
      appliesTopics: ["limits", "continuity"],
      domains: ["mathematics"],
      stretch: false,
      summary: "Evaluate limits by substitution, factorising, conjugates and leading-term comparison, master the three-part definition of continuity, and use the Intermediate Value Theorem to guarantee a bond's yield exists before any solver searches for it." }
  ],
  flashcards: [
    { front: "Limit — working definition",
      back: "\\(\\lim_{x\\to a}f(x)=L\\) means \\(f(x)\\) can be made as close to \\(L\\) as demanded by taking \\(x\\) close enough to \\(a\\), with \\(x\\neq a\\). The value \\(f(a)\\) — even whether it exists — plays no role.",
      type: "definition", subject: "mathematics" },
    { front: "One-sided limits — when does the two-sided limit exist?",
      back: "\\(\\lim_{x\\to a^-}f(x)\\) uses only \\(x&lt;a\\); \\(\\lim_{x\\to a^+}f(x)\\) uses only \\(x>a\\). The two-sided limit exists exactly when both one-sided limits exist and are equal. Piecewise functions and \\(|x-a|\\) are the standard triggers for computing the sides separately.",
      type: "definition", subject: "mathematics" },
    { front: "Continuity at a point — the three conditions",
      back: "\\(f\\) is continuous at \\(x=a\\) when (1) \\(f(a)\\) is defined, (2) \\(\\lim_{x\\to a}f(x)\\) exists, and (3) the limit equals \\(f(a)\\). All three must hold at once; each of the first two can hold while the others fail.",
      type: "definition", subject: "mathematics" },
    { front: "Intermediate Value Theorem — statement and use",
      back: "If \\(f\\) is continuous on \\([a,b]\\) and \\(N\\) lies strictly between \\(f(a)\\) and \\(f(b)\\), some \\(c\\in(a,b)\\) has \\(f(c)=N\\). In particular a sign change of a continuous function brackets a root — the argument that guarantees a bond's yield exists before a solver hunts for it.",
      type: "definition", subject: "mathematics" },
    { front: "Continuous compounding — the defining limit",
      back: "\\(\\lim_{n\\to\\infty}\\left(1+\\frac{r}{n}\\right)^{n}=e^{r}\\). Continuous compounding is the limit of ever-finer discrete compounding, and it is where the discount factor \\(e^{-rt}\\) comes from.",
      type: "formula", subject: "mathematics" },
    { front: "Standard limit \\(\\frac{\\sin x}{x}\\) — formula",
      back: "\\(\\lim_{x\\to 0}\\frac{\\sin x}{x}=1\\), with \\(x\\) in radians. The squeeze \\(\\cos x\\le\\frac{\\sin x}{x}\\le 1\\) near \\(0\\) forces it, and it is the engine behind the derivatives of \\(\\sin\\) and \\(\\cos\\).",
      type: "formula", subject: "mathematics" },
    { front: "Limits at infinity for rational functions — degree rule",
      back: "Divide top and bottom by the highest power of \\(x\\) in the denominator, then use \\(1/x^k\\to 0\\). Shortcut: equal degrees give the ratio of leading coefficients; bigger degree below gives \\(0\\); bigger degree on top gives no finite limit.",
      type: "formula", subject: "mathematics" },
    { front: "Indeterminate form — what \\(\\frac{0}{0}\\) actually means",
      back: "An indeterminate form (\\(\\frac{0}{0}\\), \\(\\frac{\\infty}{\\infty}\\), \\(\\infty-\\infty\\)) is an instruction to transform the expression — factor and cancel, multiply by a conjugate, or apply a standard limit — never an answer. Concluding \"does not exist\" from \\(\\frac{0}{0}\\) is the conditions-ignored trap.",
      type: "definition", subject: "mathematics" }
  ],
  questions: [
    { q: "Evaluate \\(\\displaystyle\\lim_{x\\to 5}\\frac{x^2-25}{x-5}\\).",
      choices: ["10", "0", "5", "The limit does not exist"],
      answer: 0,
      explain: "Substituting \\(x=5\\) gives \\(\\frac{0}{0}\\) — an instruction to transform, not a conclusion. Factor the difference of two squares: \\(x^2-25=(x-5)(x+5)\\). For every \\(x\\neq 5\\), \\(\\frac{(x-5)(x+5)}{x-5}=x+5\\); the cancellation is valid because the limit never looks at \\(x=5\\) itself. By continuity of the polynomial \\(x+5\\), the limit is \\(5+5=10\\). The function being undefined at \\(x=5\\) does not make the limit fail to exist.",
      subject: "mathematics" },
    { q: "Evaluate \\(\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{x+9}-3}{x}\\).",
      choices: ["\\(\\frac{1}{6}\\)", "0", "\\(\\frac{1}{3}\\)", "The limit does not exist"],
      answer: 0,
      explain: "Substitution gives \\(\\frac{\\sqrt{9}-3}{0}=\\frac{0}{0}\\), so multiply by the conjugate \\(\\sqrt{x+9}+3\\) over itself. Using \\((A-B)(A+B)=A^2-B^2\\), the numerator becomes \\((x+9)-9=x\\), so the quotient equals \\(\\frac{x}{x(\\sqrt{x+9}+3)}=\\frac{1}{\\sqrt{x+9}+3}\\) for \\(x\\neq 0\\). Substituting now: \\(\\frac{1}{\\sqrt{9}+3}=\\frac{1}{3+3}=\\frac{1}{6}\\). Numerical check: at \\(x=10^{-8}\\) the original expression is \\(0.16666668\\ldots\\), consistent with \\(\\frac{1}{6}\\approx0.1667\\).",
      subject: "mathematics" },
    { q: "Evaluate \\(\\displaystyle\\lim_{x\\to\\infty}\\frac{7x^2+3x}{2x^2-5}\\).",
      choices: ["\\(\\frac{7}{2}\\)", "0", "7", "No finite limit exists"],
      answer: 0,
      explain: "Divide numerator and denominator by \\(x^2\\), the highest power in the denominator: \\(\\frac{7+3/x}{2-5/x^2}\\). As \\(x\\to\\infty\\), \\(\\frac{3}{x}\\to 0\\) and \\(\\frac{5}{x^2}\\to 0\\), so by the limit laws the quotient tends to \\(\\frac{7+0}{2-0}=\\frac{7}{2}\\). The shortcut agrees: equal degrees, so the limit is the ratio of leading coefficients. Answering \\(7\\) uses the numerator's coefficient alone; answering \\(0\\) treats the denominator as dominant, which needs a strictly larger degree below.",
      subject: "mathematics" },
    { q: "Let \\(f(x)=ax-1\\) for \\(x\\le 2\\) and \\(f(x)=x^2+3\\) for \\(x>2\\). Which value of \\(a\\) makes \\(f\\) continuous at \\(x=2\\)?",
      choices: ["4", "3", "7", "2"],
      answer: 0,
      explain: "Continuity at \\(2\\) requires the one-sided limits and the value to agree. Right-hand limit: \\(\\lim_{x\\to 2^+}(x^2+3)=2^2+3=4+3=7\\). Left-hand limit and value: \\(\\lim_{x\\to 2^-}(ax-1)=2a-1\\). Setting them equal: \\(2a-1=7\\), so \\(2a=8\\) and \\(a=4\\). Check: with \\(a=4\\), both formulas give \\(7\\) at \\(x=2\\). Answering \\(7\\) reports the shared limit value rather than the parameter asked for.",
      subject: "mathematics" },
    { q: "Let \\(h(x)=x^3-4x+1\\). Given \\(h(0)=1\\) and \\(h(1)=-2\\), which conclusion does the Intermediate Value Theorem justify on \\([0,1]\\)?",
      choices: ["\\(h\\) has a root somewhere in \\((0,1)\\)", "\\(h\\) has no root in \\((0,1)\\)", "\\(h\\) has a root at exactly \\(x=\\tfrac{1}{2}\\)", "The IVT does not apply, because \\(h(0)\\) and \\(h(1)\\) have opposite signs"],
      answer: 0,
      explain: "Check the hypotheses. Continuity: \\(h\\) is a polynomial, hence continuous on \\([0,1]\\). Sign change: \\(h(0)=0-0+1=1>0\\) and \\(h(1)=1-4+1=-2<0\\), so \\(0\\) lies strictly between \\(h(1)=-2\\) and \\(h(0)=1\\). The IVT therefore gives some \\(c\\in(0,1)\\) with \\(h(c)=0\\) — existence, and nothing more precise. The theorem never names the location, so \\(x=\\tfrac{1}{2}\\) exactly is unjustified; and an opposite-sign pair is what makes the IVT bite, not what blocks it.",
      subject: "mathematics" }
  ]
};
