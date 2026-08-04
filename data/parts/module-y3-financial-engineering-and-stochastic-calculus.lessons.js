/* module-y3-financial-engineering-and-stochastic-calculus.lessons.js — Stage A
   (batch A5) lesson registry additions for the "Financial Engineering and
   Stochastic Calculus" module. Appends the five new lesson pages to the lessons
   array initialised by module-y3-financial-engineering-and-stochastic-calculus.js;
   the existing "y3-financial-engineering-and-stochastic-calculus-overview" entry
   is untouched and its id, url and gates are unchanged.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y3-financial-engineering-and-stochastic-calculus"].lessons.push({
  id: "y3-financial-engineering-and-stochastic-calculus-l01",
  title: "No-arbitrage, replication and the one-period binomial model",
  url: "content/year-3/financial-engineering-and-stochastic-calculus/lesson-01-no-arbitrage-replication-binomial.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "probability", level: 3 },
    { topic: "quant-finance-applications", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["quant-finance-applications", "probability"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "The law of one price and the no-arbitrage condition stated precisely, a one-period claim replicated by shares and a loan, the replication cost rearranged into a discounted expectation under risk-neutral probabilities, and state prices read off the same tree."
});

EFDS.moduleData["y3-financial-engineering-and-stochastic-calculus"].lessons.push({
  id: "y3-financial-engineering-and-stochastic-calculus-l02",
  title: "Conditional expectation, martingales and the multi-period tree",
  url: "content/year-3/financial-engineering-and-stochastic-calculus/lesson-02-conditional-expectation-martingales.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "probability", level: 4 }
  ],
  recommended: [],
  appliesTopics: ["probability", "quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Filtrations as information sets, conditional expectation and the tower property, the martingale definition applied to discounted prices, and multi-period binomial valuation by backward induction with the self-financing replicating strategy tracked node by node."
});

EFDS.moduleData["y3-financial-engineering-and-stochastic-calculus"].lessons.push({
  id: "y3-financial-engineering-and-stochastic-calculus-l03",
  title: "From random walks to Brownian motion and quadratic variation",
  url: "content/year-3/financial-engineering-and-stochastic-calculus/lesson-03-brownian-motion-quadratic-variation.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "probability", level: 4 },
    { topic: "sequences-series", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["probability", "quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "The scaling limit of a symmetric random walk, the defining properties of Brownian motion, nowhere-differentiability and unbounded variation, and the proof that the sum of squared increments converges to the elapsed time — the result that makes (dW)^2 = dt an equation rather than an approximation."
});

EFDS.moduleData["y3-financial-engineering-and-stochastic-calculus"].lessons.push({
  id: "y3-financial-engineering-and-stochastic-calculus-l04",
  title: "Ito processes, Ito's lemma and the Black–Scholes PDE",
  url: "content/year-3/financial-engineering-and-stochastic-calculus/lesson-04-ito-lemma-black-scholes-pde.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "multivariable-calculus", level: 3 },
    { topic: "probability", level: 4 }
  ],
  recommended: [],
  appliesTopics: ["multivariable-calculus", "probability", "quant-finance-applications", "python"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Ito's lemma derived from a second-order Taylor expansion that keeps the (dW)^2 = dt term, applied to log S with the volatility-drag correction read through the mean–median gap, extended to S squared, 1/S and an Ornstein–Uhlenbeck process, and used to derive the Black–Scholes equation by delta hedging, with every assumption listed and the closed form verified against the equation by finite differences."
});

EFDS.moduleData["y3-financial-engineering-and-stochastic-calculus"].lessons.push({
  id: "y3-financial-engineering-and-stochastic-calculus-l05",
  title: "Risk-neutral valuation, change of measure and Monte Carlo",
  url: "content/year-3/financial-engineering-and-stochastic-calculus/lesson-05-risk-neutral-valuation-monte-carlo.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "probability", level: 4 },
    { topic: "python", level: 3 }
  ],
  recommended: [],
  appliesTopics: ["probability", "python", "quant-finance-applications", "statistics"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Pricing as a discounted expectation under an equivalent martingale measure, the Radon–Nikodym derivative built on a tree and verified four ways, Girsanov demonstrated by reweighting two million simulated physical paths, and Monte Carlo valuation with antithetic variates, a control variate, standard errors, discretisation bias measured against exact stepping, and a reasoned choice between simulation, a lattice and a grid."
});
