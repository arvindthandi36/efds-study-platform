/* module-y1-introduction-to-data-science.js — module overview lesson, flashcards and
   question bank for the Year 1 "Introduction to Data Science" module page.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y1-introduction-to-data-science"] = {
  lessons: [
    { id: "y1-introduction-to-data-science-overview",
      title: "Introduction to Data Science — module overview & core lessons",
      url: "content/year-1/introduction-to-data-science.html",
      type: "application", estMinutes: 60, difficulty: "introductory",
      required: [{ topic: "python", level: 1 }],
      recommended: [],
      appliesTopics: ["python", "data-analysis"],
      domains: ["data-science", "programming", "statistics"],
      stretch: false,
      summary: "Three worked mini-lessons — tidy data and the Tidyverse wrangling verbs, exploratory data analysis with summaries that survive outliers, and reproducibility with Git, Markdown and data storytelling — closing with an end-to-end mini-project on life expectancy and national income." }
  ],
  flashcards: [
    { front: "Tidy data",
      back: "A dataset is tidy when every variable is a column, every observation is a row, and every value is a single cell. A table with one column per year violates the first rule — year is a variable spread across column names — and \\(\\texttt{pivot\\_longer()}\\) (R) or \\(\\texttt{melt()}\\) (pandas) repairs it.",
      type: "definition", subject: "data-science" },
    { front: "filter() versus select()",
      back: "filter() keeps ROWS meeting a logical condition; select() keeps COLUMNS. The row/column distinction between the two is the most common early mix-up in R. The other core verbs: mutate() creates columns, arrange() sorts rows, and group_by() with summarise() collapses groups to summary rows.",
      type: "definition", subject: "data-science" },
    { front: "Robust statistic",
      back: "A summary not dominated by a few extreme values — the median and interquartile range are robust; the mean, standard deviation and correlation are not. In the module's example, one £950k mansion drags the mean house price to £287.9k while the median stays at £180k.",
      type: "definition", subject: "data-science" },
    { front: "Sample correlation — formula",
      back: "\\(r = \\dfrac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sqrt{\\sum(x_i-\\bar{x})^2\\,\\sum(y_i-\\bar{y})^2}} \\in [-1,1]\\). It measures LINEAR association only: a perfect U-shape has \\(r\\approx 0\\), and \\(r\\neq 0\\) never by itself establishes causation.",
      type: "formula", subject: "statistics" },
    { front: "Sample standard deviation — formula",
      back: "\\(s = \\sqrt{\\dfrac{1}{n-1}\\sum(x_i-\\bar{x})^2}\\) — typical distance from the mean, in the data's own units. Not robust: a single outlier can inflate it past the mean itself, a red flag that one value dominates the dataset.",
      type: "formula", subject: "statistics" },
    { front: "Reproducibility",
      back: "The property that the chain raw data → code → figures → report can be re-run by anyone, from scratch, to identical output. The working disciplines: raw data is read-only, every transformation lives in code, and no number in the report is typed by hand.",
      type: "definition", subject: "data-science" },
    { front: "Commit (Git)",
      back: "A recorded snapshot of the project with author, timestamp and message — the unit of Git history. Good habits: commit small and often (one logical change), write messages that say WHY, never commit what code can regenerate, and pull before pushing when collaborating.",
      type: "definition", subject: "programming" },
    { front: "Literate (reproducible) report",
      back: "A Markdown document (R Markdown or Quarto) interleaving prose with executable code chunks; rendering runs the code and inserts the tables and figures. If the dataset updates, re-rendering updates every number together — no stale figures, no transcription errors.",
      type: "definition", subject: "data-science" }
  ],
  questions: [
    { q: "From the revenue table, the South store's four months are 9.8, 10.4, 12.9 and 11.1 (£000s). The South mean monthly revenue is:",
      choices: ["11.05", "13.35", "12.2", "10.75"],
      answer: 0,
      explain: "Sum: \\(9.8+10.4+12.9+11.1 = 44.2\\). Mean: \\(44.2/4 = 11.05\\), i.e. £11,050 per month — the number the group_by/summarise pipeline returns for the South group. The answer 13.35 is the NORTH mean (\\(53.4/4\\)); 12.2 is the overall mean across all eight store-months (\\(97.6/8\\)); 10.75 is the South MEDIAN, the average of the middle two sorted values \\((10.4+11.1)/2\\).",
      subject: "data-science" },
    { q: "Two stores each contribute four monthly observations, with group means 13.35 (North) and 11.05 (South). The overall mean across all eight store-months is 12.2 — the same as the unweighted average of the two group means. Why does this hold here, and when would it fail?",
      choices: ["It always holds — the overall mean is by definition the average of the group means", "It holds because both groups have exactly four observations; with unequal group sizes the overall mean is the size-weighted average of group means", "It holds only because the two stores' revenues are uncorrelated", "It is a coincidence of these particular revenue figures"],
      answer: 1,
      explain: "The overall mean is \\(97.6/8=12.2\\), and \\((13.35+11.05)/2=24.4/2=12.2\\) agrees only because each group contributes the same weight (four observations each). With unequal group sizes the overall mean is the WEIGHTED average of group means, weights equal to group sizes, and the unweighted average is silently wrong — a classic aggregation error. Correlation between the groups is irrelevant, and it is structural (equal sizes), not numerical coincidence.",
      subject: "data-science" },
    { q: "Seven house prices (£000s) are 120, 150, 165, 180, 210, 240 and 950. If the £950k mansion is removed, the median of the remaining six prices is:",
      choices: ["180", "177.5", "172.5", "165"],
      answer: 2,
      explain: "The six remaining values are already sorted: 120, 150, 165, 180, 210, 240. With even \\(n=6\\) the median is the mean of the middle two: \\((165+180)/2 = 345/2 = 172.5\\). The answer 180 is the median of the original seven (the 4th of 7 sorted values); 177.5 is the MEAN of the six (\\(1065/6\\)); 165 takes the lower middle value alone instead of averaging the pair.",
      subject: "statistics" },
    { q: "Five students' revision hours \\(x=(2,4,6,8,10)\\) and exam scores \\(y=(52,58,63,70,74)\\) have \\(\\sum(x_i-\\bar{x})(y_i-\\bar{y})=112\\) and \\(\\sum(x_i-\\bar{x})^2=40\\). The least-squares slope is:",
      choices: ["0.36", "2.8", "46.6", "0.997"],
      answer: 1,
      explain: "\\(\\hat{\\beta}_1 = \\dfrac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2} = \\dfrac{112}{40} = 2.8\\) — about 2.8 extra marks per revision hour, descriptively. The answer 0.36 inverts the ratio (\\(40/112\\)); 46.6 is the INTERCEPT \\(\\bar{y}-\\hat{\\beta}_1\\bar{x} = 63.4-2.8\\times 6\\); 0.997 is the correlation \\(r\\), not the slope. And even \\(r=0.997\\) does not show revision CAUSES the scores — stronger students may both revise more and score higher.",
      subject: "statistics" },
    { q: "A dataset has columns \\(\\texttt{country}\\), \\(\\texttt{gdp\\_2021}\\), \\(\\texttt{gdp\\_2022}\\) and \\(\\texttt{gdp\\_2023}\\). To make it tidy you should:",
      choices: ["Use filter() to keep only the most recent year's column", "Use pivot_longer() (or melt() in pandas) to reshape to columns country, year, gdp", "Use arrange() to sort the year columns in ascending order", "Nothing — one row per country already satisfies the tidy rules"],
      answer: 1,
      explain: "Year is a variable of the observations, but here it lives in the column NAMES, violating tidy rule 1 (every variable is a column). pivot_longer() (R) or melt() (pandas) reshapes to three columns — country, year, gdp — with one row per country-year. filter() subsets rows and would discard data rather than reshape it; arrange() sorts rows and cannot move a variable out of column names; and the wide layout is exactly what fails the tidy rules, so \"nothing\" is wrong.",
      subject: "data-science" }
  ]
};
