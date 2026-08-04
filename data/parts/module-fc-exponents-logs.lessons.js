/* module-fc-exponents-logs.lessons.js — Stage A lesson registry additions for
   "Exponents and logarithms" (fc-exponents-logs).
   Appends to the lessons array initialised by module-fc-exponents-logs.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["fc-exponents-logs"].lessons.push({
  id: "fc-exponents-logs-l01",
  title: "Log-linearisation and elasticities",
  url: "content/foundation-companion/exponents-logs/lesson-01-log-linearisation-elasticities.html",
  type: "extension", estMinutes: 60, difficulty: "foundation",
  required: [{ topic: "algebra", level: 3 }, { topic: "functions-graphs", level: 2 }],
  recommended: [],
  appliesTopics: ["algebra", "functions-graphs", "econometrics", "quant-finance-applications"],
  domains: ["mathematics"],
  stretch: false,
  summary: "The log rules derived from the index laws, log-return additivity proved and used, all four regression specifications interpreted from one derivative, discrete against continuous compounding tabulated, the square-root-of-time rule derived with its assumption named, and the point where ln(1+x) is approximately x stops being safe."
});
