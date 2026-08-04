/* module-y3-investment-and-portfolio-management.js — lesson registry, flashcards
   and question bank for the "Investment and Portfolio Management" module
   overview page (alpha vs beta, yield curves, honest return prediction).
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y3-investment-and-portfolio-management"] = {
  lessons: [
    { id: "y3-investment-and-portfolio-management-overview",
      title: "Investment and Portfolio Management — module overview & core lessons",
      url: "content/year-3/investment-and-portfolio-management.html",
      type: "application", estMinutes: 60, difficulty: "advanced",
      required: [
        { topic: "probability", level: 3 },
        { topic: "linear-algebra", level: 3 },
        { topic: "statistics", level: 3 }
      ],
      recommended: [],
      appliesTopics: ["quant-finance-applications"],
      domains: ["finance", "statistics", "data-science"],
      stretch: true,
      summary: "Overview and core mini-lessons for Investment and Portfolio Management: alpha versus beta through factor regressions, yield-curve bootstrapping with duration and immunisation, and machine learning for return prediction under honest walk-forward evaluation, all with verified worked examples." }
  ],
  flashcards: [
    { front: "Alpha (relative to a factor model)",
      back: "The average return of a strategy unexplained by its exposures to a stated set of investable factors: the intercept in \\(R_{it} - r_{ft} = \\alpha_i + \\sum_k \\beta_{ik} F_{kt} + \\varepsilon_{it}\\). Always model-relative: an omitted factor masquerades as alpha (the joint hypothesis problem).",
      type: "definition", subject: "finance" },
    { front: "Expected excess return from factor exposures — formula",
      back: "\\(\\mathbb{E}[R^e] = \\sum_k \\beta_k \\lambda_k\\), the sum of factor betas times factor premia. Alpha = realised average excess return minus this — the only component worth active fees, since betas are replicable at index-fund cost.",
      type: "formula", subject: "finance" },
    { front: "Forward rate from the zero curve — formula",
      back: "\\((1+z_2)^2 = (1+z_1)(1+f_{1,2})\\), so \\(f_{1,2} = \\dfrac{(1+z_2)^2}{1+z_1} - 1\\): investing two years directly must equal rolling one year into the locked forward, or arbitrage follows.",
      type: "formula", subject: "finance" },
    { front: "Duration approximation — formula",
      back: "\\(\\dfrac{\\Delta P}{P} \\approx -D^{*}\\,\\Delta y\\) with modified duration \\(D^{*} = D/(1+y)\\). First-order only: convexity \\(+\\tfrac{1}{2}C(\\Delta y)^2\\) corrects the linear estimate, which overstates losses and understates gains.",
      type: "formula", subject: "finance" },
    { front: "Immunisation condition",
      back: "Choose asset value weights so portfolio duration matches liability duration: \\(\\sum_i w_i D_i = D_L\\). Hedges first-order parallel-shift risk only; must be rebalanced as time passes and yields move, and never covers curve twists.",
      type: "definition", subject: "finance" },
    { front: "Out-of-sample \\(R^2\\) — formula",
      back: "\\(R^2_{\\text{oos}} = 1 - \\dfrac{\\sum_t (r_t - \\hat r_t)^2}{\\sum_t (r_t - \\bar r_t)^2}\\), with every forecast computed from data available at the time and a humble benchmark (zero or historical mean). Monthly values below 1% are considered strong for aggregate equity returns.",
      type: "formula", subject: "data-science" },
    { front: "Data leakage (in return prediction)",
      back: "Any route by which test-period information reaches the training process: whole-sample standardisation, shuffled cross-validation on time series, full-sample feature selection, survivorship-biased universes. Every fitted transformation is part of the model and must live inside the training window.",
      type: "definition", subject: "data-science" },
    { front: "Value vs momentum",
      back: "Value: buy cheap relative to fundamentals, contrarian, long horizon. Momentum: buy recent (2–12 month) winners, trend-following, medium horizon. Empirically both carry premia and are negatively correlated — the combination has historically had a higher Sharpe ratio than either alone.",
      type: "definition", subject: "finance" },
    { front: "Limits to arbitrage",
      back: "Funding, liquidity and agency frictions that let mispricings persist: correcting them needs capital that can be withdrawn exactly when the trade is at its worst. Explains why documented anomalies (and immunisation-style hedges) fail precisely in crises.",
      type: "definition", subject: "finance" }
  ],
  questions: [
    { q: "A fund's average excess return is 10% per year, with betas 1.0 on the market and 0.5 on SMB; sample premia are 6% and 2%. Its alpha is:",
      choices: ["4.0%", "3.0%", "2.0%", "10.0%"],
      answer: 1,
      explain: "Expected excess return from exposures: \\(1.0\\times6 + 0.5\\times2 = 7.0\\%\\). Alpha \\(= 10.0 - 7.0 = 3.0\\%\\). Answering 10% treats the whole excess return as skill; 4% forgets the SMB term.",
      subject: "finance" },
    { q: "One-year and two-year zero rates are 2% and 3%. The implied forward rate for year two is approximately:",
      choices: ["2.50%", "3.01%", "4.01%", "5.06%"],
      answer: 2,
      explain: "\\((1.03)^2 = 1.02(1+f)\\), so \\(1+f = 1.0609/1.02 = 1.040098\\) and \\(f = 4.01\\%\\). The forward sits above both zeros because the curve slopes upward; the linear guess \\(2\\times3 - 2 = 4\\%\\) is close only because rates are small.",
      subject: "finance" },
    { q: "A bond portfolio has modified duration 5. If yields rise by 0.4 percentage points, the duration approximation gives a price change of:",
      choices: ["\\(-2.0\\%\\)", "\\(+2.0\\%\\)", "\\(-0.5\\%\\)", "\\(-8.0\\%\\)"],
      answer: 0,
      explain: "\\(\\Delta P/P \\approx -D^{*}\\Delta y = -5 \\times 0.4\\% = -2.0\\%\\). Yields up, prices down — the sign is the economics. The true loss is slightly smaller than 2.0% because of convexity, the second-order correction.",
      subject: "finance" },
    { q: "A liability has duration 5; you hold portfolios with durations 3 and 8. The value weight on the duration-3 portfolio that immunises the liability is:",
      choices: ["0.375", "0.400", "0.600", "0.625"],
      answer: 2,
      explain: "Solve \\(w\\times3 + (1-w)\\times8 = 5\\): \\(8 - 5w = 5\\), so \\(w = 3/5 = 0.600\\). Check: \\(0.6\\times3 + 0.4\\times8 = 1.8 + 3.2 = 5\\). ✓ The weights are inversely related to each asset's distance from the target duration.",
      subject: "finance" },
    { q: "Which procedure makes an out-of-sample evaluation of a return-prediction model invalid?",
      choices: ["Using an expanding training window that refits each month",
                "Standardising features with means and standard deviations computed on the full sample before splitting",
                "Comparing the model against the historical-mean forecast",
                "Reporting a negative out-of-sample \\(R^2\\)"],
      answer: 1,
      explain: "Full-sample moments contain test-period information, so the training data has seen the future through the scaling — data leakage. Expanding windows, humble benchmarks and honestly negative \\(R^2_{\\text{oos}}\\) values are all features of a CORRECT evaluation, not defects.",
      subject: "data-science" }
  ]
};
