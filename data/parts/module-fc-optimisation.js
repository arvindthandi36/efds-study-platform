/* module-fc-optimisation.js — lesson registry, flashcards and question bank
   for the "Optimisation, unconstrained and constrained" reinforcement lesson.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["fc-optimisation"] = {
  lessons: [
    { id: "fc-optimisation-main",
      title: "Optimisation, unconstrained and constrained",
      url: "content/foundation-companion/optimisation.html",
      type: "reinforcement", estMinutes: 50, difficulty: "foundation",
      required: [{ topic: "optimisation", level: 1 }],
      recommended: [],
      appliesTopics: ["optimisation", "constrained-optimisation"],
      domains: ["mathematics", "economics", "finance"],
      stretch: false,
      summary: "Extend the one-variable optimisation routine to multivariable stationary points classified with the Hessian, then solve constrained problems with Lagrange multipliers — consumer choice, cost minimisation and minimum-variance portfolio weights, with the multiplier read as a shadow price." }
  ],
  flashcards: [
    { front: "Stationary point of \\(f(x,y)\\) — definition",
      back: "A point where all partial derivatives vanish at once: \\(\\nabla f = \\mathbf{0}\\), i.e. \\(f_x = 0\\) and \\(f_y = 0\\). Interior local extrema of a differentiable function can occur only at stationary points — but a stationary point can also be a saddle: flat in every direction, maximum along one slice, minimum along another.",
      type: "definition", subject: "mathematics" },
    { front: "Hessian (second-order) test for two variables — formula",
      back: "At a stationary point compute \\(D = f_{xx}f_{yy} - f_{xy}^2\\). If \\(D>0\\) and \\(f_{xx}>0\\): local minimum. If \\(D>0\\) and \\(f_{xx}<0\\): local maximum. If \\(D<0\\): saddle point. If \\(D=0\\): inconclusive — inspect directly. The \\(f_{xy}^2\\) term catches the diagonal directions that per-variable checks miss.",
      type: "formula", subject: "mathematics" },
    { front: "Lagrangian for maximising \\(f\\) subject to \\(g = c\\) — formula",
      back: "\\(\\mathcal{L}(x,y,\\lambda) = f(x,y) - \\lambda\\,(g(x,y) - c)\\). First-order conditions: \\(f_x = \\lambda g_x\\), \\(f_y = \\lambda g_y\\), \\(g = c\\). Practical tactic: divide the first condition by the second to eliminate \\(\\lambda\\), then combine the resulting ratio with the constraint.",
      type: "formula", subject: "mathematics" },
    { front: "Geometric meaning of \\(\\nabla f = \\lambda \\nabla g\\) — definition",
      back: "At a constrained optimum the constraint curve is tangent to a contour of the objective: while the constraint still cuts across contours you can still improve, so at the best point the two curves touch and their gradients are parallel — one is \\(\\lambda\\) times the other. Requires \\(\\nabla g \\neq \\mathbf{0}\\) at the solution.",
      type: "definition", subject: "mathematics" },
    { front: "Shadow price (envelope interpretation of \\(\\lambda\\)) — definition",
      back: "Writing \\(f^*(c)\\) for the optimal value as a function of the constraint constant, \\(\\lambda = df^*/dc\\): the rate at which the achievable optimum improves per unit relaxation of the constraint. In consumer choice \\(\\lambda\\) is the marginal utility of income; in cost minimisation subject to an output target it is marginal cost.",
      type: "definition", subject: "economics" },
    { front: "Consumer-choice tangency condition — formula",
      back: "At an interior optimum of \\(\\max U(x,y)\\) subject to \\(p_x x + p_y y = m\\): \\(MRS = \\frac{MU_x}{MU_y} = \\frac{p_x}{p_y}\\), equivalently \\(\\frac{MU_x}{p_x} = \\frac{MU_y}{p_y} = \\lambda\\) — the last pound spent on each good buys the same marginal utility; otherwise shifting a pound towards the better ratio would raise utility.",
      type: "formula", subject: "economics" },
    { front: "Saddle point — definition (and the per-variable trap)",
      back: "A stationary point that is a maximum along some directions and a minimum along others; the Hessian test gives \\(D < 0\\). Warning: \\(f_{xx}>0\\) and \\(f_{yy}>0\\) do NOT imply a minimum — \\(f = x^2 + 3xy + y^2\\) has both positive at the origin yet \\(D = 4 - 9 = -5 < 0\\), and along \\(y = -x\\) the function falls as \\(-x^2\\).",
      type: "definition", subject: "mathematics" }
  ],
  questions: [
    { q: "Classify the stationary point of \\(f(x,y) = x^2 + xy + y^2\\) at the origin.",
      choices: ["Local minimum", "Saddle point", "Local maximum", "The Hessian test is inconclusive"],
      answer: 0,
      explain: "Second partials: \\(f_{xx} = 2\\), \\(f_{yy} = 2\\), \\(f_{xy} = 1\\). Discriminant: \\(D = f_{xx}f_{yy} - f_{xy}^2 = (2)(2) - 1^2 = 4 - 1 = 3 > 0\\), and \\(f_{xx} = 2 > 0\\), so the origin is a local minimum (in fact global: \\(f = (x + y/2)^2 + 3y^2/4 \\ge 0\\)). A saddle would need \\(D < 0\\) — compare \\(x^2 + 3xy + y^2\\), where \\(D = 4 - 9 = -5\\); the size of the cross-partial decides. Inconclusive would need \\(D = 0\\).",
      subject: "mathematics" },
    { q: "Maximise \\(f(x,y) = xy\\) subject to \\(2x + y = 12\\) (with \\(x, y \\ge 0\\)). What is the maximum value?",
      choices: ["18", "16", "36", "12"],
      answer: 0,
      explain: "Lagrange conditions: \\(y = 2\\lambda\\) and \\(x = \\lambda\\), so \\(y = 2x\\). Constraint: \\(2x + 2x = 4x = 12\\), so \\(x = 3\\), \\(y = 6\\), and \\(f = 3 \\times 6 = 18\\) (with \\(\\lambda = 3\\)). Substitution confirms it: \\(f = x(12 - 2x)\\), \\(f' = 12 - 4x = 0\\) at \\(x = 3\\), \\(f'' = -4 < 0\\). The distractors: \\(16\\) comes from imposing \\(x = y\\) instead of the tangency condition (\\(x = y = 4\\) is feasible, since \\(2(4)+4=12\\), but suboptimal); \\(36\\) from misreading the constraint as \\(x + y = 12\\) and splitting equally; \\(12\\) is the constraint constant, not the objective value.",
      subject: "mathematics" },
    { q: "A consumer with utility \\(U(x,y) = xy\\) faces prices \\(p_x = 4\\), \\(p_y = 1\\) and income \\(m = 80\\). How much \\(y\\) does she buy at the optimum?",
      choices: ["40", "10", "80", "16"],
      answer: 0,
      explain: "FOCs: \\(MU_x = y = 4\\lambda\\) and \\(MU_y = x = \\lambda\\), so \\(y = 4x\\). Budget: \\(4x + y = 4x + 4x = 8x = 80\\), so \\(x = 10\\) and \\(y = 40\\), with \\(\\lambda = x = 10\\) (cross-check: \\(y/4 = 40/4 = 10\\)). Equivalently, with \\(U = xy\\) the consumer splits expenditure equally: \\(40\\) pounds buys \\(x = 40/4 = 10\\), and \\(40\\) pounds buys \\(y = 40/1 = 40\\). The distractors: \\(10\\) is \\(x^*\\), not \\(y^*\\); \\(80\\) is what \\(y\\) would be if all income went on \\(y\\); \\(16\\) comes from imposing equal quantities \\(x = y\\) (\\(5x = 80\\)) instead of the tangency condition.",
      subject: "economics" },
    { q: "A firm minimises cost subject to producing \\(q = 50\\) units, and the Lagrange multiplier at the solution is \\(\\lambda = 4\\) (costs in pounds). What does \\(\\lambda = 4\\) mean?",
      choices: ["Raising the output target to 51 units would raise the minimum cost by about \u00a34", "The minimum cost of producing 50 units is \u00a34", "Each unit of every input costs \u00a34 at the optimum", "The firm's profit falls by \u00a34 in total because of the constraint"],
      answer: 0,
      explain: "The envelope interpretation: \\(\\lambda = dC^*/dq\\), the derivative of the optimal-value function with respect to the constraint constant — here, marginal cost at \\(q = 50\\). It is a rate at the margin: a one-unit relaxation (or tightening) changes the optimum by approximately \\(\\lambda\\). It is not the optimal cost itself, not an input price, and not a total profit effect — those confuse the multiplier with other objects in the problem.",
      subject: "economics" },
    { q: "Two uncorrelated assets have return variances \\(\\sigma_1^2 = 0.02\\) and \\(\\sigma_2^2 = 0.06\\). What weight on asset 1 minimises portfolio variance \\(V(w) = 0.02\\,w^2 + 0.06\\,(1-w)^2\\)?",
      choices: ["0.75", "0.25", "0.50", "0.33"],
      answer: 0,
      explain: "Differentiate with the chain rule: \\(V'(w) = 0.04\\,w - 0.12\\,(1-w) = 0.16\\,w - 0.12\\), which vanishes at \\(w = 0.12/0.16 = 0.75\\); \\(V''(w) = 0.16 > 0\\) confirms a minimum. Equivalently \\(w^* = \\frac{\\sigma_2^2}{\\sigma_1^2 + \\sigma_2^2} = \\frac{0.06}{0.08} = 0.75\\): the safer asset (smaller variance) gets the larger weight. The distractors: \\(0.25\\) inverts the ratio and overweights the riskier asset; \\(0.50\\) is the naive equal split, which ignores the variances entirely; \\(0.33\\) is the variance ratio \\(0.02/0.06\\), a different quantity.",
      subject: "finance" }
  ]
};
