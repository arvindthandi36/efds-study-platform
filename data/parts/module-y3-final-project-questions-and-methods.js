/* module-y3-final-project-questions-and-methods.js — lesson registry, flashcards
   and question bank for the "Final Project: Questions and Methods" module page
   (research questions, literature review, method-matching, proposal writing).
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y3-final-project-questions-and-methods"] = {
  lessons: [
    { id: "y3-final-project-questions-and-methods-overview",
      title: "Final Project: Questions and Methods — module overview & core lessons",
      url: "content/year-3/final-project-questions-and-methods.html",
      type: "application", estMinutes: 60, difficulty: "advanced",
      required: [{ topic: "econometrics", level: 3 }, { topic: "data-analysis", level: 3 }],
      recommended: [],
      appliesTopics: ["econometrics", "data-analysis"],
      domains: ["economics", "finance", "data-science", "econometrics", "statistics"],
      stretch: true,
      summary: "Turn a topic into a well-posed research question, synthesise the literature, match a causal or predictive design to the question, and stage the whole thing into a defensible proposal." }
  ],
  flashcards: [
    { front: "Research question vs topic",
      back: "A topic names a region of interest; a research question specifies outcome, explanatory focus, population and unit of analysis, comparison, and scope — and is falsifiable: some observable pattern could count against it.",
      type: "definition", subject: "econometrics" },
    { front: "The three kinds of empirical question",
      back: "Descriptive (what is true — needs representative measurement), predictive (what will be true for new cases — needs out-of-sample validation), causal (what would happen under intervention — needs an identification strategy). The kind determines the machinery.",
      type: "definition", subject: "econometrics" },
    { front: "Selection bias — formula",
      back: "\\(E[Y_0\\mid D=1]-E[Y_0\\mid D=0]\\): the part of an observed difference that would exist even without treatment. A research design is an argument that this term is zero or removable.",
      type: "formula", subject: "econometrics" },
    { front: "Difference-in-differences estimator — formula",
      back: "\\(\\hat\\delta=(\\bar Y_{T,\\text{post}}-\\bar Y_{T,\\text{pre}})-(\\bar Y_{C,\\text{post}}-\\bar Y_{C,\\text{pre}})\\); identified under parallel trends, probed with pre-trend plots and placebo dates.",
      type: "formula", subject: "econometrics" },
    { front: "Parallel trends",
      back: "The DiD identifying assumption: absent treatment, treated and control outcomes would have changed by the same amount. Not directly testable; made plausible by matching pre-treatment trends and near-zero placebo estimates.",
      type: "definition", subject: "econometrics" },
    { front: "Minimum detectable effect — formula",
      back: "\\(\\text{MDE}=(z_{1-\\alpha/2}+z_{\\text{power}})\\,\\sigma\\sqrt{\\tfrac{1}{n_T}+\\tfrac{1}{n_C}}\\); at 5% significance and 80% power the bracket is \\(1.96+0.8416=2.8016\\). The feasibility number every proposal should contain.",
      type: "formula", subject: "statistics" },
    { front: "Synthesis matrix",
      back: "A papers-by-attributes table (question, data, design, finding, limitations) built before writing a literature review; agreeing columns become themes, disagreeing columns become the debate, and the missing cell pattern is your gap.",
      type: "definition", subject: "economics" },
    { front: "Staging rule for project plans",
      back: "Order milestones so the riskiest assumption is tested first — data access is almost always riskiest, so 'obtain and open the data' is milestone one. The critical path is the chain of dependent milestones that sets the earliest finish date.",
      type: "definition", subject: "data-science" }
  ],
  questions: [
    { q: "A treated region's outcome moves from 40 to 46; an untouched comparison region moves from 38 to 41 over the same period. The difference-in-differences estimate is:",
      choices: ["6", "3", "9", "−3"],
      answer: 1,
      explain: "Treated change: \\(46-40=6\\). Control change: \\(41-38=3\\). DiD: \\(6-3=3\\) (verified numerically). Answer 6 is the before–after change ignoring the trend; 9 adds the changes; −3 subtracts in the wrong order.",
      subject: "econometrics" },
    { q: "A bursary is awarded to every student scoring below 55 in a means test and to none above. To estimate the bursary's effect on graduation, the best-matched design is:",
      choices: ["Difference-in-differences", "Regression discontinuity at the 55 threshold", "A randomised experiment", "OLS with the means-test score as a control"],
      answer: 1,
      explain: "Treatment switches deterministically at a threshold of a running variable — the defining regression-discontinuity setting: students scoring 54 and 56 are comparable except for the bursary, provided scores cannot be precisely manipulated. DiD needs a policy change over time; randomisation is unavailable because the rule already operates; OLS with the score as a control cannot separate the bursary from smooth score effects except at the cut-off, which is what RDD formalises.",
      subject: "econometrics" },
    { q: "A two-arm study has 200 participants per arm and outcome standard deviation 10. At 5% significance and 80% power (\\(z\\)-sum 2.8016), the minimum detectable effect is approximately:",
      choices: ["2.80", "1.00", "5.60", "0.28"],
      answer: 0,
      explain: "Standard error of the difference: \\(10\\sqrt{\\frac{1}{200}+\\frac{1}{200}}=10\\sqrt{0.01}=1.0\\). MDE \\(=2.8016\\times1.0=2.80\\) (verified numerically). Answer 1.00 stops at the standard error; 5.60 doubles instead of multiplying by 2.8016; 0.28 slips a factor of ten.",
      subject: "statistics" },
    { q: "Which of the following is a well-posed causal research question?",
      choices: ["The impact of technology on productivity",
                "Did the 2019 increase in the UK National Living Wage change hours worked by affected retail employees, relative to employees already paid above the new floor?",
                "How do firms feel about automation?",
                "An overview of the future of work"],
      answer: 1,
      explain: "Only the second names an outcome (hours worked), a focus (the wage floor increase), a population (affected retail employees), a comparison (workers already above the floor) and a period — and data could contradict it. The others are topics or unfalsifiable prompts: no observable pattern could count against 'the impact of technology on productivity' as stated.",
      subject: "economics" },
    { q: "The purpose of the literature review in a research proposal is to:",
      choices: ["Prove the student has read many papers, summarised one per paragraph",
                "Establish what is known, how it is known, and the gap the proposed question fills — organised by theme and disagreement",
                "List every paper containing the project's keywords",
                "Show that no one has ever studied anything related, so the project is original"],
      answer: 1,
      explain: "A review synthesises: it compares findings across papers, attributes disagreements to methodological features, and ends at the gap that motivates the question. One-paragraph-per-paper is an annotated bibliography; exhaustive keyword lists are search output, not scholarship; and a question no literature touches at all is usually a warning about feasibility or interest, not a virtue.",
      subject: "economics" }
  ]
};
