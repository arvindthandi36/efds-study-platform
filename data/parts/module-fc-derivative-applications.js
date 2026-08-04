/* module-fc-derivative-applications.js — lesson registry, flashcards and question bank
   for the "Applications of derivatives" reinforcement lesson.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["fc-derivative-applications"] = {
  lessons: [
    { id: "fc-derivative-applications-main",
      title: "Applications of derivatives",
      url: "content/foundation-companion/derivative-applications.html",
      type: "reinforcement", estMinutes: 50, difficulty: "foundation",
      required: [{ topic: "differentiation", level: 2 }],
      recommended: [],
      appliesTopics: ["derivative-applications", "curve-sketching", "optimisation", "mean-value-theorem", "rolles-theorem", "linear-approximation", "newton-raphson"],
      domains: ["mathematics", "economics", "finance"],
      stretch: false,
      summary: "Use first and second derivatives to classify extrema and sketch curves, apply the Mean Value Theorem, and put tangent lines to work twice over — linear approximation and Newton–Raphson — through profit maximisation and bond-yield solving." }
  ],
  flashcards: [
    { front: "Critical point — definition (and Fermat's theorem)",
      back: "A point \\(c\\) in the domain of \\(f\\) where \\(f'(c)=0\\) or \\(f'(c)\\) does not exist. Interior local extrema can occur only at critical points — but not every critical point is an extremum: \\(f(x)=x^3\\) has \\(f'(0)=0\\) yet keeps rising through the origin.",
      type: "definition", subject: "mathematics" },
    { front: "First-derivative test — definition",
      back: "If \\(f'\\) changes sign from \\(+\\) to \\(-\\) at \\(c\\), then \\(f(c)\\) is a local maximum; from \\(-\\) to \\(+\\), a local minimum; no sign change, neither. Built from the sign table of \\(f'\\) between critical points.",
      type: "definition", subject: "mathematics" },
    { front: "Second-derivative test — formula",
      back: "If \\(f'(c)=0\\) and \\(f''(c)<0\\): local maximum. If \\(f''(c)>0\\): local minimum. If \\(f''(c)=0\\) the test is silent — fall back on the sign table (for \\(x^4\\) and \\(x^3\\) the second derivative vanishes at \\(0\\) and only the sign table settles it).",
      type: "formula", subject: "mathematics" },
    { front: "Rolle's Theorem — statement",
      back: "If \\(f\\) is continuous on \\([a,b]\\), differentiable on \\((a,b)\\), and \\(f(a)=f(b)\\), then some \\(c\\in(a,b)\\) has \\(f'(c)=0\\). It is the Mean Value Theorem with a horizontal chord.",
      type: "definition", subject: "mathematics" },
    { front: "Mean Value Theorem — formula",
      back: "If \\(f\\) is continuous on \\([a,b]\\) and differentiable on \\((a,b)\\), some \\(c\\in(a,b)\\) satisfies \\(f'(c)=\\frac{f(b)-f(a)}{b-a}\\): the instantaneous rate somewhere equals the average rate over the interval. Both hypotheses matter — \\(|x|\\) on \\([-1,1]\\) breaks the conclusion.",
      type: "formula", subject: "mathematics" },
    { front: "Linear approximation (linearisation) — formula",
      back: "Near \\(x=a\\): \\(f(x)\\approx L(x)=f(a)+f'(a)(x-a)\\). Concave \\(f\\) lies below its tangents, so the estimate overshoots; convex \\(f\\) lies above, so it undershoots. Bond duration is this formula applied to the price–yield curve.",
      type: "formula", subject: "mathematics" },
    { front: "Newton–Raphson iteration — formula",
      back: "To solve \\(f(x)=0\\): \\(x_{n+1}=x_n-\\frac{f(x_n)}{f'(x_n)}\\) — slide down the tangent line to the axis and repeat. Typically the number of correct digits roughly doubles per step; a near-horizontal tangent (\\(f'\\approx0\\)) is the failure mode. This is the algorithm inside yield-to-maturity and IRR solvers.",
      type: "formula", subject: "mathematics" },
    { front: "First-order condition in economics — why MR = MC",
      back: "Profit is \\(\\pi(Q)=R(Q)-C(Q)\\), so \\(\\pi'(Q)=R'(Q)-C'(Q)\\), and setting \\(\\pi'=0\\) is the condition \\(MR=MC\\). The calculus rule and the economics rule are one statement; the second-order condition \\(\\pi''<0\\) (concavity) confirms a maximum.",
      type: "definition", subject: "economics" }
  ],
  questions: [
    { q: "Find the local maximum value of \\(f(x)=x^3-6x^2+9x+2\\).",
      choices: ["6", "2", "1", "3"],
      answer: 0,
      explain: "Differentiate and factorise: \\(f'(x)=3x^2-12x+9=3(x^2-4x+3)=3(x-1)(x-3)\\), zero at \\(x=1\\) and \\(x=3\\). Classify with \\(f''(x)=6x-12\\): \\(f''(1)=-6<0\\), so \\(x=1\\) is a local maximum; \\(f''(3)=6>0\\), so \\(x=3\\) is a local minimum. The local maximum value is \\(f(1)=1-6+9+2=6\\). The distractors: \\(2\\) is the local minimum value \\(f(3)=27-54+27+2=2\\), while \\(1\\) and \\(3\\) are the locations of the extrema, not values of \\(f\\).",
      subject: "mathematics" },
    { q: "Find the point \\(c\\) guaranteed by the Mean Value Theorem for \\(f(x)=x^2\\) on \\([2,6]\\).",
      choices: ["4", "8", "2", "6"],
      answer: 0,
      explain: "The hypotheses hold: polynomials are continuous and differentiable everywhere. Average slope: \\(\\frac{f(6)-f(2)}{6-2}=\\frac{36-4}{4}=\\frac{32}{4}=8\\). The MVT promises \\(c\\in(2,6)\\) with \\(f'(c)=8\\). Since \\(f'(x)=2x\\), solve \\(2c=8\\) to get \\(c=4\\), which lies inside \\((2,6)\\). Answering \\(8\\) reports the average slope — the value of \\(f'(c)\\) — rather than the point \\(c\\); the endpoints \\(2\\) and \\(6\\) are excluded by the theorem's open interval.",
      subject: "mathematics" },
    { q: "Apply one Newton–Raphson iteration to \\(f(x)=x^2-5\\) starting from \\(x_0=2\\). What is \\(x_1\\)?",
      choices: ["2.25", "1.75", "2.5", "2.2"],
      answer: 0,
      explain: "\\(f(2)=4-5=-1\\) and \\(f'(x)=2x\\), so \\(f'(2)=4\\). The iteration gives \\(x_1=x_0-\\frac{f(x_0)}{f'(x_0)}=2-\\frac{-1}{4}=2+\\frac{1}{4}=2.25\\). Subtracting a negative moves the iterate up, towards \\(\\sqrt{5}\\approx2.2361\\). Answering \\(1.75=2-\\frac{1}{4}\\) means the minus signs collided — the classic sign error in this formula.",
      subject: "mathematics" },
    { q: "Use the linearisation of \\(f(x)=\\sqrt{x}\\) at \\(a=9\\) to estimate \\(\\sqrt{9.2}\\) (4 decimal places).",
      choices: ["3.0333", "3.0667", "3.0300", "2.9667"],
      answer: 0,
      explain: "\\(f(9)=3\\) and \\(f'(x)=\\frac{1}{2\\sqrt{x}}\\), so \\(f'(9)=\\frac{1}{2\\times3}=\\frac{1}{6}\\). The linearisation is \\(L(x)=3+\\frac{1}{6}(x-9)\\), so \\(\\sqrt{9.2}\\approx L(9.2)=3+\\frac{0.2}{6}=3+0.0333\\ldots=3.0333\\). The true value is \\(3.0332\\) (4 d.p.): the estimate overshoots slightly because \\(\\sqrt{x}\\) is concave, so its graph lies below the tangent line. Answering \\(3.0667\\) uses \\(f'(9)=\\frac{1}{3}\\) — forgetting the \\(2\\) in \\(\\frac{1}{2\\sqrt{x}}\\).",
      subject: "mathematics" },
    { q: "A monopolist faces inverse demand \\(P(Q)=80-2Q\\) with cost \\(C(Q)=Q^2+8Q+20\\). What is the profit-maximising output?",
      choices: ["12", "18", "9", "36"],
      answer: 0,
      explain: "Revenue: \\(R(Q)=(80-2Q)Q=80Q-2Q^2\\). Profit: \\(\\pi(Q)=80Q-2Q^2-(Q^2+8Q+20)=72Q-3Q^2-20\\). First-order condition: \\(\\pi'(Q)=72-6Q=0\\), so \\(Q^*=12\\). Second-order condition: \\(\\pi''(Q)=-6<0\\) everywhere — concave, so this is the global maximum. The marginal check agrees: \\(MR(Q)=80-4Q\\) gives \\(MR(12)=80-48=32\\), and \\(MC(Q)=2Q+8\\) gives \\(MC(12)=24+8=32\\); equal, as \\(\\pi'=0\\) requires. The price is \\(80-2(12)=56\\) and the maximum profit \\(\\pi(12)=864-432-20=412\\). Answering \\(18=\\frac{72}{4}\\) comes from differentiating the \\(-2Q^2\\) term but not the cost's \\(Q^2\\).",
      subject: "economics" }
  ]
};
