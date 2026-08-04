/* module-y3-financial-engineering-and-stochastic-calculus.js — lesson registry,
   flashcards and question bank for the "Financial Engineering and Stochastic
   Calculus" module overview page (SDF pricing, Ito calculus, risk-neutral
   measures). Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y3-financial-engineering-and-stochastic-calculus"] = {
  lessons: [
    { id: "y3-financial-engineering-and-stochastic-calculus-overview",
      title: "Financial Engineering and Stochastic Calculus — module overview & core lessons",
      url: "content/year-3/financial-engineering-and-stochastic-calculus.html",
      type: "application", estMinutes: 60, difficulty: "advanced",
      required: [
        { topic: "probability", level: 4 },
        { topic: "improper-integrals", level: 3 },
        { topic: "quant-finance-applications", level: 3 }
      ],
      recommended: [],
      appliesTopics: ["quant-finance-applications"],
      domains: ["finance", "mathematics", "statistics"],
      stretch: true,
      summary: "Overview and core mini-lessons for Financial Engineering and Stochastic Calculus: the stochastic discount factor and the Hansen–Jagannathan bound, Brownian motion and Ito's lemma applied to geometric Brownian motion, and Girsanov with risk-neutral pricing on a binomial tree, all with verified worked examples." }
  ],
  flashcards: [
    { front: "Central pricing equation (SDF) — formula",
      back: "\\(p = \\mathbb{E}[mx]\\): the price of any payoff \\(x\\) is its expectation weighted by the stochastic discount factor \\(m > 0\\) — heavy in states where money is precious, light where it is plentiful. Every pricing model (CAPM, APT, risk-neutral valuation) is a choice of \\(m\\).",
      type: "formula", subject: "finance" },
    { front: "Risk-free rate from the SDF — formula",
      back: "\\(R_f = 1/\\mathbb{E}[m]\\), from pricing the payoff 1: \\(p = \\mathbb{E}[m\\cdot 1] = \\mathbb{E}[m]\\), and gross return is payoff over price.",
      type: "formula", subject: "finance" },
    { front: "Expected-return identity (SDF) — formula",
      back: "\\(\\mathbb{E}[R] - R_f = -R_f\\,\\mathrm{Cov}(m, R)\\). Negative covariance with \\(m\\) (pays well in good times) means a positive premium; positive covariance means an insurance asset earning below \\(R_f\\).",
      type: "formula", subject: "finance" },
    { front: "Hansen–Jagannathan bound",
      back: "\\(\\dfrac{|\\mathbb{E}[R^e]|}{\\sigma(R^e)} \\le \\dfrac{\\sigma(m)}{\\mathbb{E}[m]}\\): the highest Sharpe ratio in the market is a lower bound on the volatility of any valid SDF, with equality iff \\(|\\rho(m,R^e)| = 1\\). A market Sharpe ratio near 0.375 forces \\(\\sigma(m) \\gtrsim 0.37\\) — the equity premium puzzle.",
      type: "definition", subject: "finance" },
    { front: "Ito's lemma — formula",
      back: "For \\(dX = a\\,dt + b\\,dW\\): \\(df = (f_t + a f_x + \\tfrac{1}{2} b^2 f_{xx})\\,dt + b f_x\\,dW\\). The extra term \\(\\tfrac{1}{2} b^2 f_{xx}\\,dt\\) exists because \\((dW)^2 = dt\\) — Brownian increments square to first order.",
      type: "formula", subject: "mathematics" },
    { front: "Geometric Brownian motion — solution",
      back: "\\(dS = \\mu S\\,dt + \\sigma S\\,dW\\) solves to \\(S_T = S_0 e^{(\\mu - \\sigma^2/2)T + \\sigma W_T}\\); \\(\\ln(S_T/S_0) \\sim N((\\mu - \\tfrac{1}{2}\\sigma^2)T, \\sigma^2 T)\\), \\(\\mathbb{E}[S_T] = S_0 e^{\\mu T}\\). The median grows at \\(\\mu - \\tfrac{1}{2}\\sigma^2\\) — volatility drag.",
      type: "formula", subject: "finance" },
    { front: "Martingale",
      back: "A process with \\(\\mathbb{E}[M_t \\mid \\mathcal{F}_s] = M_s\\) for all \\(s \\le t\\): a fair game whose expected future value equals its current value. Discounted asset prices are martingales under the risk-neutral measure, not under the physical one — the drift gap is the risk premium.",
      type: "definition", subject: "finance" },
    { front: "Girsanov's theorem (working form)",
      back: "Tilting probabilities by the market price of risk \\(\\lambda = (\\mu - r)/\\sigma\\) makes \\(W_t + \\lambda t\\) a Brownian motion under \\(\\mathbb{Q}\\); GBM drift changes from \\(\\mu\\) to \\(r\\), volatility is untouched. Drifts move under measure change; quadratic variation cannot.",
      type: "definition", subject: "finance" },
    { front: "Binomial risk-neutral probability — formula",
      back: "\\(q = \\dfrac{R - d}{u - d}\\), valid when \\(d < R < u\\) (else arbitrage). Prices are \\(\\mathbb{Q}\\)-expectations discounted at \\(R\\); the real-world probability never appears, because replication fixes the price without it.",
      type: "formula", subject: "finance" }
  ],
  questions: [
    { q: "The stochastic discount factor has \\(\\mathbb{E}[m] = 0.96\\). The net risk-free rate is:",
      choices: ["4.00%", "4.17%", "3.85%", "5.00%"],
      answer: 1,
      explain: "\\(R_f = 1/\\mathbb{E}[m] = 1/0.96 = 1.04167\\), so the net rate is \\(4.17\\%\\). Answering \\(4.00\\%\\) computes \\(1 - \\mathbb{E}[m]\\) instead of the reciprocal — close only because rates are small.",
      subject: "finance" },
    { q: "A stock follows GBM with \\(\\mu = 0.12\\) and \\(\\sigma = 0.40\\). By Ito's lemma, the drift of \\(\\ln S_t\\) is:",
      choices: ["0.12", "0.08", "0.04", "-0.04"],
      answer: 2,
      explain: "Drift of \\(\\ln S\\) is \\(\\mu - \\tfrac{1}{2}\\sigma^2 = 0.12 - \\tfrac{1}{2}(0.16) = 0.12 - 0.08 = 0.04\\). Choosing 0.12 drops the Ito correction; 0.08 is the correction itself, not the drift.",
      subject: "finance" },
    { q: "One-period binomial tree with \\(u = 1.3\\), \\(d = 0.95\\) and gross risk-free rate \\(R = 1.02\\). The risk-neutral up probability is:",
      choices: ["0.50", "0.35", "0.20", "0.70"],
      answer: 2,
      explain: "\\(q = (R - d)/(u - d) = (1.02 - 0.95)/(1.30 - 0.95) = 0.07/0.35 = 0.20\\). No-arbitrage check: \\(0.95 < 1.02 < 1.30\\) holds, so \\(q \\in (0,1)\\). The real-world up probability is irrelevant to the price.",
      subject: "finance" },
    { q: "The highest Sharpe ratio available in a market is 0.40, and \\(\\mathbb{E}[m] \\approx 1\\). The Hansen–Jagannathan bound implies:",
      choices: ["\\(\\sigma(m) \\le 0.40\\)", "\\(\\sigma(m) \\ge 0.40\\)", "\\(\\mathbb{E}[m] \\ge 0.40\\)", "Nothing — the bound constrains returns, not \\(m\\)"],
      answer: 1,
      explain: "The bound reads \\(\\sigma(m)/\\mathbb{E}[m] \\ge |\\mathbb{E}[R^e]|/\\sigma(R^e)\\) for every excess return, so the best Sharpe ratio bounds \\(\\sigma(m)\\) from BELOW: \\(\\sigma(m) \\ge 0.40 \\times 1 = 0.40\\). High observed Sharpe ratios demand volatile marginal utility — the engine of the equity premium puzzle.",
      subject: "finance" },
    { q: "Moving from the physical to the risk-neutral measure via Girsanov's theorem, a GBM's volatility:",
      choices: ["Falls to zero, since risk is neutralised", "Rises by the market price of risk", "Is unchanged — only the drift moves, from \\(\\mu\\) to \\(r\\)", "Becomes the implied volatility"],
      answer: 2,
      explain: "Changing measure re-weights the probabilities of paths; it cannot change a pathwise property like quadratic variation, which is what volatility measures. The drift absorbs the whole adjustment, moving from \\(\\mu\\) to \\(r\\) — which is why option prices depend on \\(\\sigma\\) but not \\(\\mu\\).",
      subject: "finance" }
  ]
};
