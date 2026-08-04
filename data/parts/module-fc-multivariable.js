/* module-fc-multivariable.js — lesson registry, flashcards and question bank
   for the "Multivariable calculus and partial derivatives" support lesson.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["fc-multivariable"] = {
  lessons: [
    { id: "fc-multivariable-main",
      title: "Multivariable calculus and partial derivatives",
      url: "content/foundation-companion/multivariable.html",
      type: "reinforcement", estMinutes: 50, difficulty: "foundation",
      required: [{ topic: "differentiation", level: 3 }],
      recommended: [],
      appliesTopics: ["multivariable-calculus", "partial-derivatives"],
      domains: ["mathematics", "economics"],
      stretch: false,
      summary: "Compute partial derivatives and cross-partials, assemble gradients, differentiate along paths with the multivariable chain rule, and classify stationary points with the Hessian determinant test — through marginal products, indifference curves and gradient descent." }
  ],
  flashcards: [
    { front: "Partial derivative — definition",
      back: "For \\(f(x,y)\\), \\(f_x(a,b)=\\lim_{h\\to 0}\\frac{f(a+h,b)-f(a,b)}{h}\\): the ordinary derivative of \\(f\\) in \\(x\\) with \\(y\\) frozen at \\(b\\). Mechanically: treat every other variable as a constant and apply the one-variable rules. It is the mathematical form of ceteris paribus.",
      type: "definition", subject: "mathematics" },
    { front: "Gradient — definition (and its two geometric properties)",
      back: "\\(\\nabla f = (f_x, f_y)\\), the vector of first partials. Where non-zero it points in the direction of steepest ascent with rate \\(\\lVert\\nabla f\\rVert\\), and it is perpendicular to the level curve through the point — walking along a contour gains no height, so the fastest way up is at right angles to it.",
      type: "definition", subject: "mathematics" },
    { front: "Multivariable chain rule — formula",
      back: "If \\(z=f(x,y)\\) with \\(x=x(t)\\), \\(y=y(t)\\): \\(\\frac{dz}{dt}=f_x\\,x'(t)+f_y\\,y'(t)\\). One summand per path from \\(t\\) to \\(z\\) in the dependency diagram; dropping a route is the missing-chain-factor error. Verify by substituting the path in and differentiating directly.",
      type: "formula", subject: "mathematics" },
    { front: "Young's theorem (equality of cross-partials) — statement",
      back: "If the second partials of \\(f\\) are continuous, then \\(f_{xy}=f_{yx}\\): the order of differentiation does not matter. Computing the cross-partial by both routes is a free audit of your first partials — a mismatch means a slip upstream.",
      type: "definition", subject: "mathematics" },
    { front: "Second-order conditions for two variables — formula",
      back: "At a stationary point (\\(f_x=f_y=0\\)) form \\(D=f_{xx}f_{yy}-(f_{xy})^2\\). \\(D>0\\) with \\(f_{xx}>0\\): local minimum; \\(D>0\\) with \\(f_{xx}<0\\): local maximum; \\(D<0\\): saddle; \\(D=0\\): test silent. Checking \\(f_{xx}\\) and \\(f_{yy}\\) alone is not enough — the cross-partial detects diagonal behaviour.",
      type: "formula", subject: "mathematics" },
    { front: "Level curve — definition (and where economics uses it)",
      back: "The set \\(\\{(x,y): f(x,y)=c\\}\\) — a contour line of the surface \\(z=f(x,y)\\). Indifference curves are level curves of utility; isoquants are level curves of a production function. The gradient is perpendicular to the level curve through each point.",
      type: "definition", subject: "mathematics" },
    { front: "Marginal product — definition (and diminishing returns as a sign)",
      back: "\\(MP_K=\\partial Q/\\partial K\\): extra output from one more unit of capital, labour held fixed. Diminishing marginal returns is \\(Q_{KK}<0\\); inputs are complements when the cross-partial \\(Q_{KL}>0\\) (more labour raises the marginal product of capital). For Cobb–Douglas with exponents summing to 1, \\(K\\cdot MP_K+L\\cdot MP_L=Q\\) (Euler's identity).",
      type: "definition", subject: "economics" },
    { front: "Directional derivative — formula",
      back: "For a unit vector \\(\\mathbf{u}=(u_1,u_2)\\): \\(D_{\\mathbf{u}}f=\\nabla f\\cdot\\mathbf{u}=f_x u_1+f_y u_2\\). It is maximised when \\(\\mathbf{u}\\) points along \\(\\nabla f\\) (value \\(\\lVert\\nabla f\\rVert\\)), zero along the level curve, and most negative along \\(-\\nabla f\\) — the direction gradient descent steps in.",
      type: "formula", subject: "mathematics" }
  ],
  questions: [
    { q: "For \\(f(x,y)=x^3y^2\\), find \\(f_y(2,1)\\).",
      choices: ["16", "12", "8", "24"],
      answer: 0,
      explain: "Freeze \\(x\\) and differentiate in \\(y\\) with the power rule: \\(f_y=2x^3y\\). At \\((2,1)\\): \\(2\\times 2^3\\times 1=2\\times 8=16\\). The distractor \\(12\\) is \\(f_x(2,1)=3x^2y^2=3\\times 4\\times 1=12\\) — the partial taken with respect to the wrong variable; \\(8\\) is \\(x^3\\) with the factor 2 forgotten; \\(24\\) multiplies \\(f_x\\) by \\(2\\) for no rule-based reason.",
      subject: "mathematics" },
    { q: "At a stationary point you compute \\(f_{xx}=2\\), \\(f_{yy}=-2\\) and \\(f_{xy}=0\\). Classify the point.",
      choices: ["Saddle point", "Local minimum", "Local maximum", "The test is inconclusive"],
      answer: 0,
      explain: "Form the determinant: \\(D=f_{xx}f_{yy}-(f_{xy})^2=2\\times(-2)-0^2=-4<0\\), so the point is a saddle — the surface curves up in one axis direction (\\(f_{xx}=2>0\\)) and down in the other (\\(f_{yy}=-2<0\\)), like the surface \\(f=x^2-y^2\\) at the origin. The test is inconclusive only when \\(D=0\\); here it speaks plainly.",
      subject: "mathematics" },
    { q: "Let \\(z=xy^2\\) with \\(x(t)=t^2\\) and \\(y(t)=3t\\). Find \\(dz/dt\\) at \\(t=1\\).",
      choices: ["36", "18", "27", "12"],
      answer: 0,
      explain: "Partials: \\(z_x=y^2\\), \\(z_y=2xy\\); path derivatives: \\(x'(t)=2t\\), \\(y'(t)=3\\). At \\(t=1\\): \\(x=1\\), \\(y=3\\), so \\(z_x=9\\), \\(z_y=2\\times1\\times3=6\\). One term per route: \\(dz/dt=z_x x'+z_y y'=9\\times 2+6\\times 3=18+18=36\\). Check by substitution: \\(z(t)=t^2(3t)^2=9t^4\\), so \\(z'(t)=36t^3\\) and \\(z'(1)=36\\). Answering \\(18\\) keeps only one of the two chain-rule routes — the missing-chain-factor error.",
      subject: "mathematics" },
    { q: "A firm's production function is \\(Q=8K^{3/4}L^{1/4}\\). Find the marginal product of capital at \\(K=16\\), \\(L=81\\).",
      choices: ["9", "6", "12", "3"],
      answer: 0,
      explain: "Freeze \\(L\\) and apply the power rule in \\(K\\): \\(MP_K=8\\times\\tfrac34 K^{-1/4}L^{1/4}=6K^{-1/4}L^{1/4}\\). At \\((16,81)\\): \\(K^{-1/4}=1/16^{1/4}=1/2\\) and \\(L^{1/4}=81^{1/4}=3\\), so \\(MP_K=6\\times\\tfrac12\\times 3=9\\). The distractor \\(6\\) forgets to evaluate the powers; \\(12\\) drops the exponent factor \\(\\tfrac34\\) (using \\(8\\) instead of \\(6\\) gives \\(8\\times\\tfrac12\\times3=12\\)); \\(3\\) is \\(L^{1/4}\\) alone.",
      subject: "economics" },
    { q: "Find the gradient of \\(f(x,y)=x^2+xy+y^2\\) at the point \\((1,2)\\).",
      choices: ["\\((4,5)\\)", "\\((2,4)\\)", "\\((5,4)\\)", "\\((4,4)\\)"],
      answer: 0,
      explain: "Partials: \\(f_x=2x+y\\) (freeze \\(y\\); the \\(y^2\\) term contributes nothing) and \\(f_y=x+2y\\). At \\((1,2)\\): \\(f_x=2\\times1+2=4\\) and \\(f_y=1+2\\times2=5\\), so \\(\\nabla f(1,2)=(4,5)\\). The distractor \\((2,4)\\) drops the cross-term \\(xy\\) from both partials; \\((5,4)\\) swaps the two components — a notation misread of which slot is which; \\((4,4)\\) uses \\(f_y=x+2y\\) with \\(y=1.5\\) or a plain arithmetic slip.",
      subject: "mathematics" }
  ]
};
