/* module-fc-functions-graphs.js — lesson registry, flashcards and question bank
   for the "Functions and graphs" support module.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["fc-functions-graphs"] = {
  lessons: [
    { id: "fc-functions-graphs-main",
      title: "Functions and graphs",
      url: "content/foundation-companion/functions-graphs.html",
      type: "reinforcement", estMinutes: 50, difficulty: "foundation",
      required: [],
      recommended: [],
      appliesTopics: ["functions-graphs"],
      domains: ["mathematics"],
      stretch: false,
      summary: "Function notation, domain and range, composition and inverses, graph transformations and the four core families, bridged into demand curves, payoff diagrams and loss functions." }
  ],
  flashcards: [
    { front: "Function — definition",
      back: "A rule assigning to each input in its domain exactly one output. Same input in, same output out, every time; the graph is the set of all points \\((x, f(x))\\), which is why a vertical line can cross it at most once.",
      type: "definition", subject: "mathematics" },
    { front: "Domain vs range — distinction",
      back: "Domain: the set of inputs the function accepts (exclude vanishing denominators, negative even roots, and meaningless applied values). Range: the set of outputs actually produced. State the domain before computing anything.",
      type: "definition", subject: "mathematics" },
    { front: "Composition of functions — formula and order",
      back: "\\((f \\circ g)(x) = f(g(x))\\): apply \\(g\\) first, then \\(f\\), working from the inside out. In general \\(f(g(x)) \\neq g(f(x))\\).",
      type: "formula", subject: "mathematics" },
    { front: "Inverse function — existence condition and meaning",
      back: "Exists only when \\(f\\) is one-to-one (no two inputs share an output). Then \\(f^{-1}(y) = x\\) exactly when \\(f(x) = y\\), so \\(f^{-1}(f(x)) = x\\), and the graph of \\(f^{-1}\\) is the graph of \\(f\\) reflected in \\(y = x\\). Note \\(f^{-1} \\neq 1/f\\).",
      type: "definition", subject: "mathematics" },
    { front: "Vertex form of a quadratic — formula",
      back: "\\(y = a(x - h)^2 + k\\), vertex at \\((h, k)\\); opens upwards if \\(a > 0\\) (vertex is a minimum), downwards if \\(a < 0\\) (vertex is a maximum). Axis of symmetry: \\(x = h\\). For \\(ax^2 + bx + c\\), the vertex sits at \\(x = -b/(2a)\\).",
      type: "formula", subject: "mathematics" },
    { front: "Graph transformations of \\(y = f(x)\\) — summary",
      back: "\\(f(x) + c\\): up \\(c\\). \\(f(x - c)\\): right \\(c\\) (inside acts in reverse). \\(a f(x)\\): vertical stretch by \\(|a|\\), reflected in the \\(x\\)-axis if \\(a < 0\\). \\(f(bx)\\), \\(b > 1\\): horizontal compression by factor \\(b\\). \\(f(-x)\\): reflection in the \\(y\\)-axis.",
      type: "formula", subject: "mathematics" },
    { front: "Inverse demand function — definition",
      back: "Demand \\(Q = D(p)\\) rearranged to give price as a function of quantity, \\(p = D^{-1}(Q)\\). It is what economists actually plot, since price sits on the vertical axis — so the drawn demand curve is an inverse function.",
      type: "definition", subject: "mathematics" },
    { front: "Straight line — gradient and intercept formula",
      back: "\\(y = mx + c\\), with gradient \\(m = \\dfrac{\\Delta y}{\\Delta x}\\) between any two points on the line and intercept \\(c = \\) the value of \\(y\\) at \\(x = 0\\). Constant differences per unit step in a table signal the linear family; constant ratios signal the exponential family.",
      type: "formula", subject: "mathematics" }
  ],
  questions: [
    { q: "If \\(f(x) = 5x - 7\\), then \\(f(3)\\) equals:",
      choices: ["8", "22", "\\(-8\\)", "15"],
      answer: 0,
      explain: "Substitute 3 into the input slot: \\(f(3) = 5 \\times 3 - 7 = 15 - 7 = 8\\). The distractor 22 comes from adding 7 instead of subtracting; 15 stops after the multiplication and forgets the \\(-7\\) altogether.",
      subject: "mathematics" },
    { q: "The domain of \\(f(x) = \\sqrt{2x - 10}\\) is:",
      choices: ["\\(x \\geq 5\\)", "\\(x > 5\\)", "\\(x \\geq 10\\)", "\\(x \\leq 5\\)"],
      answer: 0,
      explain: "An even root requires a non-negative argument: \\(2x - 10 \\geq 0\\). Add 10 to both sides: \\(2x \\geq 10\\). Divide both sides by 2: \\(x \\geq 5\\). Equality is allowed because \\(\\sqrt{0} = 0\\) is defined, which rules out the strict inequality \\(x > 5\\).",
      subject: "mathematics" },
    { q: "Let \\(f(x) = x + 3\\) and \\(g(x) = 2x\\). Then \\(f(g(4))\\) equals:",
      choices: ["11", "14", "8", "24"],
      answer: 0,
      explain: "Inside out: \\(g(4) = 2 \\times 4 = 8\\) first, then \\(f(8) = 8 + 3 = 11\\). The distractor 14 is the opposite order, \\(g(f(4)) = g(7) = 14\\) — composition does not commute; 8 stops after the inner function.",
      subject: "mathematics" },
    { q: "The inverse of \\(f(x) = \\dfrac{x - 2}{5}\\) is:",
      choices: ["\\(f^{-1}(x) = 5x + 2\\)", "\\(f^{-1}(x) = 5x - 2\\)", "\\(f^{-1}(x) = \\dfrac{x + 2}{5}\\)", "\\(f^{-1}(x) = \\dfrac{5}{x - 2}\\)"],
      answer: 0,
      explain: "Write \\(y = (x-2)/5\\) and rearrange for \\(x\\): multiply both sides by 5 to get \\(5y = x - 2\\), then add 2 to both sides to get \\(x = 5y + 2\\). So \\(f^{-1}(x) = 5x + 2\\). Round-trip check: \\(f(12) = 10/5 = 2\\) and \\(5 \\times 2 + 2 = 12\\). The last distractor reads the \\(-1\\) superscript as a reciprocal, which it is not.",
      subject: "mathematics" },
    { q: "The vertex of \\(y = (x - 1)^2 - 4\\) is at:",
      choices: ["\\((1, -4)\\)", "\\((-1, -4)\\)", "\\((1, 4)\\)", "\\((-1, 4)\\)"],
      answer: 0,
      explain: "Compare with vertex form \\(y = a(x-h)^2 + k\\): here \\(h = 1\\) and \\(k = -4\\), so the vertex is \\((1, -4)\\) — the inside \\((x-1)\\) shifts right 1 (reverse of the written sign) and the outside \\(-4\\) shifts down 4 (as written). Audit: at \\(x = 1\\) the squared term vanishes and \\(y = -4\\); the \\(x\\)-intercepts \\((3-1)^2 - 4 = 0\\) and \\((-1-1)^2 - 4 = 0\\) sit symmetrically about \\(x = 1\\).",
      subject: "mathematics" }
  ]
};
