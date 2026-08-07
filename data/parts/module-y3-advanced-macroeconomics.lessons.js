/* module-y3-advanced-macroeconomics.lessons.js — lesson registry additions
   for the "Advanced Macroeconomics" module. Appends the lesson pages to the
   lessons array initialised by module-y3-advanced-macroeconomics.js; the
   existing "y3-advanced-macroeconomics-overview" entry is untouched and its
   id, url and gates are unchanged.
   Authored in the August 2026 repair batch (G7); pending independent
   verification. Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y3-advanced-macroeconomics"].lessons.push({
  id: "y3-advanced-macroeconomics-l01",
  officialTopics: ["difference-and-differential-equations", "general-equilibrium-macro", "dynamic-optimisation"],
  title: "Growth models and dynamic systems: Solow, Ramsey and saddle-path stability",
  url: "content/year-3/advanced-macroeconomics/lesson-01-growth-and-dynamic-systems.html",
  type: "application", estMinutes: 75, difficulty: "advanced",
  required: [
    { topic: "multivariable-calculus", level: 3 },
    { topic: "differentiation", level: 4 }
  ],
  recommended: [],
  appliesTopics: [],
  domains: ["economics", "mathematics"],
  stretch: true,
  summary: "The long-run growth half of published learning outcome 2 and the 'systems of equations' half of Imperial's mathematical-techniques bullet: the Solow model solved to its steady state with the golden rule and a 13-year convergence half-life computed and checked; the Ramsey modified golden rule as the optimising replacement for a fixed saving rate; and 2x2 systems of difference equations classified by eigenvalues, ending in the saddle-path case that pins down forward-looking equilibria."
});
