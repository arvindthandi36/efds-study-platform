/* module-y2-corporate-finance-and-capital-markets.lessons.js — Stage A
   (batch A3) lesson registry addition for the "Corporate Finance and Capital
   Markets" reference module. Appends the one new gap-fill lesson to the
   lessons array initialised by
   module-y2-corporate-finance-and-capital-markets.js; lessons 01-08 are
   untouched. Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y2-corporate-finance-and-capital-markets"].lessons.push({
  id: "y2-cf-l09",
  title: "Payout policy and capital structure",
  url: "content/year-2/corporate-finance/lesson-09-payout-capital-structure.html",
  type: "application", estMinutes: 60, difficulty: "intermediate",
  required: [{ topic: "algebra", level: 3 }, { topic: "quant-finance-applications", level: 1 }],
  recommended: [],
  appliesTopics: ["quant-finance-applications", "algebra"],
  domains: ["finance", "economics"],
  stretch: false,
  summary: "Dividends against buybacks worked through the balance sheet and the share count, dividend irrelevance shown with a funding share issue, Modigliani-Miller Propositions I and II stated, proved by arbitrage and computed, the interest tax shield valued with the WACC recomputed under leverage, and the frictions - distress costs, agency conflicts, pecking order and signalling - that decide real capital structure."
});
