/* module-y3-derivatives-and-structured-products.lessons.js — Stage A (batch A5)
   lesson registry additions for the "Derivatives and Structured Products"
   module. Appends the five new lesson pages to the lessons array initialised by
   module-y3-derivatives-and-structured-products.js; the existing
   "y3-derivatives-and-structured-products-overview" entry is untouched and its
   id, url and gates are unchanged.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y3-derivatives-and-structured-products"].lessons.push({
  id: "y3-derivatives-and-structured-products-l01",
  title: "Forwards, futures, payoffs and put-call parity",
  url: "content/year-3/derivatives-and-structured-products/lesson-01-forwards-futures-payoffs-parity.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "quant-finance-applications", level: 2 },
    { topic: "probability", level: 3 }
  ],
  recommended: [],
  appliesTopics: ["quant-finance-applications"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Cost-of-carry forward pricing with income and storage, payoff against profit diagrams, futures margining and marking to market, put-call parity derived and then used to harvest a computed arbitrage, and the early-exercise bounds for American options."
});

EFDS.moduleData["y3-derivatives-and-structured-products"].lessons.push({
  id: "y3-derivatives-and-structured-products-l02",
  title: "Binomial pricing: replication, risk-neutral valuation, American exercise and dividends",
  url: "content/year-3/derivatives-and-structured-products/lesson-02-binomial-pricing-american-dividends.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "probability", level: 3 },
    { topic: "quant-finance-applications", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["quant-finance-applications", "probability"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "A claim replicated by shares and a loan, the replication cost rearranged into a discounted risk-neutral expectation, d < R < u proved to be exactly the no-arbitrage condition, the CRR parameterisation, multi-step trees with early exercise decided node by node, dividends two ways, and convergence to Black-Scholes exhibited."
});

EFDS.moduleData["y3-derivatives-and-structured-products"].lessons.push({
  id: "y3-derivatives-and-structured-products-l03",
  title: "Black-Scholes in practice: implied volatility, smile and surface",
  url: "content/year-3/derivatives-and-structured-products/lesson-03-black-scholes-implied-vol-surface.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "probability", level: 4 },
    { topic: "quant-finance-applications", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["quant-finance-applications", "probability", "python"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Every term of the Black-Scholes formula interpreted and verified by simulation, the price cross-checked by closed form, Monte Carlo and a tree, implied volatility solved by Newton-Raphson and bisection with both failure modes run, and the smile, skew and surface generated from a fat-tailed model rather than asserted."
});

EFDS.moduleData["y3-derivatives-and-structured-products"].lessons.push({
  id: "y3-derivatives-and-structured-products-l04",
  title: "The Greeks, delta hedging and the limits of dynamic hedging",
  url: "content/year-3/derivatives-and-structured-products/lesson-04-greeks-delta-hedging.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "differentiation", level: 4 },
    { topic: "probability", level: 4 }
  ],
  recommended: [],
  appliesTopics: ["differentiation", "probability", "quant-finance-applications", "python"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Delta and vega derived in full from the Black-Scholes formula and every Greek cross-checked against a central finite difference and the pricing equation, the gamma-theta trade-off written as an exact P&L identity, a short call delta-hedged along 20,000 simulated paths at six rebalancing frequencies, and transaction costs, jumps and volatility misestimation measured."
});

EFDS.moduleData["y3-derivatives-and-structured-products"].lessons.push({
  id: "y3-derivatives-and-structured-products-l05",
  title: "Spreads, exotics and structured products decomposed",
  url: "content/year-3/derivatives-and-structured-products/lesson-05-spreads-exotics-structured-products.html",
  type: "application", estMinutes: 70, difficulty: "advanced",
  required: [
    { topic: "quant-finance-applications", level: 3 }
  ],
  recommended: [],
  appliesTopics: ["quant-finance-applications", "python", "probability"],
  domains: ["quant-finance", "finance"],
  stretch: false,
  summary: "Spreads, straddles, strangles and butterflies with computed payoff and profit tables and their position Greeks; digital, barrier and Asian options defined, explained and priced by Monte Carlo with a control variate and a continuity correction; and a capital-protected note and a barrier reverse convertible decomposed into bond plus options, with participation rate, issuer margin, scenarios, stress grid and credit adjustment all computed."
});
