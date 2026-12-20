/* module-y1-probability-and-statistics.js — module overview lesson, flashcards and
   question bank for the Year 1 "Probability and Statistics" module page.
   Concatenated into data/generated.js by tools/build.py.
   December 2026 ground-truth-alignment batch: the five multiple-choice items
   were converted to the answer-generation schema (numeric/short), keeping the
   stems and folding the distractor teaching into the explanations; the
   overview summary gained the assessed-format sentence; the Student's-t
   flashcard gained the course's optional-status note. Pending independent
   verification. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y1-probability-and-statistics"] = {
  lessons: [
    { id: "y1-probability-and-statistics-overview",
      title: "Probability and Statistics — module overview & core lessons",
      url: "content/year-1/probability-and-statistics.html",
      type: "reinforcement", estMinutes: 60, difficulty: "introductory",
      required: [{ topic: "algebra", level: 3 }, { topic: "definite-integration", level: 2 }],
      recommended: [],
      appliesTopics: ["probability", "statistics"],
      domains: ["statistics", "mathematics"],
      stretch: false,
      summary: "Three worked mini-lessons — sampling distributions and the Central Limit Theorem, confidence intervals and hypothesis tests, and maximum likelihood estimation — capped by a binomial backtest of a 99% Value-at-Risk model in the style of the Kupiec test. The real module is assessed by a 30% probability-only midterm in early November (one A4 double-sided notes page, calculator, symbolic counting answers) and a 70% two-hour January final across the whole module (two notes pages, calculator, standard normal table provided, strict show-your-work rubric)." }
  ],
  flashcards: [
    { front: "Sampling distribution",
      back: "The distribution of a statistic (such as \\(\\bar{X}\\)) across repeated samples from the same population. It is the object that confidence intervals and hypothesis tests are really statements about.",
      type: "definition", subject: "statistics" },
    { front: "Standard error of the sample mean — formula",
      back: "\\(\\operatorname{SE}(\\bar{X}) = \\dfrac{\\sigma}{\\sqrt{n}}\\), with \\(E[\\bar{X}]=\\mu\\) and \\(\\operatorname{Var}(\\bar{X})=\\sigma^2/n\\) for independent draws. The population spread stays \\(\\sigma\\); it is the MEAN whose spread shrinks with \\(\\sqrt{n}\\).",
      type: "formula", subject: "statistics" },
    { front: "Central Limit Theorem — formula",
      back: "For independent draws with finite variance, \\(\\dfrac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} N(0,1)\\) as \\(n\\to\\infty\\) — whatever the shape of the population. It is why the normal distribution dominates applied statistics.",
      type: "formula", subject: "statistics" },
    { front: "Confidence interval for \\(\\mu\\) (known \\(\\sigma\\)) — formula",
      back: "\\(\\bar{x} \\pm z_{1-\\alpha/2}\\,\\dfrac{\\sigma}{\\sqrt{n}}\\), with \\(z_{0.975}\\approx 1.96\\) for 95%. Coverage belongs to the PROCEDURE: 95% of intervals built this way capture \\(\\mu\\); any one computed interval either covers or it does not.",
      type: "formula", subject: "statistics" },
    { front: "p-value",
      back: "The probability, computed assuming the null hypothesis is true, of data at least as extreme as the data observed. It is NOT the probability that the null hypothesis is true, and not the probability the result arose \"by chance\".",
      type: "definition", subject: "statistics" },
    { front: "Student's t versus the normal",
      back: "Replacing the known \\(\\sigma\\) by the estimate \\(s\\) adds estimation noise, so the test statistic follows Student's \\(t\\) with \\(n-1\\) degrees of freedom. Its critical values exceed the normal's (e.g. \\(t_{0.975,35}\\approx 2.030 > 1.96\\)) and approach them as \\(n\\) grows. Course-dialect note: BUSI40002 marks the small-sample Student-t treatment OPTIONAL and provides only a normal table at its exams — on course papers, use the normal critical values at large \\(n\\).",
      type: "definition", subject: "statistics" },
    { front: "Likelihood and the maximum likelihood estimator",
      back: "For independent observations, \\(L(\\theta)=\\prod_{i=1}^{n} f(x_i;\\theta)\\), viewed as a function of \\(\\theta\\) with the data fixed. The MLE is \\(\\hat{\\theta}=\\arg\\max_\\theta L(\\theta)\\); maximising the log-likelihood \\(\\ell(\\theta)=\\ln L(\\theta)\\) gives the same answer and turns products into sums.",
      type: "definition", subject: "statistics" },
    { front: "Bernoulli/binomial MLE — formula",
      back: "For \\(k\\) successes in \\(n\\) trials, maximising \\(k\\ln p+(n-k)\\ln(1-p)\\) gives \\(\\hat{p}=k/n\\) — the sample proportion — with \\(\\operatorname{SE}(\\hat{p})=\\sqrt{\\hat{p}(1-\\hat{p})/n}\\).",
      type: "formula", subject: "statistics" },
    { front: "MLE of a normal variance versus the unbiased estimator",
      back: "The MLE divides by \\(n\\): \\(\\hat{\\sigma}^2 = \\frac1n\\sum(x_i-\\bar{x})^2\\), and is biased downwards; the unbiased sample variance divides by \\(n-1\\). Both are legitimate — you must know which one you are using, or every downstream test statistic silently shifts.",
      type: "definition", subject: "statistics" }
  ],
  questions: [
    { type: "numeric",
      q: "A population has known standard deviation \\(\\sigma=15\\). For a sample of \\(n=36\\) with \\(\\bar{x}=105\\), compute the z statistic for testing \\(H_0:\\mu=100\\).",
      answer: 2,
      explain: "Standard error first: \\(\\operatorname{SE}=15/\\sqrt{36}=15/6=2.5\\). Then \\(z=(105-100)/2.5=5/2.5=2.0\\). Since \\(|2.0|>1.96\\), reject at the 5% level; the two-sided p-value is \\(2(1-\\Phi(2))\\approx 0.0455\\). Classic wrong answers: 0.33 divides by \\(\\sigma=15\\) instead of the standard error (the missing-\\(\\sqrt{n}\\) error); 12.0 divides by \\(\\sigma/n=15/36\\); 5.0 is the raw difference, divided by nothing.",
      subject: "statistics" },
    { type: "short",
      q: "With \\(n=100\\), \\(\\bar{x}=20\\) and known \\(\\sigma=5\\), state the 95% confidence interval for \\(\\mu\\) (both limits).",
      answer: "(19.02, 20.98)",
      explain: "\\(\\operatorname{SE}=5/\\sqrt{100}=5/10=0.5\\), so the interval is \\(20\\pm 1.96\\times 0.5 = 20\\pm 0.98 = (19.02,\\;20.98)\\). Classic wrong answers: (10.2, 29.8) uses \\(\\sigma=5\\) in place of the standard error, making the interval \\(\\sqrt{n}=10\\) times too wide; (19.18, 20.82) uses the one-sided critical value 1.645; (15, 25) is \\(\\bar{x}\\pm\\sigma\\), which describes individual observations, not the mean.",
      subject: "statistics" },
    { type: "numeric",
      q: "A trading signal is profitable on 30 of the 120 independent days it fires. Compute the maximum likelihood estimate of its success probability.",
      answer: 0.25,
      explain: "For \\(k\\) successes in \\(n\\) Bernoulli trials the MLE is the sample proportion: \\(\\ell'(p)=k/p-(n-k)/(1-p)=0\\) gives \\(k(1-p)=(n-k)p\\), i.e. \\(k=np\\), so \\(\\hat{p}=k/n=30/120=0.25\\). (Its standard error is \\(\\sqrt{0.25\\times 0.75/120}\\approx 0.0395\\).) Classic wrong answers: 0.20 divides by 150; 0.75 is \\(1-\\hat{p}\\), the failure rate; 4.0 inverts the ratio. Enrichment note: MLE is \"if time allows\" material in BUSI40002, not examined in the 2024-25 evidence.",
      subject: "statistics" },
    { type: "numeric",
      q: "A one-day 99% Value-at-Risk model is backtested over 500 trading days. If the model is correct, compute the expected number of days on which losses breach the VaR threshold.",
      answer: 5,
      explain: "A 99% VaR should be breached on 1% of days, so the expected count is \\(n p = 500\\times 0.01 = 5\\). Under the null the breach count is binomial with \\(n=500\\), \\(p=0.01\\) — the module's case study runs exactly this logic (the intuition behind the Kupiec test) to judge whether an observed excess of breaches is bad luck or a bad model. Classic wrong answers: 1 misreads 99% as \"one breach\"; 50 uses 10%; 0.5 uses 0.1%.",
      subject: "statistics" },
    { type: "numeric",
      q: "For the data 2, 4, 6, 8 drawn from \\(N(\\mu,\\sigma^2)\\), compute the maximum likelihood estimate of \\(\\sigma^2\\).",
      answer: 5,
      explain: "First \\(\\hat{\\mu}=(2+4+6+8)/4=20/4=5\\). Deviations: \\(-3,-1,1,3\\); squares: \\(9,1,1,9\\); sum \\(=20\\). The MLE divides by \\(n=4\\): \\(\\hat{\\sigma}^2_{\\text{MLE}}=20/4=5\\). Classic wrong answers: 6.67 is the UNBIASED sample variance \\(20/3\\) (divides by \\(n-1\\)); 20 is the raw sum of squares; 2.24 is \\(\\sqrt{5}\\), the estimated standard deviation rather than the variance. Enrichment note: MLE is \"if time allows\" material in BUSI40002 — but the \\(n\\) versus \\(n-1\\) divisor distinction itself IS course-core (session 8).",
      subject: "statistics" }
  ]
};
