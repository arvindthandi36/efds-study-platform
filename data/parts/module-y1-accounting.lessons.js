/* module-y1-accounting.lessons.js — lesson registry additions for the Year 1
   "Accounting" module (y1-accounting). Appends to the lessons array
   initialised by module-y1-accounting.js; the existing overview entry
   "y1-accounting-overview" is left untouched.
   Integration batch INT-ACC, 7 August 2026: five dedicated lessons serving
   the official BUSI40005 content bullets. officialTopics slugs follow the
   record in data/curriculum-research.json, all traceable to the six
   published bullets (docs/repair/research-y1.md, S3 p.35). The eleventh slug,
   discounted-cash-flow-decisions, is served compactly by core lesson C on the
   module hub until a dedicated lesson 06 lands.
   Repair batch G2, 7 August 2026: lesson 06 (investment appraisal) added,
   serving discounted-cash-flow-decisions — the sixth published bullet,
   "Long-term business investment decisions, in the form of discounted cash
   flow techniques" — previously carried compactly by core lesson C on the hub.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y1-accounting"].lessons.push({
  id: "y1-accounting-l01",
  title: "Double entry: journals, T-accounts and the trial balance",
  url: "content/year-1/accounting/lesson-01-double-entry-t-accounts-trial-balance.html",
  type: "core", estMinutes: 70, difficulty: "introductory",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "python"],
  domains: ["finance"],
  stretch: false,
  officialTopics: ["double-entry-bookkeeping"],
  summary: "Double-entry bookkeeping as a system: why debits and credits exist, the five account classes and their normal balances, journal entries for twelve transactions of a first trading month, T-accounts posted and balanced, a trial balance that agrees at £133,000, and the six classes of error a trial balance cannot catch."
});

EFDS.moduleData["y1-accounting"].lessons.push({
  id: "y1-accounting-l02",
  title: "Adjusting entries, inventory costing and write-downs",
  url: "content/year-1/accounting/lesson-02-adjusting-entries-inventory-and-write-downs.html",
  type: "core", estMinutes: 75, difficulty: "introductory",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "python"],
  domains: ["finance"],
  stretch: false,
  officialTopics: ["depreciation-accruals-prepayments", "bad-debts-and-write-downs"],
  summary: "The five families of year-end adjustment worked through in full: accruals and prepayments, depreciation and disposals, bad debts and the allowance for doubtful debts, inventory costed under FIFO and perpetual weighted average, and the lower of cost and net realisable value — ending in an adjusted trial balance that still agrees."
});

EFDS.moduleData["y1-accounting"].lessons.push({
  id: "y1-accounting-l03",
  title: "From the trial balance to the three statements",
  url: "content/year-1/accounting/lesson-03-trial-balance-to-three-statements.html",
  type: "core", estMinutes: 90, difficulty: "introductory",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "python"],
  domains: ["finance"],
  stretch: false,
  officialTopics: ["constructing-the-balance-sheet", "constructing-the-income-statement", "statement-of-cash-flows"],
  summary: "Building the income statement, balance sheet and cash flow statement from one adjusted trial balance: a first-month company where profit is positive and operating cash flow is negative, then a full-year case reconciled to the penny by both the indirect and the direct method."
});

EFDS.moduleData["y1-accounting"].lessons.push({
  id: "y1-accounting-l04",
  title: "Ratio analysis and the annual report",
  url: "content/year-1/accounting/lesson-04-ratio-analysis-and-the-annual-report.html",
  type: "core", estMinutes: 75, difficulty: "introductory",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "python"],
  domains: ["finance"],
  stretch: false,
  officialTopics: ["ratio-analysis", "annual-report-analysis"],
  summary: "Ratio analysis as evidence rather than arithmetic: profitability, efficiency, liquidity and gearing computed for two companies with almost identical returns on equity and opposite structures, a three-year earnings-quality investigation, and the anatomy of an annual report — policies, notes, disclosures and the audit opinion."
});

EFDS.moduleData["y1-accounting"].lessons.push({
  id: "y1-accounting-l05",
  title: "Cost–volume–profit analysis and budgeting",
  url: "content/year-1/accounting/lesson-05-cost-volume-profit-and-budgeting.html",
  type: "core", estMinutes: 75, difficulty: "introductory",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "python"],
  domains: ["finance"],
  stretch: false,
  officialTopics: ["cost-volume-profit-analysis", "budgets-and-financial-planning"],
  summary: "Management accounting for decisions: cost behaviour and the high-low method, break-even and target profit before and after tax, operating leverage, multi-product break-even with a sales mix, a full quarterly cash budget built from sales through production and materials, and a flexed budget reconciled to actual profit through eight variances."
});

EFDS.moduleData["y1-accounting"].lessons.push({
  id: "y1-accounting-l06",
  title: "Investment appraisal: NPV, IRR and payback",
  url: "content/year-1/accounting/lesson-06-investment-appraisal-npv-irr-payback.html",
  type: "core", estMinutes: 80, difficulty: "introductory",
  required: [{ topic: "algebra", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "python"],
  domains: ["finance"],
  stretch: false,
  officialTopics: ["discounted-cash-flow-decisions"],
  summary: "Long-term investment decisions with discounted cash flow techniques: NPV with year-by-year discount factors and the annuity shortcut, IRR by interpolation with its convexity bias explained, a two-IRR failure case located exactly by solving the quadratic in the discount factor, payback and discounted payback, the method-comparison table, and the NPV-versus-IRR ranking conflict for mutually exclusive projects resolved by the incremental project. Authored in the August 2026 repair batch (G2); independently verified August 2026."
});
