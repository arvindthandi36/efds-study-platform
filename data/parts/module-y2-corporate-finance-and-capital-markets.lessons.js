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

/* August 2026 repair batch (G4) addition: closes the free-cash-flow,
   company-valuation and investment-under-risk gaps identified against the
   published Module Content (13 bullets, Handbook 2025-26 pp.34-35).
   Authored in the repair batch; independently verified August 2026. */
EFDS.moduleData["y2-corporate-finance-and-capital-markets"].lessons.push({
  id: "y2-cf-l10",
  title: "Free cash flow, company valuation and investment under risk",
  url: "content/year-2/corporate-finance/lesson-10-free-cash-flow-company-valuation.html",
  type: "application", estMinutes: 65, difficulty: "intermediate",
  required: [{ topic: "algebra", level: 3 }, { topic: "quant-finance-applications", level: 1 }],
  recommended: [],
  appliesTopics: ["quant-finance-applications", "algebra", "statistics"],
  domains: ["finance", "economics"],
  stretch: false,
  officialTopics: ["free-cash-flow-valuation", "company-valuation", "investment-under-risk"],
  summary: "Free cash flow constructed line by line from EBIT with every adjustment explained, a three-year project appraised on its FCF, a whole company valued with a terminal value and the WACC and bridged to a per-share figure, the terminal value's dominance measured honestly, sensitivity and scenario analysis worked on the same project, the discount rate matched to project risk by unlevering a comparable's beta - including a decision the wrong rate flips - and certainty equivalents as the other door for risk."
});
