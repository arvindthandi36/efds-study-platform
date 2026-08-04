/* module-fc-python.lessons.js — Stage A lesson registry additions for
   "Python foundations" (fc-python).
   Appends to the lessons array initialised by module-fc-python.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-python"].lessons.push({
  id: "fc-python-l01",
  title: "NumPy: arrays and vectorised finance",
  url: "content/foundation-companion/python/lesson-01-numpy-vectorised-finance.html",
  type: "application", estMinutes: 65, difficulty: "foundation",
  required: [{ topic: "python", level: 2 }],
  recommended: [],
  appliesTopics: ["python", "data-analysis", "linear-algebra"],
  domains: ["programming"],
  stretch: false,
  summary: "What an ndarray actually is in memory, dtypes and the silent truncation trap, broadcasting predicted from its two rules, prices to returns without a loop, portfolio weights and variance as matrix algebra, and a timing experiment run for real."
});

EFDS.moduleData["fc-python"].lessons.push({
  id: "fc-python-l02",
  title: "pandas for returns data",
  url: "content/foundation-companion/python/lesson-02-pandas-returns-data.html",
  type: "application", estMinutes: 65, difficulty: "foundation",
  required: [{ topic: "python", level: 2 }, { topic: "data-analysis", level: 1 }],
  recommended: [],
  appliesTopics: ["python", "data-analysis", "statistics"],
  domains: ["programming"],
  stretch: false,
  summary: "Series and DataFrame anatomy, label against position indexing, pct_change and shift, resampling to month end, rolling volatility, the alignment trap that .values creates, missing-data policy, and a full returns-analysis pipeline on an embedded dataset."
});

EFDS.moduleData["fc-python"].lessons.push({
  id: "fc-python-l03",
  title: "Matplotlib and Monte Carlo",
  url: "content/foundation-companion/python/lesson-03-matplotlib-monte-carlo.html",
  type: "application", estMinutes: 65, difficulty: "foundation",
  required: [{ topic: "python", level: 2 }, { topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["python", "probability", "quant-finance-applications"],
  domains: ["programming"],
  stretch: false,
  summary: "The figure and axes model taught properly, simulated price distributions and paths, a European call priced by Monte Carlo and marked against Black-Scholes, the standard error of a simulation, a convergence table and antithetic variates."
});

EFDS.moduleData["fc-python"].lessons.push({
  id: "fc-python-l04",
  title: "Capstone: the fund factsheet generator",
  url: "content/foundation-companion/python/lesson-04-capstone-fund-factsheet.html",
  type: "application", estMinutes: 65, difficulty: "foundation",
  required: [{ topic: "python", level: 3 }, { topic: "data-analysis", level: 2 }],
  recommended: [],
  appliesTopics: ["python", "data-analysis", "quant-finance-applications"],
  domains: ["programming"],
  stretch: false,
  summary: "One complete validated program: ingestion with assertions, metric functions with docstring contracts, benchmark-relative statistics, a two-panel chart, an executable self-test, a two-bug debugging pass and three extension tasks."
});
