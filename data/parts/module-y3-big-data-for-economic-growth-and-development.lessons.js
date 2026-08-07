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

/* Lessons 02 and 07 authored in the August 2026 repair batch (C-BIGDATA);
   numbering follows the original strand plan so that lesson-01's restored
   sibling links resolve. Slots 03-06 of that plan remain unauthored. */
EFDS.moduleData["y3-big-data-for-economic-growth-and-development"].lessons.push({
  id: "y3-big-data-for-economic-growth-and-development-l02",
  officialTopics: ["geospatial-data-and-econometrics", "urbanisation", "text-and-satellite-data"],
  title: "Night lights and satellite imagery as economic measurement",
  url: "content/year-3/big-data-for-economic-growth-and-development/lesson-02-night-lights-satellite-measurement.html",
  type: "application", estMinutes: 80, difficulty: "advanced",
  required: [
    { topic: "data-analysis", level: 3 },
    { topic: "econometrics", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["data-analysis", "econometrics"],
  domains: ["economics", "data-science", "econometrics"],
  stretch: true,
  summary: "From sensor to statistic: DMSP and VIIRS night lights turned into growth estimates; an official series and a lights-based series optimally combined with precision weights that shift with statistical capacity; the composition bias that blinds lights to agriculture-led growth, computed; urbanisation from space with a rank-size coefficient and an agglomeration elasticity estimated; and Moran's I with the inference consequences of spatial correlation."
});

EFDS.moduleData["y3-big-data-for-economic-growth-and-development"].lessons.push({
  id: "y3-big-data-for-economic-growth-and-development-l07",
  officialTopics: ["firm-productivity", "natural-resources-and-development", "culture-and-development"],
  title: "Firm productivity, natural resources and culture — and the limits of big data",
  url: "content/year-3/big-data-for-economic-growth-and-development/lesson-07-firm-productivity-resources-culture-limits.html",
  type: "application", estMinutes: 90, difficulty: "advanced",
  required: [
    { topic: "data-analysis", level: 3 },
    { topic: "econometrics", level: 2 }
  ],
  recommended: [],
  appliesTopics: ["data-analysis"],
  domains: ["economics", "data-science", "econometrics"],
  stretch: true,
  summary: "Inside lesson 1's residual: two-firm misallocation computed with the implicit wedge and the measurement-error caveat; the resource windfall and crash computed on lesson 1's food-constrained economy, with the terms-of-trade amplification; culture measured by the epidemiological approach with a worked transmission regression; and the prediction-versus-explanation boundary, with targeting arithmetic and Goodhart's law."
});
