/* assessments-fc-integration-extra.js — cumulative module test for
   "Integration and its applications" (Stage A depth upgrade, batch A3).
   Distinct in every question from fc-integration-exam, fc-integration-ps1,
   ps-integration-1/2/3, ps-integration-techniques,
   ps-densities-expected-values and every lesson quiz: this test samples all
   TEN lessons in order, Riemann sums through to Type II improper integrals
   and failing expectations, which no existing assessment does.
   The exam renderer displays the quiz, so the per-question mark allocation
   is carried at the head of each explanation as well as in the markScheme
   field below — the two agree. All arithmetic verified with python3
   (sympy for the exact integrals). Concatenated into the assessments
   aggregate by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.exams.push({
  title: "Integration and its applications — cumulative module test",
  estMinutes: 90,
  moduleId: "fc-integration",
  subject: "mathematics",
  markScheme: "40 marks over 14 questions, 90 minutes, sat in one sitting under exam conditions. Allocation: Q1–Q9 and Q11–Q13 are 3 marks each (1 method mark for setting up the correct object — the sum, the substitution, the decomposition, the limit — 1 method mark for the antiderivative or the algebra, 1 accuracy mark for the value, including its sign and any stated decimal places); Q10 and Q14 are 2 marks each (1 for the correct verdict, 1 for the reason). Total 40. Work to 4 decimal places unless a question asks otherwise, and state a divergence verdict in words rather than writing an infinite value. The 70/60/50/40 practice bands apply as self-calibration only — they are this platform's conventions, not Imperial grade boundaries.",
  quiz: {
    id: "fc-integration-module-test",
    title: "Integration and its applications — cumulative module test",
    mode: "exam",
    timeLimitMin: 90,
    questions: [
      { type: "numeric",
        q: "LESSON 1. Compute the LEFT-endpoint Riemann sum for \\(f(x)=x^{2}\\) on \\([0,2]\\) with \\(n=4\\) equal subintervals.",
        answer: 1.75, tolerance: 0.005,
        pattern: "wrong-limits",
        explain: "[3 marks: 1 for \\(\\Delta x\\), 1 for the correct sample points, 1 for the value.] The width is \\(\\Delta x=(2-0)/4=0.5\\) and the LEFT endpoints are \\(0,\\ 0.5,\\ 1,\\ 1.5\\) — the last subinterval starts at 1.5 and the point \\(x=2\\) is never sampled. Heights: \\(0,\\ 0.25,\\ 1,\\ 2.25\\), summing to 3.5; multiplying by \\(\\Delta x\\) gives \\(3.5\\times0.5=1.75\\). The exact value is \\(\\int_0^2x^2dx=8/3=2.6667\\), so the left sum understates, as it must for an increasing function. The right sum uses \\(0.5,1,1.5,2\\) and gives 3.75, overstating by the same reasoning." },
      { type: "mc",
        q: "LESSON 2. Using the Fundamental Theorem with the chain rule, \\(\\dfrac{d}{dx}\\displaystyle\\int_1^{x^{2}}\\ln t\\,dt\\) equals:",
        choices: ["\\(2x\\ln(x^{2})=4x\\ln x\\)", "\\(\\ln(x^{2})\\)", "\\(\\dfrac{1}{x^{2}}\\)", "\\(x^{2}\\ln(x^{2})-x^{2}\\)"],
        answer: 0,
        patterns: [null, "missing-chain-factor", "deriv-integral-confusion", "notation-misread"],
        explain: "[3 marks: 1 for identifying the accumulation function, 1 for the chain factor, 1 for the simplification.] Write \\(A(u)=\\int_1^{u}\\ln t\\,dt\\), so \\(A'(u)=\\ln u\\) by part 1 of the theorem. The upper limit is \\(u=x^{2}\\), so the chain rule gives \\(\\frac{d}{dx}A(x^{2})=\\ln(x^{2})\\cdot 2x=4x\\ln x\\), using \\(\\ln(x^{2})=2\\ln x\\). Omitting the factor \\(2x\\) is the missing-chain-factor error; \\(1/x^{2}\\) differentiates the integrand instead of evaluating it; and the last option is the antiderivative of \\(\\ln\\) evaluated at \\(x^{2}\\), which is \\(A(x^{2})\\) itself, not its derivative." },
      { type: "numeric",
        q: "LESSON 3. Inverse demand is \\(p=60-2q\\) and the market clears at a price of £20. Compute the consumer surplus in pounds.",
        answer: 400, tolerance: 0.5,
        pattern: "wrong-limits",
        explain: "[3 marks: 1 for the quantity, 1 for the integral set-up, 1 for the value.] At \\(p=20\\), \\(20=60-2q\\) gives \\(q=20\\). Consumer surplus is the area between the demand curve and the price line up to the traded quantity: \\(\\int_0^{20}(60-2q)\\,dq-20\\times20=\\left[60q-q^{2}\\right]_0^{20}-400=(1200-400)-400=\\pounds400\\). The commonest error is integrating to the demand curve's intercept \\(q=30\\) rather than to the traded quantity, which counts units that were never bought. Geometric check: the surplus is a triangle of base 20 and height \\(60-20=40\\), area \\(\\tfrac12\\times20\\times40=400\\) ✓." },
      { type: "numeric",
        q: "LESSON 4. Evaluate \\(\\displaystyle\\int_0^{2} x e^{x^{2}}\\,dx\\) to 4 decimal places.",
        answer: 26.7991, tolerance: 0.01,
        pattern: "missing-chain-factor",
        explain: "[3 marks: 1 for the substitution, 1 for converting the limits, 1 for the value.] Put \\(u=x^{2}\\), so \\(du=2x\\,dx\\) and \\(x\\,dx=\\tfrac12du\\); the limits become \\(u=0\\) and \\(u=4\\). Then \\(\\int_0^{4}\\tfrac12e^{u}du=\\tfrac12\\left[e^{u}\\right]_0^{4}=\\tfrac12(e^{4}-1)=\\tfrac12(54.598150-1)=26.799075\\). Dropping the factor \\(\\tfrac12\\) doubles the answer to 53.5982, and failing to convert the limits — evaluating \\(\\tfrac12(e^{u})\\) between 0 and 2 — gives 3.1945, both classic substitution slips." },
      { type: "numeric",
        q: "LESSON 5. Evaluate \\(\\displaystyle\\int_0^{1} x e^{-x}\\,dx\\) to 4 decimal places.",
        answer: 0.2642, tolerance: 0.001,
        pattern: "sign-error",
        explain: "[3 marks: 1 for the parts assignment, 1 for the boundary term, 1 for the value.] Take \\(u=x\\) and \\(dv=e^{-x}dx\\), so \\(du=dx\\) and \\(v=-e^{-x}\\) (the minus sign is the chain factor). Then \\(\\int_0^1xe^{-x}dx=\\left[-xe^{-x}\\right]_0^1+\\int_0^1e^{-x}dx=-e^{-1}+\\left[-e^{-x}\\right]_0^1=-e^{-1}+(1-e^{-1})=1-2e^{-1}\\). Numerically \\(1-2(0.367879)=0.264241\\). Choosing \\(u=e^{-x}\\) instead makes the remaining integral harder rather than easier — the productive assignment sends the polynomial to \\(u\\), where differentiation kills it." },
      { type: "numeric",
        q: "LESSON 6. Evaluate \\(\\displaystyle\\int_3^{4}\\frac{dx}{(x-1)(x-2)}\\) to 4 decimal places.",
        answer: 0.2877, tolerance: 0.001,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for the decomposition, 1 for the antiderivative, 1 for the value.] Set \\(\\frac{1}{(x-1)(x-2)}=\\frac{A}{x-1}+\\frac{B}{x-2}\\), so \\(1=A(x-2)+B(x-1)\\). Substituting \\(x=2\\) gives \\(B=1\\); substituting \\(x=1\\) gives \\(A=-1\\). Hence the integral is \\(\\left[\\ln|x-2|-\\ln|x-1|\\right]_3^{4}=(\\ln2-\\ln3)-(\\ln1-\\ln2)=2\\ln2-\\ln3=1.386294-1.098612=0.287682\\). Note that the interval \\([3,4]\\) avoids both singularities, so this is an ordinary definite integral — over \\([1.5,3]\\) it would be improper and divergent." },
      { type: "numeric",
        q: "LESSON 7. Evaluate \\(\\displaystyle\\int_2^{\\infty} x^{-3/2}\\,dx\\) to 4 decimal places.",
        answer: 1.4142, tolerance: 0.001,
        pattern: "conditions-ignored",
        explain: "[3 marks: 1 for writing the limit definition, 1 for the antiderivative, 1 for the value.] This is Type I, so write \\(\\lim_{b\\to\\infty}\\int_2^{b}x^{-3/2}dx=\\lim_{b\\to\\infty}\\left[-2x^{-1/2}\\right]_2^{b}=\\lim_{b\\to\\infty}\\left(\\frac{2}{\\sqrt2}-\\frac{2}{\\sqrt b}\\right)=\\frac{2}{\\sqrt2}=\\sqrt2=1.414214\\). Convergence was guaranteed in advance by the tail \\(p\\)-test with \\(p=1.5>1\\); substituting \\(\\infty\\) into the antiderivative without the limit notation loses the method mark even when the number is right." },
      { type: "numeric",
        q: "LESSON 8. A density has the form \\(f(x)=kx\\) on \\([0,4]\\) and zero elsewhere. Compute \\(E[X]\\) to 4 decimal places.",
        answer: 2.6667, tolerance: 0.001,
        pattern: "probability-misinterpretation",
        explain: "[3 marks: 1 for normalising, 1 for the expectation integral, 1 for the value.] Normalisation first: \\(\\int_0^4 kx\\,dx=k\\left[\\tfrac{x^{2}}{2}\\right]_0^4=8k=1\\), so \\(k=\\tfrac18\\). Then \\(E[X]=\\int_0^4 x\\cdot\\tfrac{x}{8}dx=\\tfrac18\\left[\\tfrac{x^{3}}{3}\\right]_0^4=\\tfrac18\\cdot\\tfrac{64}{3}=\\tfrac83=2.666667\\). Reporting the midpoint 2 treats the density as uniform; because \\(f\\) rises with \\(x\\), mass is concentrated to the right and the mean must exceed 2, which is a useful check before any arithmetic." },
      { type: "numeric",
        q: "LESSON 9. A Monte Carlo run of \\(n=2500\\) draws has sample standard deviation 4.0. Compute the half-width of an approximate 95% confidence interval for the estimated mean, to 4 decimal places.",
        answer: 0.1568, tolerance: 0.001,
        pattern: "units-scaling",
        explain: "[3 marks: 1 for the standard error, 1 for the multiplier, 1 for the value.] The standard error is \\(s/\\sqrt n=4.0/\\sqrt{2500}=4.0/50=0.08\\), and the half-width is \\(1.96\\times0.08=0.1568\\). Reporting 0.08 gives the standard error rather than the interval; dividing by \\(n\\) rather than \\(\\sqrt n\\) gives 0.0016 and would claim fifty times more precision than the simulation supports. To halve this half-width, quadruple \\(n\\) to 10,000." },
      { type: "mc",
        q: "LESSON 10. What is the correct verdict on \\(\\displaystyle\\int_{-2}^{3}\\frac{dx}{x^{2}}\\)?",
        choices: ["Divergent — the integrand is unbounded at the interior point \\(x=0\\), and the piece \\(\\int_0^{3}x^{-2}dx\\) diverges by the endpoint \\(p\\)-test with \\(p=2\\)", "\\(-\\tfrac56\\), by the Fundamental Theorem with antiderivative \\(-1/x\\)", "\\(\\tfrac56\\), taking the absolute value since the integrand is positive", "Convergent, with value \\(\\tfrac16\\)"],
        answer: 0,
        patterns: [null, "conditions-ignored", "conditions-ignored", "conditions-ignored"],
        explain: "[2 marks: 1 for the verdict, 1 for identifying the interior singularity as the reason.] The Fundamental Theorem requires the integrand to be continuous on the closed interval, and \\(x^{-2}\\) is not defined at \\(x=0\\), which lies inside \\([-2,3]\\). The integral must be split at 0 and both one-sided limits taken; \\(\\int_{\\varepsilon}^{3}x^{-2}dx=\\tfrac{1}{\\varepsilon}-\\tfrac13\\to\\infty\\), so the whole diverges. Applying \\(\\left[-1/x\\right]_{-2}^{3}\\) regardless returns \\(-\\tfrac13-\\tfrac12=-\\tfrac56\\), a NEGATIVE number for a strictly positive integrand — the impossibility that flags the error every time." },
      { type: "numeric",
        q: "LESSON 10. Evaluate \\(\\displaystyle\\int_0^{1} x^{-2/3}\\,dx\\).",
        answer: 3, tolerance: 0.005,
        pattern: "conditions-ignored",
        explain: "[3 marks: 1 for recognising Type II and writing the one-sided limit, 1 for the antiderivative, 1 for the value.] The integrand is unbounded at 0, so \\(\\int_0^1x^{-2/3}dx=\\lim_{\\varepsilon\\to0^{+}}\\int_{\\varepsilon}^{1}x^{-2/3}dx=\\lim_{\\varepsilon\\to0^{+}}\\left[3x^{1/3}\\right]_{\\varepsilon}^{1}=3-3\\lim_{\\varepsilon\\to0^{+}}\\varepsilon^{1/3}=3\\). Convergence was known in advance from the endpoint \\(p\\)-test: \\(p=\\tfrac23<1\\), with value \\(1/(1-p)=1/\\tfrac13=3\\) ✓. A finite area under an infinitely tall curve is not a contradiction — the spike is thin faster than it is tall." },
      { type: "numeric",
        q: "LESSON 10. Losses follow the Pareto density \\(f(x)=1.5\\,x^{-2.5}\\) for \\(x\\geq1\\). Compute \\(E[X]\\).",
        answer: 3, tolerance: 0.005,
        pattern: "conditions-ignored",
        explain: "[3 marks: 1 for the integral set-up, 1 for applying the tail \\(p\\)-test, 1 for the value.] \\(E[X]=\\int_1^{\\infty}x\\cdot1.5x^{-2.5}dx=1.5\\int_1^{\\infty}x^{-1.5}dx\\), a tail \\(p\\)-integral with \\(p=1.5>1\\), so it converges to \\(1.5\\times\\frac{1}{1.5-1}=1.5\\times2=3\\). The general formula is \\(E[X]=\\alpha/(\\alpha-1)\\) at \\(\\alpha=1.5\\). The variance, by contrast, does NOT exist: \\(E[X^{2}]=1.5\\int_1^{\\infty}x^{-0.5}dx\\) has \\(p=0.5<1\\) and diverges, so any reported standard deviation for this loss model would be an artefact of the sample." },
      { type: "mc",
        q: "PROOF. Which single step establishes the endpoint \\(p\\)-test, that \\(\\int_0^1x^{-p}dx\\) converges exactly when \\(p<1\\)?",
        choices: ["Evaluating \\(\\left[\\frac{x^{1-p}}{1-p}\\right]_{\\varepsilon}^{1}=\\frac{1-\\varepsilon^{1-p}}{1-p}\\) and asking whether \\(\\varepsilon^{1-p}\\) tends to 0 or to infinity as \\(\\varepsilon\\to0^{+}\\), with \\(p=1\\) treated separately via \\(-\\ln\\varepsilon\\)", "Observing that \\(x^{-p}\\to\\infty\\) as \\(x\\to0^{+}\\)", "Comparing with \\(e^{-x}\\), whose integral converges", "Noting that the integrand is continuous on \\((0,1]\\)"],
        answer: 0,
        patterns: [null, "conditions-ignored", "notation-misread", "notation-misread"],
        explain: "[3 marks: 1 for the antiderivative, 1 for the limit argument, 1 for handling \\(p=1\\) separately.] For \\(p\\neq1\\) the truncated integral is \\(\\frac{1-\\varepsilon^{1-p}}{1-p}\\). When \\(p<1\\) the exponent \\(1-p\\) is positive, so \\(\\varepsilon^{1-p}\\to0\\) and the value is \\(\\frac{1}{1-p}\\); when \\(p>1\\) the exponent is negative, \\(\\varepsilon^{1-p}\\to\\infty\\) and the integral diverges. The case \\(p=1\\) needs the logarithm: \\(\\int_{\\varepsilon}^{1}x^{-1}dx=-\\ln\\varepsilon\\to\\infty\\). Unboundedness of the integrand proves nothing on its own — it holds for every \\(p>0\\), including all the convergent cases." },
      { type: "mc",
        q: "PRACTICE. A colleague runs scipy.integrate.quad on \\(\\int_0^1 x^{-1}dx\\) and reports the number it returns as the value of the integral. The correct assessment is:",
        choices: ["The integral diverges, so no value exists; quadrature samples finitely many points, never reaches the singularity, and therefore always returns a finite number — flagged only by a large estimated absolute error and a warning", "The reported number is correct to within the routine's tolerance", "The routine should have raised a ZeroDivisionError, so the installation is faulty", "The value is correct but should be doubled to account for the singularity"],
        answer: 0,
        patterns: [null, "conditions-ignored", "code-syntax", "algebra-slip"],
        explain: "[2 marks: 1 for the divergence verdict, 1 for the explanation of the numerical output.] By the endpoint \\(p\\)-test at \\(p=1\\) the integral diverges, so the analytic question must be settled first. Adaptive quadrature evaluates the integrand at a finite set of interior points and sums; nothing in that procedure can detect an infinite area, so it reports whatever the finite sum gives, alongside a second number — the estimated absolute error — which will be large relative to the value. The lesson is the module's standing discipline: use a numerical integrator to obtain a value, never to decide whether a value exists." }
    ]
  }
});
