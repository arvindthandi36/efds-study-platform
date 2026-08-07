/* module-y1-microeconomics-1.lessons.js — Stage A lesson registry additions
   for the Year 1 "Microeconomics 1" module (BUSI40006).
   Appends to the lessons array initialised by module-y1-microeconomics-1.js
   (which keeps the module-overview entry).
   Concatenated into data/generated.js by tools/build.py.

   Provenance note: BUSI40006's published topic list is expressly
   NON-EXHAUSTIVE ("Topics covered vary but can include, for example…" —
   2025-26 Year 1 Programme Handbook, per data/curriculum-research.json).
   The officialTopics slugs below are therefore official-EXAMPLE topics plus
   editorial study structure, not items on a closed official list. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y1-microeconomics-1"].lessons.push({
  id: "y1-microeconomics-1-l01",
  title: "Constrained optimisation: the Lagrangian, corner solutions and elasticity",
  url: "content/year-1/microeconomics-1/lesson-01-lagrange-corner-solutions-elasticity.html",
  type: "core", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "optimisation", level: 2 }, { topic: "differentiation", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "differentiation"],
  domains: ["economics", "mathematics"],
  stretch: false,
  officialTopics: ["constrained-optimisation", "the-firm-and-its-customers", "evaluating-policy-effects"],
  summary: "The consumer's problem solved properly: the Lagrangian with the multiplier interpreted as the marginal utility of income and verified by the envelope theorem, corner solutions recognised before the algebra is wasted, perfect substitutes and quasi-linear preferences as the two families that break Cobb-Douglas habits, the Slutsky decomposition computed in numbers, and the elasticity family tied to what happens to revenue."
});

EFDS.moduleData["y1-microeconomics-1"].lessons.push({
  id: "y1-microeconomics-1-l02",
  title: "Household labour supply, taxes and the reservation wage",
  url: "content/year-1/microeconomics-1/lesson-02-labour-supply-and-taxes.html",
  type: "core", estMinutes: 55, difficulty: "introductory",
  required: [{ topic: "optimisation", level: 2 }, { topic: "differentiation", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation"],
  domains: ["economics", "mathematics"],
  stretch: false,
  officialTopics: ["labour-supply-decisions", "government-intervention", "evaluating-policy-effects"],
  summary: "Lesson 1's machinery applied to hours and participation: the leisure-consumption trade-off, why income and substitution effects pull a wage rise in opposite directions, the reservation wage and the extensive margin, benefit withdrawal and effective marginal tax rates as a poverty trap, and the excess burden of a wage tax with the Laffer logic made quantitative."
});

EFDS.moduleData["y1-microeconomics-1"].lessons.push({
  id: "y1-microeconomics-1-l03",
  title: "The firm: technology, costs and competitive supply",
  url: "content/year-1/microeconomics-1/lesson-03-firm-costs-and-competitive-supply.html",
  type: "core", estMinutes: 55, difficulty: "introductory",
  required: [{ topic: "optimisation", level: 2 }, { topic: "differentiation", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "differentiation"],
  domains: ["economics", "mathematics"],
  stretch: false,
  officialTopics: ["the-firm-and-its-customers", "competitive-markets"],
  summary: "Where a supply curve comes from: technology to cost curves with MC, AC and AVC crossing where they must, cost minimisation as the same Lagrangian as consumer choice, the shut-down and break-even prices, the firm's short-run supply as marginal cost above minimum AVC, and free entry driving the long-run equilibrium to the efficient scale with zero profit given its economic meaning."
});

EFDS.moduleData["y1-microeconomics-1"].lessons.push({
  id: "y1-microeconomics-1-l04",
  title: "Competitive equilibrium, surplus and the evaluation of policy",
  url: "content/year-1/microeconomics-1/lesson-04-competitive-equilibrium-and-policy.html",
  type: "core", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "optimisation", level: 2 }, { topic: "definite-integration", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "definite-integration"],
  domains: ["economics", "mathematics"],
  stretch: false,
  officialTopics: ["competitive-markets", "government-intervention", "evaluating-policy-effects", "market-success-and-failure"],
  summary: "Demand and supply in one diagram with a number attached: consumer and producer surplus, taxes and subsidies with incidence decided by elasticities rather than by law, price ceilings and floors with the rationing rule doing the welfare work, quotas and their rents, the revenue-maximising tax, and deadweight loss measured the same way for every instrument."
});

EFDS.moduleData["y1-microeconomics-1"].lessons.push({
  id: "y1-microeconomics-1-l05",
  title: "Market failure: externalities, public goods and asymmetric information",
  url: "content/year-1/microeconomics-1/lesson-05-market-failure.html",
  type: "core", estMinutes: 65, difficulty: "introductory",
  required: [{ topic: "optimisation", level: 2 }, { topic: "definite-integration", level: 2 }],
  recommended: [],
  appliesTopics: ["optimisation", "definite-integration"],
  domains: ["economics", "mathematics"],
  stretch: false,
  officialTopics: ["market-success-and-failure", "government-intervention", "evaluating-policy-effects", "model-critique"],
  summary: "The competitive benchmark's assumptions removed one at a time: externalities with Pigouvian taxes and permits, Coase bargaining with its ranges computed, public goods with the Samuelson condition against the Nash free-riding outcome, the lemons market with its unravelling threshold and a signalling example that honestly fails, and the government-failure counter-case paired with every instrument."
});
