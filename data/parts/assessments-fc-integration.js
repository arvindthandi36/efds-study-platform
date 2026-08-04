/* assessments-fc-integration.js — problem set and timed assessment for the
   "Integration and its applications" reference module.
   Concatenated into data/assessments aggregate by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.problemSets.push({
  id: "fc-integration-ps1",
  title: "Integration and its applications — problem set 1",
  moduleId: "fc-integration",
  subject: "mathematics",
  level: "intermediate",
  required: [
    { topic: "ftc", level: 2 },
    { topic: "substitution", level: 2 },
    { topic: "integration-by-parts", level: 2 },
    { topic: "partial-fractions", level: 2 },
    { topic: "improper-integrals", level: 2 }
  ],
  estMinutes: 90,
  marks: 40,
  difficulty: "intermediate",
  brief: "<p>Six questions, 40 marks, 90 minutes. The set walks the full arc of the module: Riemann sums, the Fundamental Theorem, the three core techniques, improper integrals, and the probability and Monte Carlo applications. Attempt every part before opening the solutions — partial credit follows the mark scheme, so written working matters. A calculator is allowed; a computer is needed only for Question 6 if you choose to check your answers by simulation.</p>",
  questionsHtml: "<ol>" +
    "<li><strong>Riemann sums bracket the integral (6 marks).</strong> Let \\(f(x)=4-x^2\\) on \\([0,2]\\) with \\(n=4\\) equal subintervals.<br>(a) Compute the left-endpoint and right-endpoint Riemann sums. <em>[4]</em><br>(b) Evaluate \\(\\int_0^2 (4-x^2)\\,dx\\) exactly and verify that it lies between your two sums, explaining in one sentence why it must for this particular \\(f\\). <em>[2]</em></li>" +
    "<li><strong>Core techniques (8 marks).</strong> Evaluate:<br>(a) \\(\\displaystyle\\int_0^1 (6x^2-4x+3)\\,dx\\) <em>[2]</em><br>(b) \\(\\displaystyle\\int_0^4 x\\sqrt{x^2+9}\\,dx\\) <em>[3]</em><br>(c) \\(\\displaystyle\\int_1^2 \\frac{2x+1}{x^2+x}\\,dx\\), giving an exact answer. <em>[3]</em></li>" +
    "<li><strong>Integration by parts (6 marks).</strong> Evaluate:<br>(a) \\(\\displaystyle\\int_0^1 x^2 e^{x}\\,dx\\) <em>[3]</em><br>(b) \\(\\displaystyle\\int_1^{e} x\\ln x\\,dx\\) <em>[3]</em></li>" +
    "<li><strong>Partial fractions (6 marks).</strong> Evaluate \\(\\displaystyle\\int_3^5 \\frac{x+7}{(x-1)(x+2)}\\,dx\\). Give the exact answer and a decimal to 4 decimal places.</li>" +
    "<li><strong>A power-law density (8 marks).</strong> A random variable \\(X\\) has density \\(f(x)=c\\,x^{-4}\\) for \\(x\\geq1\\) and \\(f(x)=0\\) otherwise.<br>(a) Find \\(c\\). <em>[2]</em><br>(b) Compute \\(E[X]\\). <em>[2]</em><br>(c) Compute \\(\\operatorname{Var}(X)\\). <em>[2]</em><br>(d) Compute \\(P(X>2)\\). <em>[2]</em></li>" +
    "<li><strong>Monte Carlo with error bars (6 marks).</strong> You want \\(\\theta=\\displaystyle\\int_0^1 e^{-x^2/2}\\,dx\\), which has no elementary antiderivative.<br>(a) State the Monte Carlo estimator of \\(\\theta\\) based on \\(n\\) independent draws \\(U_i\\sim\\text{U}(0,1)\\), and state why it is unbiased. <em>[2]</em><br>(b) With \\(n=10{,}000\\) draws the sample mean of \\(e^{-U_i^2/2}\\) is \\(0.8532\\) and the sample standard deviation is \\(0.14\\). Give the standard error and an approximate 95% confidence interval for \\(\\theta\\). <em>[2]</em><br>(c) How many draws are needed to bring the standard error down to at most \\(0.0005\\)? <em>[2]</em></li>" +
    "</ol>",
  markScheme: "<h3>Mark scheme (40 marks)</h3><ol>" +
    "<li><strong>(6)</strong> (a) M1 for \\(\\Delta x=0.5\\) with correct endpoint values of \\(f\\); A1 for left sum \\(6.25\\); M1 for right endpoints; A1 for right sum \\(4.25\\). (b) A1 for the exact value \\(\\tfrac{16}{3}\\); B1 for noting \\(f\\) is decreasing on \\([0,2]\\), so the left sum overestimates and the right sum underestimates, trapping the integral between them.</li>" +
    "<li><strong>(8)</strong> (a) M1 correct antiderivative \\(2x^3-2x^2+3x\\); A1 value \\(3\\). (b) M1 substitution \\(u=x^2+9\\) with \\(x\\,dx=\\tfrac12 du\\) and transformed limits \\(9\\to25\\); M1 antiderivative \\(\\tfrac13 u^{3/2}\\); A1 value \\(\\tfrac{98}{3}\\). (c) M1 recognising the numerator as the derivative of the denominator (or a correct partial-fraction route); M1 antiderivative \\(\\ln|x^2+x|\\); A1 exact value \\(\\ln 3\\).</li>" +
    "<li><strong>(6)</strong> (a) M1 first application of parts reducing \\(x^2e^x\\) to \\(xe^x\\); M1 second application; A1 value \\(e-2\\). (b) M1 parts with \\(u=\\ln x\\), \\(dv=x\\,dx\\); M1 correct \\(\\tfrac{x^2}{2}\\ln x-\\tfrac{x^2}{4}\\); A1 value \\(\\tfrac{e^2+1}{4}\\).</li>" +
    "<li><strong>(6)</strong> M1 correct form \\(\\tfrac{A}{x-1}+\\tfrac{B}{x+2}\\); A1 \\(A=\\tfrac{8}{3}\\); A1 \\(B=-\\tfrac{5}{3}\\); M1 integrating each term to a logarithm; A1 exact value \\(\\tfrac{8}{3}\\ln 2-\\tfrac{5}{3}\\ln\\tfrac{7}{5}\\); A1 decimal \\(1.2876\\).</li>" +
    "<li><strong>(8)</strong> (a) M1 setting \\(\\int_1^{\\infty}c\\,x^{-4}dx=1\\) via a limit; A1 \\(c=3\\). (b) M1 \\(E[X]=\\int_1^{\\infty}3x^{-3}dx\\); A1 \\(\\tfrac32\\). (c) M1 \\(E[X^2]=\\int_1^{\\infty}3x^{-2}dx=3\\); A1 \\(\\operatorname{Var}(X)=3-\\tfrac94=\\tfrac34\\). (d) M1 \\(\\int_2^{\\infty}3x^{-4}dx\\); A1 \\(\\tfrac18\\).</li>" +
    "<li><strong>(6)</strong> (a) B1 estimator \\(\\hat\\theta=\\tfrac1n\\sum e^{-U_i^2/2}\\); B1 unbiasedness because \\(E[e^{-U^2/2}]=\\int_0^1 e^{-x^2/2}\\cdot1\\,dx=\\theta\\). (b) A1 standard error \\(0.0014\\); A1 interval \\(0.8532\\pm1.96\\times0.0014=(0.8505,\\,0.8559)\\) (accept 3–4 d.p.). (c) M1 solving \\(0.14/\\sqrt{n}\\leq0.0005\\); A1 \\(n\\geq78{,}400\\).</li>" +
    "</ol>",
  solutionsHtml: "<h3>Model solutions</h3><ol>" +
    "<li><p><strong>(a)</strong> \\(\\Delta x=(2-0)/4=0.5\\). Left endpoints \\(0, 0.5, 1, 1.5\\) give \\(f\\)-values \\(4,\\ 3.75,\\ 3,\\ 1.75\\), which sum to \\(12.5\\). Left sum \\(=12.5\\times0.5=6.25\\). Right endpoints \\(0.5, 1, 1.5, 2\\) give \\(3.75,\\ 3,\\ 1.75,\\ 0\\), which sum to \\(8.5\\). Right sum \\(=8.5\\times0.5=4.25\\).</p><p><strong>(b)</strong> \\(\\int_0^2(4-x^2)dx=\\left[4x-\\tfrac{x^3}{3}\\right]_0^2=8-\\tfrac83=\\tfrac{16}{3}\\approx5.333\\). Because \\(f(x)=4-x^2\\) is decreasing on \\([0,2]\\), each left rectangle sits above the curve and each right rectangle below it, so \\(4.25\\leq\\tfrac{16}{3}\\leq6.25\\) — which holds.</p></li>" +
    "<li><p><strong>(a)</strong> Antiderivative: \\(\\int(6x^2-4x+3)dx=2x^3-2x^2+3x\\). At \\(1\\): \\(2-2+3=3\\); at \\(0\\): \\(0\\). Value \\(=3\\).</p><p><strong>(b)</strong> Substitute \\(u=x^2+9\\), so \\(du=2x\\,dx\\) and \\(x\\,dx=\\tfrac12 du\\). Limits: \\(x=0\\Rightarrow u=9\\); \\(x=4\\Rightarrow u=25\\). Integral \\(=\\tfrac12\\int_9^{25}\\sqrt{u}\\,du=\\tfrac12\\cdot\\tfrac23\\left[u^{3/2}\\right]_9^{25}=\\tfrac13(125-27)=\\tfrac{98}{3}\\approx32.667\\).</p><p><strong>(c)</strong> The derivative of the denominator \\(x^2+x\\) is \\(2x+1\\) — exactly the numerator. So the integrand is \\(\\tfrac{g'(x)}{g(x)}\\) with antiderivative \\(\\ln|x^2+x|\\). Evaluate: \\(\\ln(6)-\\ln(2)=\\ln 3\\approx1.0986\\).</p></li>" +
    "<li><p><strong>(a)</strong> Parts with \\(u=x^2\\), \\(dv=e^x dx\\): \\(\\int_0^1 x^2e^x dx=\\left[x^2e^x\\right]_0^1-2\\int_0^1 xe^x dx=e-2\\int_0^1 xe^x dx\\). Parts again with \\(u=x\\), \\(dv=e^x dx\\): \\(\\int_0^1 xe^x dx=\\left[xe^x-e^x\\right]_0^1=(e-e)-(0-1)=1\\). Therefore the answer is \\(e-2\\cdot1=e-2\\approx0.7183\\).</p><p><strong>(b)</strong> Parts with \\(u=\\ln x\\), \\(dv=x\\,dx\\), so \\(du=\\tfrac1x dx\\), \\(v=\\tfrac{x^2}{2}\\): \\(\\int_1^e x\\ln x\\,dx=\\left[\\tfrac{x^2}{2}\\ln x\\right]_1^e-\\int_1^e \\tfrac{x}{2}dx=\\tfrac{e^2}{2}-\\left[\\tfrac{x^2}{4}\\right]_1^e=\\tfrac{e^2}{2}-\\tfrac{e^2}{4}+\\tfrac14=\\tfrac{e^2+1}{4}\\approx2.0973\\).</p></li>" +
    "<li><p>Set \\(\\tfrac{x+7}{(x-1)(x+2)}=\\tfrac{A}{x-1}+\\tfrac{B}{x+2}\\), so \\(x+7=A(x+2)+B(x-1)\\). At \\(x=1\\): \\(8=3A\\), so \\(A=\\tfrac83\\). At \\(x=-2\\): \\(5=-3B\\), so \\(B=-\\tfrac53\\). Then \\(\\int_3^5=\\tfrac83\\left[\\ln(x-1)\\right]_3^5-\\tfrac53\\left[\\ln(x+2)\\right]_3^5=\\tfrac83(\\ln4-\\ln2)-\\tfrac53(\\ln7-\\ln5)=\\tfrac83\\ln2-\\tfrac53\\ln\\tfrac75\\approx1.8484-0.5608=1.2876\\).</p></li>" +
    "<li><p><strong>(a)</strong> \\(\\int_1^{R}x^{-4}dx=\\left[-\\tfrac{1}{3}x^{-3}\\right]_1^{R}=\\tfrac13-\\tfrac{1}{3R^3}\\to\\tfrac13\\) as \\(R\\to\\infty\\). For a density, \\(c\\cdot\\tfrac13=1\\), so \\(c=3\\).</p><p><strong>(b)</strong> \\(E[X]=\\int_1^{\\infty}x\\cdot3x^{-4}dx=\\int_1^{\\infty}3x^{-3}dx=\\left[-\\tfrac{3}{2}x^{-2}\\right]_1^{\\infty}=0+\\tfrac32=\\tfrac32\\).</p><p><strong>(c)</strong> \\(E[X^2]=\\int_1^{\\infty}x^2\\cdot3x^{-4}dx=\\int_1^{\\infty}3x^{-2}dx=\\left[-3x^{-1}\\right]_1^{\\infty}=3\\). So \\(\\operatorname{Var}(X)=3-\\left(\\tfrac32\\right)^2=3-\\tfrac94=\\tfrac34\\).</p><p><strong>(d)</strong> \\(P(X>2)=\\int_2^{\\infty}3x^{-4}dx=\\left[-x^{-3}\\right]_2^{\\infty}=0+\\tfrac18=\\tfrac18=0.125\\).</p></li>" +
    "<li><p><strong>(a)</strong> \\(\\hat\\theta=\\tfrac1n\\sum_{i=1}^{n}e^{-U_i^2/2}\\). It is unbiased because each term has expectation \\(E\\left[e^{-U^2/2}\\right]=\\int_0^1 e^{-x^2/2}\\cdot 1\\,dx=\\theta\\) (the density of \\(\\text{U}(0,1)\\) is 1 on \\([0,1]\\)), and the mean of unbiased terms is unbiased.</p><p><strong>(b)</strong> Standard error \\(=0.14/\\sqrt{10000}=0.14/100=0.0014\\). Approximate 95% interval: \\(0.8532\\pm1.96\\times0.0014=0.8532\\pm0.0027\\), i.e. \\((0.8505,\\ 0.8559)\\). (The true value is \\(0.8556\\), inside the interval.)</p><p><strong>(c)</strong> Require \\(0.14/\\sqrt{n}\\leq0.0005\\), so \\(\\sqrt{n}\\geq 280\\) and \\(n\\geq280^2=78{,}400\\) draws — the square-root law makes the last decimal place expensive.</p></li>" +
    "</ol>",
  commonErrors: [
    "Carrying the original x-limits into the u-integral after substituting — transform the limits at the same time as the variable.",
    "Dropping the constant factor when du = 2x dx (writing du = x dx), which doubles or halves the answer.",
    "Sign slips in integration by parts, especially in the subtracted integral of part (b) of Question 3.",
    "Evaluating improper integrals without the limit step, so divergence would never be detected.",
    "Computing Var(X) as E[X^2] alone and forgetting to subtract (E[X])^2.",
    "Reporting a Monte Carlo estimate without a standard error — an estimate without error bars is not an answer."
  ]
});

EFDS.assessments.exams.push({
  title: "Integration and its applications — timed assessment",
  estMinutes: 60,
  moduleId: "fc-integration",
  subject: "mathematics",
  quiz: {
    id: "fc-integration-exam",
    title: "Integration and its applications — timed assessment",
    mode: "exam",
    timeLimitMin: 60,
    questions: [
      { type: "mc",
        q: "Which expression equals \\(\\displaystyle\\int_0^1 x^2\\,dx\\) by definition?",
        choices: [
          "\\(\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^{n}\\left(\\tfrac{i}{n}\\right)^2\\tfrac{1}{n}\\)",
          "\\(\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^{n}\\left(\\tfrac{i}{n}\\right)^2\\)",
          "\\(\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^{n}\\tfrac{i}{n}\\cdot\\tfrac{1}{n}\\)",
          "\\(\\displaystyle\\sum_{i=1}^{100}\\left(\\tfrac{i}{100}\\right)^2\\tfrac{1}{100}\\)"
        ],
        answer: 0,
        patterns: [null, "units-scaling", "notation-misread", "conditions-ignored"],
        explain: "Partition \\([0,1]\\) into \\(n\\) pieces of width \\(\\Delta x=\\tfrac1n\\) with right endpoints \\(x_i=\\tfrac{i}{n}\\). The Riemann sum is \\(\\sum f(x_i)\\Delta x=\\sum(\\tfrac{i}{n})^2\\tfrac1n\\), and the integral is its limit as \\(n\\to\\infty\\). Omitting \\(\\tfrac1n\\) drops the rectangle widths; using \\(\\tfrac{i}{n}\\) unsquared changes the integrand; a fixed \\(n=100\\) is an approximation, not the integral." },
      { type: "numeric",
        q: "Evaluate \\(\\displaystyle\\int_0^3(x^2-2x+1)\\,dx\\).",
        answer: 3, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "Note \\(x^2-2x+1=(x-1)^2\\), with antiderivative \\(\\tfrac{(x-1)^3}{3}\\). Evaluate: at \\(x=3\\), \\(\\tfrac{2^3}{3}=\\tfrac83\\); at \\(x=0\\), \\(\\tfrac{(-1)^3}{3}=-\\tfrac13\\). Difference: \\(\\tfrac83-(-\\tfrac13)=\\tfrac93=3\\). Term-by-term integration gives the same: \\(9-9+3=3\\)." },
      { type: "mc",
        q: "Compute \\(\\dfrac{d}{dx}\\displaystyle\\int_x^2 e^{-t^2}\\,dt\\).",
        choices: ["\\(-e^{-x^2}\\)", "\\(e^{-x^2}\\)", "\\(e^{-4}-e^{-x^2}\\)", "\\(-2x\\,e^{-x^2}\\)"],
        answer: 0,
        patterns: [null, "sign-error", "deriv-integral-confusion", "deriv-integral-confusion"],
        explain: "Flip the limits first: \\(\\int_x^2 e^{-t^2}dt=-\\int_2^x e^{-t^2}dt\\). By FTC part 1, \\(\\tfrac{d}{dx}\\int_2^x e^{-t^2}dt=e^{-x^2}\\), so the derivative is \\(-e^{-x^2}\\). Choice \\(-2xe^{-x^2}\\) differentiates the integrand rather than applying the FTC; the variable is a limit here, so no chain factor beyond \\(1\\) appears." },
      { type: "numeric",
        q: "Evaluate \\(\\displaystyle\\int_0^1(2x+3)^4\\,dx\\).",
        answer: 288.2, tolerance: 0.1,
        pattern: "missing-chain-factor",
        explain: "Substitute \\(u=2x+3\\), \\(du=2\\,dx\\), so \\(dx=\\tfrac12 du\\); limits \\(x=0\\Rightarrow u=3\\), \\(x=1\\Rightarrow u=5\\). Integral \\(=\\tfrac12\\int_3^5 u^4 du=\\tfrac{1}{10}\\left[u^5\\right]_3^5=\\tfrac{3125-243}{10}=\\tfrac{2882}{10}=288.2\\). Forgetting the \\(\\tfrac12\\) gives 576.4." },
      { type: "mc",
        q: "Find \\(\\displaystyle\\int \\ln x\\,dx\\).",
        choices: ["\\(x\\ln x - x + C\\)", "\\(x\\ln x + x + C\\)", "\\(\\tfrac{1}{x}+C\\)", "\\(\\tfrac{(\\ln x)^2}{2}+C\\)"],
        answer: 0,
        patterns: [null, "sign-error", "deriv-integral-confusion", "missing-chain-factor"],
        explain: "Parts with \\(u=\\ln x\\), \\(dv=dx\\): \\(du=\\tfrac1x dx\\), \\(v=x\\), so \\(\\int\\ln x\\,dx=x\\ln x-\\int x\\cdot\\tfrac1x dx=x\\ln x-x+C\\). Check: \\(\\tfrac{d}{dx}(x\\ln x-x)=\\ln x+1-1=\\ln x\\). Choice \\(\\tfrac1x\\) is the derivative of \\(\\ln x\\); \\(\\tfrac{(\\ln x)^2}{2}\\) is the antiderivative of \\(\\tfrac{\\ln x}{x}\\)." },
      { type: "numeric",
        q: "Evaluate \\(\\displaystyle\\int_0^{\\pi/2} x\\cos x\\,dx\\) (4 decimal places).",
        answer: 0.5708, tolerance: 0.001,
        pattern: "sign-error",
        explain: "Parts with \\(u=x\\), \\(dv=\\cos x\\,dx\\): \\(du=dx\\), \\(v=\\sin x\\). So the antiderivative is \\(x\\sin x-\\int\\sin x\\,dx=x\\sin x+\\cos x\\). Evaluate: at \\(\\tfrac{\\pi}{2}\\): \\(\\tfrac{\\pi}{2}\\cdot1+0=\\tfrac{\\pi}{2}\\); at \\(0\\): \\(0+1=1\\). Value \\(=\\tfrac{\\pi}{2}-1\\approx0.5708\\)." },
      { type: "mc",
        q: "Which is the correct partial-fraction form for \\(\\dfrac{3x+1}{x^2(x-2)}\\)?",
        choices: [
          "\\(\\tfrac{A}{x}+\\tfrac{B}{x^2}+\\tfrac{C}{x-2}\\)",
          "\\(\\tfrac{A}{x^2}+\\tfrac{B}{x-2}\\)",
          "\\(\\tfrac{A}{x}+\\tfrac{B}{x-2}\\)",
          "\\(\\tfrac{A}{x}+\\tfrac{B}{x^2}+\\tfrac{C}{(x-2)^2}\\)"
        ],
        answer: 0,
        patterns: [null, "conditions-ignored", "conditions-ignored", "notation-misread"],
        explain: "The repeated linear factor \\(x^2\\) contributes one term for each power up to 2 — both \\(\\tfrac{A}{x}\\) and \\(\\tfrac{B}{x^2}\\) — and the distinct factor \\(x-2\\) contributes \\(\\tfrac{C}{x-2}\\). Dropping either power loses a degree of freedom and the identity cannot hold for all \\(x\\); squaring \\(x-2\\) invents a factor the denominator does not have." },
      { type: "numeric",
        q: "Evaluate \\(\\displaystyle\\int_0^{\\infty} x e^{-2x}\\,dx\\).",
        answer: 0.25, tolerance: 0.005,
        pattern: "algebra-slip",
        explain: "Parts with \\(u=x\\), \\(dv=e^{-2x}dx\\): \\(v=-\\tfrac12 e^{-2x}\\). Antiderivative: \\(-\\tfrac{x}{2}e^{-2x}+\\tfrac12\\int e^{-2x}dx=-\\tfrac{x}{2}e^{-2x}-\\tfrac14 e^{-2x}\\). As \\(R\\to\\infty\\) both terms vanish (exponential decay beats linear growth); at \\(0\\) the value is \\(-\\tfrac14\\). So the integral is \\(0-(-\\tfrac14)=\\tfrac14=0.25\\)." },
      { type: "numeric",
        q: "Waiting times have density \\(f(x)=0.5\\,e^{-0.5x}\\) for \\(x\\geq0\\). Find the median waiting time (4 decimal places).",
        answer: 1.3863, tolerance: 0.001,
        pattern: "probability-misinterpretation",
        explain: "The median \\(m\\) solves \\(P(X\\leq m)=\\tfrac12\\). Compute the CDF: \\(\\int_0^{m}0.5e^{-0.5x}dx=\\left[-e^{-0.5x}\\right]_0^{m}=1-e^{-0.5m}\\). Set \\(1-e^{-0.5m}=\\tfrac12\\), so \\(e^{-0.5m}=\\tfrac12\\), giving \\(-0.5m=\\ln\\tfrac12=-\\ln2\\) and \\(m=2\\ln2\\approx1.3863\\). Note the median is below the mean \\(1/0.5=2\\): the right tail drags the mean up." },
      { type: "mc",
        q: "A Monte Carlo run uses \\(n=400\\) draws; the simulated values have sample standard deviation \\(0.5\\). The standard error of the estimate is:",
        choices: ["0.025", "0.00125", "0.000625", "0.5"],
        answer: 0,
        patterns: [null, "units-scaling", "probability-misinterpretation", "probability-misinterpretation"],
        explain: "Standard error \\(=s/\\sqrt{n}=0.5/\\sqrt{400}=0.5/20=0.025\\). Dividing by \\(n\\) instead of \\(\\sqrt{n}\\) gives 0.00125; \\(s^2/n=0.000625\\) is the variance of the estimator, not its standard error; 0.5 ignores the averaging entirely." }
    ]
  }
});
