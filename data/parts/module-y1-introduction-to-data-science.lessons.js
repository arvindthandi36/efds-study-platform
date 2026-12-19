/* module-y1-introduction-to-data-science.lessons.js — lesson registry for the
   R strand of the Year 1 "Introduction to Data Science" module (BUSI40003).
   Appends to the lessons array initialised by
   module-y1-introduction-to-data-science.js; the overview lesson is untouched.
   Concatenated into data/generated.js by tools/build.py.

   Provenance: Imperial's 2025-26 Year 1 Programme Handbook (S3 p.32) states the
   module "will use the statistical programming language R and the Tidyverse
   suite of packages"; a first-hand Imperial student account (19 March 2025)
   confirms the module introduces programming in R. The officialTopics field
   maps each lesson to the platform's recorded topic slugs, which are an
   editorial expansion of Imperial's five published content bullets.
   Lessons 01-04 integrated after independent review (docs/repair/review-r-strand.md);
   lesson 05 authored in the integration batch, independently verified August 2026.
   December 2026 ground-truth alignment (docs/gta/IDS_ALIGNMENT.md, fixes in
   docs/gta/IDS_FIXES_APPLIED.md): lesson 06 (strings and regex, the course's
   week-8 block) added; lesson 02 relabelled as enrichment beyond BUSI40003 as
   taught (stretch: true) because the course teaches no matrices, lists, solve()
   or t.test() — the lesson is kept as quant enrichment. GTA additions pending
   independent verification. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y1-introduction-to-data-science"].lessons.push({
  id: "y1-introduction-to-data-science-l01",
  title: "R and RStudio: the vector as the unit of thought",
  url: "content/year-1/introduction-to-data-science/lesson-01-r-rstudio-and-vectors.html",
  type: "core", estMinutes: 55, difficulty: "introductory",
  required: [{ topic: "python", level: 1 }],
  recommended: [],
  appliesTopics: ["data-analysis"],
  domains: ["data-science", "programming"],
  stretch: false,
  officialTopics: ["r-programming-fundamentals", "rstudio-environment", "programming-style-and-technique"],
  summary: "The RStudio panes and which one may never be trusted, the atomic vector as R's fundamental object, the coercion hierarchy demonstrated by execution, vectorisation and the recycling rule, the four indexing forms and which survives a re-sort, NA semantics and na.rm, floating-point comparison, and the reproducible-script discipline — every code block executed with Rscript and the real output shown."
});

EFDS.moduleData["y1-introduction-to-data-science"].lessons.push({
  id: "y1-introduction-to-data-science-l02",
  title: "Matrices, lists and data frames: R's containers and its three brackets",
  url: "content/year-1/introduction-to-data-science/lesson-02-matrices-lists-and-data-frames.html",
  type: "core", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "python", level: 1 }, { topic: "linear-algebra", level: 1 }],
  recommended: [],
  appliesTopics: ["data-analysis", "linear-algebra"],
  domains: ["data-science", "programming"],
  stretch: true,
  officialTopics: ["r-programming-fundamentals"],
  summary: "Enrichment beyond BUSI40003 as taught (the course teaches no matrix algebra, lists, solve() or t.test() — deprioritise for January exam revision; its data-frame and factor sections are the course-relevant part): the matrix as a vector with dimensions, a covariance matrix turned into correlations with outer(), portfolio variance as t(w) %*% Sigma %*% w against the wrong weighted-average shortcut, solve() for a linear system, the list as R's only heterogeneous container and why every model object is one, the exact difference between [, [[ and $, data frames under both indexing grammars, and the factor as.numeric trap — all executed."
});

EFDS.moduleData["y1-introduction-to-data-science"].lessons.push({
  id: "y1-introduction-to-data-science-l03",
  title: "Control flow, functions, packages and debugging",
  url: "content/year-1/introduction-to-data-science/lesson-03-control-flow-functions-and-debugging.html",
  type: "core", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "python", level: 1 }],
  recommended: [],
  appliesTopics: ["data-analysis"],
  domains: ["data-science", "programming"],
  stretch: false,
  officialTopics: ["r-programming-fundamentals", "programming-style-and-technique"],
  summary: "When a loop is right and when cummax() already exists, preallocation and seq_along, if against ifelse, functions with validated arguments and copy-on-modify semantics, packages and the masking that silently redefines filter() and lag(), four real R error messages triggered deliberately and mapped to their causes, and a debugging method that hunts the first wrong value — all executed, with dplyr 1.2.0 recorded."
});

EFDS.moduleData["y1-introduction-to-data-science"].lessons.push({
  id: "y1-introduction-to-data-science-l04",
  title: "Importing, cleaning and reshaping data",
  url: "content/year-1/introduction-to-data-science/lesson-04-importing-cleaning-and-reshaping.html",
  type: "core", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "python", level: 1 }],
  recommended: [],
  appliesTopics: ["data-analysis"],
  domains: ["data-science"],
  stretch: false,
  officialTopics: ["reading-and-preprocessing-data", "data-wrangling-with-tidyverse"],
  summary: "readr with declared column types and missing-value codes against the guessing default, a cleaning pass that counts every duplicate, parse failure and phantom category it repairs, the six dplyr verbs with grouped mutate and the ratio-of-means trap, tidy data with both pivots and an asserted round trip, and joins with the row-count assertion that catches both dropped and duplicated rows — all executed."
});

EFDS.moduleData["y1-introduction-to-data-science"].lessons.push({
  id: "y1-introduction-to-data-science-l05",
  title: "Exploratory analysis and visualisation",
  url: "content/year-1/introduction-to-data-science/lesson-05-exploratory-analysis-and-visualisation.html",
  type: "core", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "python", level: 1 }, { topic: "statistics", level: 1 }],
  recommended: [],
  appliesTopics: ["data-analysis", "statistics"],
  domains: ["data-science", "statistics"],
  stretch: false,
  officialTopics: ["exploratory-data-analysis", "data-visualisation"],
  summary: "Robust and non-robust summaries with type-7 quartiles, Tukey fences and hinges computed in R, Anscombe's quartet executed rather than described, Pearson against Spearman with one point manufacturing a correlation (r 0.7397 to 0.9984), a ggplot2 object interrogated through ggplot_build() with a figure rendered to disk to prove it, and skew, logs, the geometric mean and the truncated-axis arithmetic — authored in the integration batch, independently verified August 2026. December 2026 GTA additions (pending independent verification): the eight principles of graphical excellence with a worked critique, the variation/covariation question-to-plot map, the course's ggplot repertoire (geom_vline at the mean, geom_density, geom_boxplot with as.factor, geom_smooth lm, the cut()+type-7 quantile() quartile idiom), and the two-sigma comparison screen with the grouped-summary-plus-loop shape."
});

EFDS.moduleData["y1-introduction-to-data-science"].lessons.push({
  id: "y1-introduction-to-data-science-l06",
  title: "Strings and regular expressions",
  url: "content/year-1/introduction-to-data-science/lesson-06-strings-and-regex.html",
  type: "core", estMinutes: 60, difficulty: "introductory",
  required: [{ topic: "python", level: 1 }],
  recommended: [],
  appliesTopics: ["data-analysis"],
  domains: ["data-science", "programming"],
  stretch: false,
  officialTopics: ["data-wrangling-with-tidyverse"],
  summary: "Ground-truth aligned, December 2026 — serves the real course's week-8 string-processing block and the string questions worth roughly 28 of 100 sample-exam points (prior delivery; new module leader for 2025-26, so indicative); authored in GTA batch, pending independent verification. The four stringr questions (str_detect logical, str_subset strings, str_view positions, str_match capture matrix), regex anchors, character classes, quantifiers ? * {1,2} and alternation, capture groups with \\1 backreferences in str_replace(_all), str_trim and the case family, a free-text heights column converted to numeric centimetres with case_when/str_match/between, and extract() as separate()'s regex sibling — every block executed with Rscript and the real output shown."
});
