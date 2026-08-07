/* module-y1-macroeconomics-1.lessons.js — lesson registry for the Year 1
   "Macroeconomics 1" module (y1-macroeconomics-1). Appends to the lessons
   array initialised by module-y1-macroeconomics-1.js; the existing overview
   entry "y1-macroeconomics-1-overview" is left untouched.
   Lessons 1-3 were authored in the August 2026 repair batch (G1) against
   Imperial's published Module Content items (Year 1 Programme Handbook
   2025-26, S3 p.37) and are independently verified August 2026.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y1-macroeconomics-1"].lessons.push({
  id: "y1-macroeconomics-1-l01",
  title: "National accounts and macroeconomic measurement",
  url: "content/year-1/macroeconomics-1/lesson-01-national-accounts-measurement.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "algebra", level: 3 }],
  recommended: [],
  appliesTopics: ["economics"],
  domains: ["economics", "mathematics"],
  stretch: false,
  summary: "Compute GDP three ways — value added, expenditure and income — on a worked three-firm economy where all three agree by construction, separate nominal from real GDP with the deflator and reconcile it against a fixed-basket CPI on the same data, compute unemployment and participation rates with their denominators defined and their joint reading explained, and derive and numerically verify the saving-investment identity."
});

EFDS.moduleData["y1-macroeconomics-1"].lessons.push({
  id: "y1-macroeconomics-1-l02",
  title: "Labour markets, wage and price setting, and the AS-AD model",
  url: "content/year-1/macroeconomics-1/lesson-02-labour-markets-as-ad.html",
  type: "reinforcement", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "algebra", level: 3 }],
  recommended: [],
  appliesTopics: ["economics"],
  domains: ["economics", "mathematics"],
  stretch: false,
  summary: "Build the wage-setting and price-setting relations, solve their intersection for the natural rate of unemployment and move it with benefits and markups, connect growth to unemployment through Okun's law, then assemble aggregate supply from the labour market and aggregate demand from the goods market and solve the system for a demand shock traced to its price-only medium run and a supply shock producing stagflation."
});

EFDS.moduleData["y1-macroeconomics-1"].lessons.push({
  id: "y1-macroeconomics-1-l03",
  title: "Money, interest rates and the financial-markets bridge",
  url: "content/year-1/macroeconomics-1/lesson-03-money-interest-rates-financial-markets.html",
  type: "application", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "algebra", level: 3 }, { topic: "probability", level: 2 }],
  recommended: [],
  appliesTopics: ["economics", "finance", "probability"],
  domains: ["economics", "finance"],
  stretch: false,
  summary: "Explain the money market behind the policy rate and compute the inverse bond-price/interest-rate relation, take nominal money growth to medium-run inflation with the quantity theory and on to the nominal rate with the Fisher relation in exact and approximate forms, read the yield curve through the expectations hypothesis including an inverted curve, and separate a defaultable bond's promised yield from its expected return to compute the risk premium."
});
