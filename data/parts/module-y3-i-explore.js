/* module-y3-i-explore.js — lesson registry, flashcards and question bank
   for the "I-Explore" module overview page (choosing a breadth module,
   transferring analytical skills, studying well as a visitor).
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y3-i-explore"] = {
  lessons: [
    { id: "y3-i-explore-overview",
      title: "I-Explore — module overview & core lessons",
      url: "content/year-3/i-explore.html",
      type: "reinforcement", estMinutes: 60, difficulty: "intermediate",
      required: [],
      recommended: [],
      appliesTopics: [],
      domains: [],
      stretch: false,
      summary: "Overview and core lessons for I-Explore, Imperial's college-wide breadth requirement: choosing an outside module with a weighted, stress-tested decision matrix, transferring the EFDS analytical toolkit into an unfamiliar discipline via a four-step protocol, and studying well as a visitor using calendar discipline, genre apprenticeship and the Gibbs reflective cycle." }
  ],
  flashcards: [
    { front: "I-Explore",
      back: "Imperial's college-wide requirement that each student take one for-credit module from outside their home department, fully integrated into the degree (5 or 7.5 ECTS, Autumn or Spring). Allocation runs through a formal selection process, so ranked preferences matter — popular options fill.",
      type: "definition", subject: "data-science" },
    { front: "The three I-Explore option families",
      back: "Imperial Horizons (liberal and societal themes, including languages); Business for Professional Engineers and Scientists (BPES — Business School modules designed for students of other departments); and STEMM modules offered to visitors by science, technology, engineering, mathematics and medicine departments.",
      type: "definition", subject: "data-science" },
    { front: "Weighted decision matrix",
      back: "A table scoring shortlisted options against explicitly weighted criteria — for an EFDS student: career relevance, genuine interest, workload fit, skill transfer, timetable practicality. Its real function is forcing criteria and weights into the open; the step most people skip is stress-testing whether the ranking survives defensible weight changes.",
      type: "definition", subject: "data-science" },
    { front: "Weighted total (decision matrix) — formula",
      back: "\\(\\text{total}=\\sum_i w_i s_i\\) with weights summing to 1 and scores on a 1–5 scale. Because \\(\\sum_i w_i=1\\), the total lives on the same 1–5 scale as the raw scores, which is what makes totals comparable across options. Page example: weights 0.30/0.25/0.20/0.15/0.10 on scores 4, 4, 3, 5, 4 give \\(1.20+1.00+0.60+0.75+0.40=3.95\\).",
      type: "formula", subject: "data-science" },
    { front: "Stress-testing a decision matrix — method",
      back: "Change the weights within the range you find defensible and recompute every total. A ranking that survives is robust; one that flips is telling you the decision is genuinely close and what it turns on — in the page's worked example, reweighting career from 0.30 to 0.35 broke a 3.95–3.95 tie to 4.05 against 3.95.",
      type: "formula", subject: "data-science" },
    { front: "Four-step skill-transfer protocol",
      back: "(1) Learn the destination field's core questions and standards of evidence first; (2) map your toolkit onto their questions candidly — direct transfers, adaptations, and habits that mislead; (3) learn the field's famous failure modes; (4) contribute in the field's own genre, bringing your quantitative edge as seasoning, not as the dish.",
      type: "definition", subject: "data-science" },
    { front: "Gibbs reflective cycle (1988)",
      back: "The six-stage reflection instrument, in order: Description (observable fact only), Feelings, Evaluation (what went well and badly), Analysis (why — where the learning occurs), Conclusion, Action plan (with a verb, a date and a trigger). Run briefly after each assessed piece of work.",
      type: "definition", subject: "data-science" },
    { front: "Credit-weight neglect",
      back: "The failure pattern in which a small-credit module loses every weekly priority contest — each deferral locally rational because each task is tiny — until its assessments arrive together. The fix is structural: a pre-allocated weekly slot sized to the credit weight (roughly 5–7 hours for 5–7.5 ECTS), defended by a rule limiting cannibalisation and requiring repayment.",
      type: "definition", subject: "data-science" }
  ],
  questions: [
    { q: "A decision matrix uses weights 0.4 (career), 0.3 (interest), 0.2 (workload fit) and 0.1 (timetable). An option scores 5, 3, 4 and 2 on those criteria. Its weighted total is:",
      choices: ["3.5", "3.75", "3.9", "4.1"],
      answer: 2,
      explain: "Multiply each score by its weight and add: \\(0.4\\times5=2.0\\); \\(0.3\\times3=0.9\\); \\(0.2\\times4=0.8\\); \\(0.1\\times2=0.2\\). Sum: \\(2.0+0.9+0.8+0.2=3.9\\). The weights sum to \\(0.4+0.3+0.2+0.1=1.0\\), so the total sits on the same 1–5 scale as the raw scores and is comparable across options.",
      subject: "data-science" },
    { q: "Which of the following is NOT one of the I-Explore option families?",
      choices: ["Imperial Horizons modules on liberal and societal themes", "Business for Professional Engineers and Scientists (BPES) modules", "STEMM modules taught by other departments", "Additional Business School Year 3 electives"],
      answer: 3,
      explain: "The three families are Horizons, BPES and STEMM modules from other departments. An extra Business School elective would defeat the point of the requirement — I-Explore exists precisely to take one for-credit module from outside the home department, integrated into the degree.",
      subject: "data-science" },
    { q: "According to the four-step transfer protocol, the FINAL step when working in an unfamiliar discipline is to:",
      choices: ["Map your toolkit onto the field's questions", "Contribute in the destination field's own genre and standard of argument", "Learn the field's famous failure modes", "Learn the field's core questions and standards of evidence"],
      answer: 1,
      explain: "The order is: learn the field's questions and evidence standards; map your toolkit onto them candidly; learn the local failure modes; and finally contribute in the field's genre — an essay where essays are the currency, a lab report where reports are — bringing the quantitative edge as seasoning, not as the dish. The examiner assesses their discipline's outcomes, not your home degree's.",
      subject: "data-science" },
    { q: "In the Gibbs reflective cycle, which stage follows Analysis?",
      choices: ["Evaluation", "Action plan", "Conclusion", "Feelings"],
      answer: 2,
      explain: "The six stages run: Description, Feelings, Evaluation, Analysis, Conclusion, Action plan. Analysis explains why things went as they did — the stage where the real learning occurs — and feeds the Conclusion (what you now know), before the cycle closes with a dated, specific Action plan. Evaluation and Feelings come earlier in the cycle.",
      subject: "data-science" },
    { q: "In the page's worked matrix, options A and C tie at 3.95. The student raises the career weight from 0.30 to 0.35 and lowers interest from 0.25 to 0.20; C moves to 4.05 while A stays at 3.95. What has the stress test established?",
      choices: ["The matrix was built incorrectly, since totals should not change", "Option C is objectively the better module", "The choice between A and C turns on how much career relevance is worth to the student", "The tie means both options should be ranked equally in the selection process"],
      answer: 2,
      explain: "A ranking that flips (or a tie that breaks) under a defensible reweighting shows the decision is genuinely close and names what it turns on — here, the career/interest margin, stated in numbers. That is the matrix doing its actual job: not making the decision, but forcing the criteria into the open. It does not prove C objectively better, and ranked-choice allocation still requires an honest strict ordering of preferences.",
      subject: "data-science" }
  ]
};
