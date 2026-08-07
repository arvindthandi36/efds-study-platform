/* module-y3-big-data-for-economic-growth-and-development.lessons.js —
   lesson registry additions for the "Big Data for Economic Growth and
   Development" module. Appends the lesson pages to the lessons array
   initialised by module-y3-big-data-for-economic-growth-and-development.js;
   the existing "y3-big-data-for-economic-growth-and-development-overview"
   entry is untouched and its id, url and gates are unchanged.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y3-big-data-for-economic-growth-and-development"].lessons.push({
  id: "y3-big-data-for-economic-growth-and-development-l01",
  officialTopics: ["structural-transformation", "growth-models-solow-o-ring", "partial-vs-general-equilibrium"],
  title: "Development accounting and structural transformation",
  url: "content/year-3/big-data-for-economic-growth-and-development/lesson-01-growth-accounting-structural-transformation.html",
  type: "application", estMinutes: 75, difficulty: "advanced",
  required: [
    { topic: "data-analysis", level: 3 },
    { topic: "econometrics", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["data-analysis"],
  domains: ["economics", "data-science", "econometrics"],
  stretch: true,
  summary: "Development accounting via the capital-output ratio, splitting a thirty-fold income gap into capital, human capital and a dominant residual with computed sensitivity; the agricultural productivity gap and the reallocation gain computed twice, in partial and in general equilibrium, then disciplined by a food constraint; and the arithmetic of a GDP rebasing as the module's argument for independent measurement."
});
