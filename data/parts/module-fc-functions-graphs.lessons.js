/* module-fc-functions-graphs.lessons.js — Stage A lesson registry additions for
   "Functions and graphs" (fc-functions-graphs).
   Appends to the lessons array initialised by module-fc-functions-graphs.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-functions-graphs"].lessons.push({
  id: "fc-functions-graphs-l01",
  title: "Rational functions and the asymptote taxonomy",
  url: "content/foundation-companion/functions-graphs/lesson-01-rational-functions-asymptotes.html",
  type: "reinforcement", estMinutes: 55, difficulty: "foundation",
  required: [{ topic: "functions-graphs", level: 2 }],
  recommended: [],
  appliesTopics: ["functions-graphs", "curve-sketching", "limits"],
  domains: ["mathematics"],
  stretch: false,
  summary: "Rational functions from the ground up: vertical asymptotes with sign analysis on both sides, horizontal asymptotes by degree comparison in all three cases, oblique asymptotes by polynomial division, holes distinguished from asymptotes, a seven-step sketching routine, and the average-cost, saturation and price-earnings applications."
});
