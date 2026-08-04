/* module-y2-macroeconomics-2.js — lesson registry, flashcards and question bank
   for the "Macroeconomics 2" module overview page (growth, intertemporal choice
   and macro policy). Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y2-macroeconomics-2"] = {
  lessons: [
    { id: "y2-macroeconomics-2-overview",
      title: "Macroeconomics 2 — module overview & core lessons",
      url: "content/year-2/macroeconomics-2.html",
      type: "reinforcement", estMinutes: 60, difficulty: "intermediate",
      required: [{ topic: "differentiation", level: 3 }],
      recommended: [],
      appliesTopics: [],
      domains: ["economics", "mathematics"],
      stretch: false,
      summary: "Overview and core mini-lessons for Macroeconomics 2: the Solow model and its steady state, the two-period Euler equation with Ricardian equivalence, and growth accounting, with verified worked examples and a convergence case study." }
  ],
  flashcards: [
    { front: "Solow steady state — formula (Cobb–Douglas, per effective worker)",
      back: "\\(k^* = \\left(\\dfrac{s}{n+g+\\delta}\\right)^{\\frac{1}{1-\\alpha}}\\) and \\(y^* = (k^*)^{\\alpha}\\), from setting \\(\\dot{k} = s k^{\\alpha} - (n+g+\\delta)k = 0\\). In steady state, income per person grows at \\(g\\) alone.",
      type: "formula", subject: "economics" },
    { front: "Break-even investment",
      back: "\\((n + g + \\delta)\\,k\\): the investment per effective worker needed to hold \\(k\\) constant against depreciation (\\(\\delta\\)), population growth (\\(n\\)) and technological progress (\\(g\\)). Capital deepens only when actual investment \\(s k^{\\alpha}\\) exceeds it.",
      type: "definition", subject: "economics" },
    { front: "Golden-rule saving rate (Cobb–Douglas) — formula",
      back: "\\(s_{gold} = \\alpha\\): steady-state consumption \\(c^* = (1-s)(k^*)^{\\alpha}\\) is maximised when the saving rate equals capital's output elasticity. Saving beyond it is dynamically inefficient — more capital, less consumption for ever.",
      type: "formula", subject: "economics" },
    { front: "Growth accounting / Solow residual — formula",
      back: "\\(g_A = g_Y - \\alpha g_K - (1-\\alpha) g_L\\), with \\(\\alpha\\) = capital's income share under competition. The residual measures TFP growth — and absorbs every input-measurement error, so read it as unexplained growth, not pure technology.",
      type: "formula", subject: "economics" },
    { front: "Euler equation (log utility, two periods) — formula",
      back: "\\(\\dfrac{c_2}{c_1} = \\beta(1+r)\\) (general form \\(u'(c_1) = \\beta(1+r)u'(c_2)\\)). Consumption rises over time iff \\(\\beta(1+r) > 1\\): the interest reward for patience versus the discount on the future.",
      type: "formula", subject: "economics" },
    { front: "Ricardian equivalence",
      back: "Given a path of government spending, financing it by debt now versus taxes now leaves consumption unchanged: households see that today's debt is tomorrow's taxes, so lifetime wealth is unaffected and the tax cut is saved. Requires lump-sum taxes, no borrowing constraints, and households who internalise future liabilities.",
      type: "definition", subject: "economics" },
    { front: "Time inconsistency (monetary policy)",
      back: "A policy optimal to announce but not optimal to execute once agents have acted on the announcement — e.g. promising low inflation, then inflating to exploit fixed expectations. Rational agents anticipate this, yielding an inflation bias; rules, delegation and independence are the institutional fixes.",
      type: "definition", subject: "economics" },
    { front: "Rule of 70 — formula",
      back: "Doubling time \\(\\approx \\dfrac{70}{\\text{growth rate in \\%}}\\) (from \\(\\ln 2 \\approx 0.693\\)). At 2% growth, income per person doubles roughly every 35 years — the arithmetic behind why small growth differences dominate everything else in the long run.",
      type: "formula", subject: "economics" }
  ],
  questions: [
    { q: "A Solow economy has \\(y = k^{0.5}\\), saving rate 0.2 and \\(n + g + \\delta = 0.1\\). Steady-state output per effective worker is:",
      choices: ["1", "2", "4", "8"],
      answer: 1,
      explain: "Steady state: \\(0.2\\,(k^*)^{0.5} = 0.1\\,k^*\\). Dividing both sides by \\((k^*)^{0.5}\\) gives \\((k^*)^{0.5} = 2\\), so \\(k^* = 4\\) and \\(y^* = \\sqrt{4} = 2\\). (4 is the capital stock, not output — a common misread.)",
      subject: "economics" },
    { q: "In the Solow model, a permanent rise in the saving rate:",
      choices: ["Raises the long-run growth rate of income per person", "Raises the level of the long-run income path but not its growth rate", "Lowers steady-state income by crowding out consumption", "Has no effect of any kind"],
      answer: 1,
      explain: "Higher \\(s\\) lifts investment above break-even, so capital and output grow faster during the transition — but diminishing returns close the gap at a new, higher steady state where per-capita growth is again \\(g\\), the rate of technological progress. Saving buys a level effect; only technology moves long-run growth.",
      subject: "economics" },
    { q: "A household has log utility with \\(\\beta = 0.8\\) and faces an interest rate of 25%. The Euler equation implies \\(c_2/c_1\\) equals:",
      choices: ["0.64", "0.8", "1.0", "1.25"],
      answer: 2,
      explain: "\\(c_2/c_1 = \\beta(1+r) = 0.8 \\times 1.25 = 1.0\\): a perfectly flat consumption path, because the interest reward for waiting exactly offsets impatience. 0.8 ignores the interest rate; 1.25 ignores the discount factor; 0.64 multiplies \\(\\beta\\) by itself.",
      subject: "economics" },
    { q: "Output grows at 4%, capital at 6% and labour at 1.5%, with capital share \\(\\alpha = 1/3\\). TFP growth (the Solow residual) is:",
      choices: ["0.5%", "1.0%", "1.5%", "2.5%"],
      answer: 1,
      explain: "\\(g_A = g_Y - \\alpha g_K - (1-\\alpha)g_L = 4 - \\tfrac{1}{3}\\times 6 - \\tfrac{2}{3}\\times 1.5 = 4 - 2 - 1 = 1\\%\\). Capital contributes 2 points and labour 1 point of the 4% measured growth; the remaining 1 point is unexplained by input accumulation.",
      subject: "economics" },
    { q: "Which condition, when it fails, most directly breaks the Ricardian equivalence result?",
      choices: ["Prices are sticky in the short run", "Households can freely borrow and save against lifetime income", "The central bank targets inflation", "Exports exceed imports"],
      answer: 1,
      explain: "Equivalence requires households to smooth consumption against lifetime wealth, which needs access to credit. Hand-to-mouth households who cannot borrow spend much of a debt-financed tax cut, so the private-saving offset is partial and fiscal timing has real effects. The other options are features of real economies but do not bear on the tax-timing logic.",
      subject: "economics" }
  ]
};
