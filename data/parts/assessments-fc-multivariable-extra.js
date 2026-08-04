/* assessments-fc-multivariable-extra.js — second timed problem set and
   cumulative module test for the "Multivariable calculus and partial
   derivatives" module (Stage A depth upgrade). Distinct in every question
   from ps-multivariable-1. All arithmetic verified with python3.
   Concatenated into the assessments aggregate by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.problemSets.push({
  id: "ps-fc-multivariable-timed-2",
  title: "Multivariable calculus — timed problem set 2 (exam standard)",
  moduleId: "fc-multivariable",
  subject: "mathematics",
  level: "exam",
  required: [
    { topic: "multivariable-calculus", level: 2 },
    { topic: "differentiation", level: 3 }
  ],
  estMinutes: 60,
  marks: 40,
  difficulty: "advanced",
  brief: "<p>Five exam-standard questions, 40 marks, 60 minutes, attempted in one sitting under timed conditions. The set spans the whole module at full stretch: product-and-chain-rule partials of \\(x e^{xy}\\) with a cross-partial audit, a Cobb\u2013Douglas technology read through the total differential with an honest error assessment, gradient geometry including the directions of zero change, the general two-intermediate-variable chain rule verified by substitution, and a two-market monopolist solved end to end. It sits above <em>ps-multivariable-1</em>: attempt that set first if the module is fresh. Exact values are expected unless a decimal is requested. The usual 70/60/50/40 practice bands apply as a self-assessment guide only — they are practice conventions for this platform, not Imperial grade boundaries.</p>",
  questionsHtml: "<ol>" +
    "<li><strong>Partials with structure (8 marks).</strong> Let \\(f(x,y)=x\\,e^{xy}\\).<br>(a) Find \\(f_x\\) and \\(f_y\\), naming each rule you use. <em>[3]</em><br>(b) Find \\(f_{xx}\\), \\(f_{yy}\\), \\(f_{xy}\\) and \\(f_{yx}\\), and confirm that the two cross-partials agree. <em>[3]</em><br>(c) Evaluate \\(\\nabla f(1,0)\\) and state the steepest-ascent rate at \\((1,0)\\). <em>[2]</em></li>" +
    "<li><strong>Total differential and its error (8 marks).</strong> A firm's output is \\(Q(K,L)=40K^{1/4}L^{3/4}\\), currently at \\(K=16\\), \\(L=81\\).<br>(a) Compute \\(Q(16,81)\\). <em>[2]</em><br>(b) Find the marginal products \\(Q_K\\) and \\(Q_L\\) at this point. <em>[3]</em><br>(c) Use the total differential to estimate the change in output when \\(K\\) rises to \\(16.5\\) and \\(L\\) falls to \\(80\\); then compute the exact change to 4 decimal places and comment on the size and source of the approximation error. <em>[2]</em><br>(d) Verify Euler's identity \\(K\\,Q_K+L\\,Q_L=Q\\) at this point and connect it to the exponents. <em>[1]</em></li>" +
    "<li><strong>Gradient geometry (8 marks).</strong> Let \\(f(x,y)=x^2-xy+y^3\\) and consider the point \\(P=(2,1)\\).<br>(a) Find \\(\\nabla f(P)\\). <em>[2]</em><br>(b) Find the directional derivative of \\(f\\) at \\(P\\) in the direction of \\(\\mathbf{v}=(-4,3)\\), and interpret its sign. <em>[2]</em><br>(c) State the steepest-ascent rate at \\(P\\) to 4 decimal places. <em>[2]</em><br>(d) Find BOTH unit vectors \\(\\mathbf{u}\\) for which \\(D_{\\mathbf{u}}f(P)=0\\), and say what is geometrically special about these directions. <em>[2]</em></li>" +
    "<li><strong>The general chain rule (8 marks).</strong> Let \\(z=x^2y\\) with \\(x=st\\) and \\(y=s-2t\\).<br>(a) Draw (or describe) the dependency tree from \\(s\\) and \\(t\\) to \\(z\\), counting the routes each outer variable takes. <em>[1]</em><br>(b) Write the chain-rule formulas for \\(\\partial z/\\partial s\\) and \\(\\partial z/\\partial t\\). <em>[2]</em><br>(c) Evaluate both at \\((s,t)=(2,1)\\). <em>[3]</em><br>(d) Verify both answers by substituting \\(x\\) and \\(y\\) into \\(z\\) first and differentiating the result directly. <em>[2]</em></li>" +
    "<li><strong>A two-market monopolist (8 marks).</strong> A monopolist sells two products with inverse demands \\(P_1=65-3q_1\\) and \\(P_2=36-2q_2\\), and total cost \\(C(q_1,q_2)=2q_1^2+q_1q_2+q_2^2+10\\).<br>(a) Build the profit function \\(\\pi(q_1,q_2)\\) and expand it. <em>[2]</em><br>(b) Write both first-order conditions and solve the system simultaneously. <em>[3]</em><br>(c) Verify the second-order conditions and explain why the optimum is global, not merely local. <em>[2]</em><br>(d) Report both prices and the maximum profit. <em>[1]</em></li>" +
    "</ol>",
  markScheme: "<h3>Mark scheme (40 marks)</h3><ol>" +
    "<li><strong>(8)</strong> (a) M1 for the product rule on \\(x\\,e^{xy}\\) in \\(x\\) with the chain factor \\(y\\); A1 for \\(f_x=e^{xy}(1+xy)\\); A1 for \\(f_y=x^2e^{xy}\\) (chain rule, frozen \\(x\\)). (b) A1 for \\(f_{xx}=y\\,e^{xy}(2+xy)\\); A1 for \\(f_{yy}=x^3e^{xy}\\); A1 for \\(f_{xy}=f_{yx}=x\\,e^{xy}(2+xy)\\) computed by both routes with the agreement noted. (c) A1 for \\(\\nabla f(1,0)=(1,1)\\); A1 for steepest rate \\(\\sqrt{2}\\approx1.4142\\).</li>" +
    "<li><strong>(8)</strong> (a) M1 for \\(16^{1/4}=2\\), \\(81^{3/4}=27\\); A1 for \\(Q=2160\\). (b) M1 for the power rule on each factor; A1 for \\(Q_K=10K^{-3/4}L^{3/4}=33.75\\); A1 for \\(Q_L=30K^{1/4}L^{-1/4}=20\\). (c) M1 for \\(dQ=33.75\\times0.5+20\\times(-1)=-3.125\\); A1 for exact change \\(-3.5049\\) with the comment that the error (\\(\\approx0.38\\)) is second-order — curvature the tangent plane ignores. (d) B1 for \\(16\\times33.75+81\\times20=540+1620=2160=Q\\) linked to \\(\\tfrac14+\\tfrac34=1\\) (degree-1 homogeneity, Euler).</li>" +
    "<li><strong>(8)</strong> (a) M1 for \\(f_x=2x-y\\), \\(f_y=-x+3y^2\\); A1 for \\(\\nabla f(2,1)=(3,1)\\). (b) M1 for normalising \\(\\mathbf{v}\\) to \\((-0.8,0.6)\\); A1 for \\(D_{\\mathbf{u}}f=-1.8\\), with the interpretation that \\(f\\) is falling in that direction. (c) M1 for \\(\\lVert(3,1)\\rVert=\\sqrt{10}\\); A1 for \\(3.1623\\) (4 d.p.). (d) A1 for \\(\\pm\\tfrac{1}{\\sqrt{10}}(-1,3)\\); B1 for identifying these as the tangent directions to the level curve through \\(P\\) (perpendicular to \\(\\nabla f\\)).</li>" +
    "<li><strong>(8)</strong> (a) B1 for two routes per outer variable (\\(s\\to x\\to z\\), \\(s\\to y\\to z\\); likewise for \\(t\\)). (b) A1 for \\(\\partial z/\\partial s=2xy\\,\\dfrac{\\partial x}{\\partial s}+x^2\\dfrac{\\partial y}{\\partial s}=2xyt+x^2\\); A1 for \\(\\partial z/\\partial t=2xys+x^2(-2)\\). (c) M1 for the inner values \\(x=2\\), \\(y=0\\) at \\((s,t)=(2,1)\\); A1 for \\(\\partial z/\\partial s=4\\); A1 for \\(\\partial z/\\partial t=-8\\). (d) M1 for the expansion \\(z=s^3t^2-2s^2t^3\\); A1 for \\(3s^2t^2-4st^3=4\\) and \\(2s^3t-6s^2t^2=-8\\) at \\((2,1)\\), agreeing with (c).</li>" +
    "<li><strong>(8)</strong> (a) M1 for revenue minus cost; A1 for \\(\\pi=65q_1-5q_1^2+36q_2-3q_2^2-q_1q_2-10\\). (b) M1 for \\(\\pi_1=65-10q_1-q_2=0\\) and \\(\\pi_2=36-q_1-6q_2=0\\); M1 for a simultaneous solution method (substitution or elimination); A1 for \\(q_1=6\\), \\(q_2=5\\). (c) M1 for \\(\\pi_{11}=-10\\), \\(\\pi_{22}=-6\\), \\(\\pi_{12}=-1\\), \\(D=60-1=59>0\\) with \\(\\pi_{11}<0\\); A1 for globality because all three second partials are constants, so \\(\\pi\\) is concave everywhere. (d) B1 for \\(P_1=47\\), \\(P_2=26\\), \\(\\pi=275\\).</li>" +
    "</ol>",
  solutionsHtml: "<h3>Model solutions</h3><ol>" +
    "<li><p><strong>(a)</strong> For \\(f_x\\), freeze \\(y\\). The function is a product of \\(x\\) and \\(e^{xy}\\), so use the product rule; differentiating \\(e^{xy}\\) in \\(x\\) needs the chain rule with inner derivative \\(y\\): \\(f_x=1\\cdot e^{xy}+x\\cdot y\\,e^{xy}=e^{xy}(1+xy)\\). For \\(f_y\\), freeze \\(x\\): only the exponential moves, and the chain rule gives inner derivative \\(x\\): \\(f_y=x\\cdot x\\,e^{xy}=x^2e^{xy}\\).</p><p><strong>(b)</strong> Differentiate \\(f_x=e^{xy}(1+xy)\\) in \\(x\\) (product rule again, frozen \\(y\\)): \\(f_{xx}=y\\,e^{xy}(1+xy)+e^{xy}\\cdot y=y\\,e^{xy}(2+xy)\\). Differentiate \\(f_y=x^2e^{xy}\\) in \\(y\\): \\(f_{yy}=x^2\\cdot x\\,e^{xy}=x^3e^{xy}\\). Cross-partials by both routes: from \\(f_x\\), \\(f_{xy}=x\\,e^{xy}(1+xy)+e^{xy}\\cdot x=x\\,e^{xy}(2+xy)\\); from \\(f_y\\), \\(f_{yx}=2x\\,e^{xy}+x^2y\\,e^{xy}=x\\,e^{xy}(2+xy)\\). The two routes agree, as Young's theorem requires — a free audit of part (a).</p><p><strong>(c)</strong> At \\((1,0)\\): \\(e^{xy}=e^0=1\\), so \\(f_x=1\\times(1+0)=1\\) and \\(f_y=1^2\\times1=1\\): \\(\\nabla f(1,0)=(1,1)\\). Steepest-ascent rate: \\(\\lVert(1,1)\\rVert=\\sqrt{1^2+1^2}=\\sqrt{2}\\approx1.4142\\).</p></li>" +
    "<li><p><strong>(a)</strong> \\(16^{1/4}=2\\) (since \\(2^4=16\\)) and \\(81^{3/4}=(81^{1/4})^3=3^3=27\\). So \\(Q=40\\times2\\times27=2160\\).</p><p><strong>(b)</strong> Power rule in \\(K\\), \\(L\\) frozen: \\(Q_K=40\\times\\tfrac14K^{-3/4}L^{3/4}=10K^{-3/4}L^{3/4}\\). At the point: \\(K^{-3/4}=1/16^{3/4}=1/8\\), so \\(Q_K=10\\times\\tfrac18\\times27=\\tfrac{270}{8}=33.75\\). Power rule in \\(L\\), \\(K\\) frozen: \\(Q_L=40\\times\\tfrac34K^{1/4}L^{-1/4}=30K^{1/4}L^{-1/4}=30\\times2\\times\\tfrac13=20\\) (using \\(L^{-1/4}=1/81^{1/4}=1/3\\)).</p><p><strong>(c)</strong> With \\(dK=+0.5\\) and \\(dL=-1\\), the total differential gives \\(dQ=Q_K\\,dK+Q_L\\,dL=33.75\\times0.5+20\\times(-1)=16.875-20=-3.125\\): output falls by about \\(3.1\\) units. Exact: \\(Q(16.5,80)=40\\times16.5^{1/4}\\times80^{3/4}=40\\times2.015445\\times26.749612=2156.4951\\) (each factor to 6 d.p.), so the exact change is \\(2156.4951-2160=-3.5049\\) (4 d.p.). The estimate misses by about \\(0.38\\) — roughly 11% of the change — because the tangent plane carries no curvature: the second-order terms \\(\\tfrac12Q_{KK}(dK)^2+\\tfrac12Q_{LL}(dL)^2+Q_{KL}\\,dK\\,dL\\), all working against the estimate here, are exactly what the linear approximation drops.</p><p><strong>(d)</strong> \\(K\\,Q_K+L\\,Q_L=16\\times33.75+81\\times20=540+1620=2160=Q\\). The exponents sum to \\(\\tfrac14+\\tfrac34=1\\): the technology is homogeneous of degree 1 (constant returns to scale), and Euler's theorem says the marginal-product payout then exhausts output exactly.</p></li>" +
    "<li><p><strong>(a)</strong> Freeze \\(y\\): \\(f_x=2x-y\\). Freeze \\(x\\): \\(f_y=-x+3y^2\\). At \\(P=(2,1)\\): \\(f_x=4-1=3\\) and \\(f_y=-2+3=1\\), so \\(\\nabla f(P)=(3,1)\\).</p><p><strong>(b)</strong> Normalise first: \\(\\lVert(-4,3)\\rVert=\\sqrt{16+9}=5\\), so \\(\\mathbf{u}=(-0.8,\\,0.6)\\). Then \\(D_{\\mathbf{u}}f(P)=\\nabla f\\cdot\\mathbf{u}=3\\times(-0.8)+1\\times0.6=-2.4+0.6=-1.8\\). The negative sign means \\(f\\) is FALLING at 1.8 units of height per unit step in that direction — the direction points into the downhill half-plane.</p><p><strong>(c)</strong> The steepest-ascent rate is the gradient's length: \\(\\lVert(3,1)\\rVert=\\sqrt{9+1}=\\sqrt{10}=3.1623\\) (4 d.p.).</p><p><strong>(d)</strong> \\(D_{\\mathbf{u}}f=0\\) requires \\(\\mathbf{u}\\perp\\nabla f\\): with \\(\\nabla f=(3,1)\\), the perpendicular directions are multiples of \\((-1,3)\\) (check: \\(3\\times(-1)+1\\times3=0\\)). Normalising by \\(\\lVert(-1,3)\\rVert=\\sqrt{10}\\): \\(\\mathbf{u}=\\pm\\tfrac{1}{\\sqrt{10}}(-1,3)\\). These are the two tangent directions of the level curve of \\(f\\) through \\(P\\) — walking along the contour changes \\(f\\) not at all, which is exactly why the gradient is perpendicular to it.</p></li>" +
    "<li><p><strong>(a)</strong> Both outer variables reach \\(z\\) by two routes each: \\(s\\to x\\to z\\) and \\(s\\to y\\to z\\); \\(t\\to x\\to z\\) and \\(t\\to y\\to z\\). Two summands per outer variable.</p><p><strong>(b)</strong> With \\(z_x=2xy\\) and \\(z_y=x^2\\), and inner partials \\(\\partial x/\\partial s=t\\), \\(\\partial x/\\partial t=s\\), \\(\\partial y/\\partial s=1\\), \\(\\partial y/\\partial t=-2\\): \\(\\dfrac{\\partial z}{\\partial s}=2xy\\cdot t+x^2\\cdot1\\) and \\(\\dfrac{\\partial z}{\\partial t}=2xy\\cdot s+x^2\\cdot(-2)\\).</p><p><strong>(c)</strong> At \\((s,t)=(2,1)\\) the inner values are \\(x=st=2\\) and \\(y=s-2t=0\\). Then \\(\\partial z/\\partial s=2\\times2\\times0\\times1+2^2\\times1=0+4=4\\), and \\(\\partial z/\\partial t=2\\times2\\times0\\times2+2^2\\times(-2)=0-8=-8\\). Note that the \\(y=0\\) value kills the first route in both — but the formula still needed it, and at any other \\((s,t)\\) it would contribute.</p><p><strong>(d)</strong> Substitute first: \\(z=(st)^2(s-2t)=s^3t^2-2s^2t^3\\). Differentiate directly: \\(\\partial z/\\partial s=3s^2t^2-4st^3\\), which at \\((2,1)\\) is \\(3\\times4\\times1-4\\times2\\times1=12-8=4\\); and \\(\\partial z/\\partial t=2s^3t-6s^2t^2\\), which at \\((2,1)\\) is \\(2\\times8\\times1-6\\times4\\times1=16-24=-8\\). Both agree with (c) — the chain rule and brute force tell the same story.</p></li>" +
    "<li><p><strong>(a)</strong> Revenue: \\(R=P_1q_1+P_2q_2=(65-3q_1)q_1+(36-2q_2)q_2=65q_1-3q_1^2+36q_2-2q_2^2\\). Profit is revenue minus cost: \\(\\pi=65q_1-3q_1^2+36q_2-2q_2^2-(2q_1^2+q_1q_2+q_2^2+10)=65q_1-5q_1^2+36q_2-3q_2^2-q_1q_2-10\\).</p><p><strong>(b)</strong> First-order conditions, one partial per choice variable: \\(\\pi_1=65-10q_1-q_2=0\\) and \\(\\pi_2=36-q_1-6q_2=0\\). Solve simultaneously by substitution: the first gives \\(q_2=65-10q_1\\); substituting into the second, \\(36-q_1-6(65-10q_1)=36-q_1-390+60q_1=59q_1-354=0\\), so \\(q_1=354/59=6\\). Back-substitute: \\(q_2=65-60=5\\).</p><p><strong>(c)</strong> Second partials: \\(\\pi_{11}=-10\\), \\(\\pi_{22}=-6\\), \\(\\pi_{12}=-1\\) (route check: \\(\\pi_{21}=-1\\) — agreed). Determinant: \\(D=\\pi_{11}\\pi_{22}-(\\pi_{12})^2=(-10)(-6)-1=60-1=59>0\\) with \\(\\pi_{11}=-10<0\\): a local maximum. All three second partials are constants, so \\(D>0\\) and \\(\\pi_{11}<0\\) hold at every point: \\(\\pi\\) is concave throughout and the local maximum is the global one — no boundary check can overturn it.</p><p><strong>(d)</strong> Prices: \\(P_1=65-3\\times6=65-18=47\\) and \\(P_2=36-2\\times5=36-10=26\\). Profit: \\(\\pi(6,5)=65\\times6-5\\times36+36\\times5-3\\times25-6\\times5-10=390-180+180-75-30-10=275\\). The firm sells 6 units at \u00a347 and 5 units at \u00a326, earning \u00a3275.</p></li>" +
    "</ol>",
  commonErrors: [
    "Dropping the product rule on x e^{xy} and writing f_x = e^{xy} alone, which loses the xy term that both second partials inherit.",
    "Forgetting the inner derivative when differentiating e^{xy} — the chain factor y (or x) is the whole point of the exercise.",
    "Using v = (-4, 3) unnormalised in the directional derivative, which scales the answer by 5.",
    "Estimating with the total differential and reporting it as the exact change — the linearisation error is second-order, not zero.",
    "Evaluating x and y at (s,t) AFTER differentiating incorrectly, or dropping the y route because y happens to be 0 at the evaluation point — the route belongs in the formula regardless.",
    "Solving the two first-order conditions separately instead of simultaneously, which produces points satisfying one equation but not the other.",
    "Claiming a global maximum from the Hessian test alone without noting the second partials are constant, which is the fact that upgrades local to global here."
  ]
});

EFDS.assessments.exams.push({
  title: "Multivariable calculus and partial derivatives — cumulative module test",
  estMinutes: 90,
  moduleId: "fc-multivariable",
  subject: "mathematics",
  quiz: {
    id: "fc-multivariable-module-test",
    title: "Multivariable calculus and partial derivatives — cumulative module test",
    mode: "exam",
    timeLimitMin: 90,
    questions: [
      { type: "mc",
        q: "Let \\(f(x,y)=4x^2+y^2\\). Which point lies on the SAME level curve of \\(f\\) as \\((1,2)\\)?",
        choices: ["\\((\\sqrt{2},\\,0)\\)", "\\((2,\\,0)\\)", "\\((0,\\,2)\\)", "\\((1,\\,-1)\\)"],
        answer: 0,
        patterns: [null, "algebra-slip", "algebra-slip", "sign-error"],
        explain: "The level curve through \\((1,2)\\) is the set where \\(f\\) equals \\(f(1,2)=4\\times1+4=8\\). Test each candidate: \\(f(\\sqrt{2},0)=4\\times2+0=8\\) — on the curve. \\(f(2,0)=16\\), \\(f(0,2)=4\\) and \\(f(1,-1)=4+1=5\\) all sit on different contours. The level curves of \\(4x^2+y^2\\) are ellipses, and membership is decided by one substitution each." },
      { type: "mc",
        q: "On a contour map of a production function, the isoquants near the current input mix are drawn very close together. This means…",
        choices: ["The gradient is long there — output changes fast for small input changes", "The gradient is short there", "The input mix is a stationary point", "The isoquants have merged into one"],
        answer: 0,
        patterns: [null, "notation-misread", "conditions-ignored", "notation-misread"],
        explain: "Contours at equal output intervals crowding together mean many output levels are crossed over a short horizontal distance: the surface is steep and \\(\\lVert\\nabla Q\\rVert\\) is large. Near a stationary point the opposite happens — the gradient shrinks and contours spread apart. Distinct isoquants can never merge: a single input mix produces a single output level." },
      { type: "numeric",
        q: "For \\(f(x,y)=3x^2y\\), find \\(f_x(2,2)\\).",
        answer: 24, tolerance: 0.01,
        pattern: "notation-misread",
        explain: "Freeze \\(y\\) and apply the power rule in \\(x\\): the frozen factor is \\(3y\\) and the exponent drops from \\(x^2\\), giving \\(f_x=6xy\\). At \\((2,2)\\): \\(6\\times2\\times2=24\\). Answering \\(12\\) computes \\(f_y=3x^2\\) instead — the partial with respect to the wrong variable." },
      { type: "mc",
        q: "For \\(f(x,y)=x^4y^2-5xy\\), find \\(f_{xy}\\).",
        choices: ["\\(8x^3y-5\\)", "\\(8x^3y\\)", "\\(4x^3y^2-5y\\)", "\\(2x^4y-5x\\)"],
        answer: 0,
        patterns: [null, "algebra-slip", "notation-misread", "notation-misread"],
        explain: "First \\(f_x=4x^3y^2-5y\\) (freeze \\(y\\)); then differentiate in \\(y\\): \\(f_{xy}=8x^3y-5\\). Route check the other way: \\(f_y=2x^4y-5x\\), so \\(f_{yx}=8x^3y-5\\) — agreed, as Young's theorem requires. The distractor \\(8x^3y\\) loses the \\(-5\\) from the cross term; the other two are the first partials \\(f_x\\) and \\(f_y\\), one derivative short." },
      { type: "mc",
        q: "You compute the cross-partials of a polynomial by both routes and they DISAGREE. The correct conclusion is…",
        choices: ["One of the first partials contains an error — recheck them", "The function violates Young's theorem", "The point is a saddle", "Either value may be used in the Hessian determinant"],
        answer: 0,
        patterns: [null, "conditions-ignored", "conditions-ignored", "algebra-slip"],
        explain: "A polynomial has continuous partials of every order, so Young's theorem applies with no escape clause: the mixed partials MUST agree. Disagreement is therefore a certificate of an upstream slip, which is precisely why computing both routes is a free audit. No function on this module violates the theorem, saddles are diagnosed by \\(D<0\\) (not by bookkeeping errors), and feeding a wrong cross-partial into \\(D\\) would corrupt the classification." },
      { type: "numeric",
        q: "For \\(f(x,y)=3x+4y\\), find the steepest-ascent rate \\(\\lVert\\nabla f\\rVert\\) (it is the same at every point).",
        answer: 5, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "The partials are constants: \\(f_x=3\\) and \\(f_y=4\\), so \\(\\nabla f=(3,4)\\) everywhere — a plane has the same tilt at every point. The steepest rate is \\(\\lVert(3,4)\\rVert=\\sqrt{9+16}=\\sqrt{25}=5\\). Answering \\(7\\) adds the components instead of taking the Euclidean length." },
      { type: "numeric",
        q: "For \\(f(x,y)=xy\\), find the directional derivative at \\((3,2)\\) in the direction of \\((1,1)\\) (4 decimal places).",
        answer: 3.5355, tolerance: 0.001,
        pattern: "units-scaling",
        explain: "Partials: \\(f_x=y\\), \\(f_y=x\\), so \\(\\nabla f(3,2)=(2,3)\\). Normalise the direction: \\(\\lVert(1,1)\\rVert=\\sqrt{2}\\), so \\(\\mathbf{u}=(1/\\sqrt{2},\\,1/\\sqrt{2})\\). Then \\(D_{\\mathbf{u}}f=(2+3)/\\sqrt{2}=5/\\sqrt{2}=3.5355\\) (4 d.p.). Answering \\(5\\) uses \\((1,1)\\) unnormalised, scaling the result by \\(\\sqrt{2}\\)." },
      { type: "mc",
        q: "At a point where \\(\\nabla f\\neq\\mathbf{0}\\), the instantaneous rate of change of \\(f\\) is ZERO in the directions…",
        choices: ["Tangent to the level curve through the point", "Along \\(\\nabla f\\) and \\(-\\nabla f\\)", "Along the coordinate axes", "There are none — the rate is never zero where \\(\\nabla f\\neq\\mathbf{0}\\)"],
        answer: 0,
        patterns: [null, "sign-error", "notation-misread", "conditions-ignored"],
        explain: "\\(D_{\\mathbf{u}}f=\\nabla f\\cdot\\mathbf{u}=0\\) exactly when \\(\\mathbf{u}\\perp\\nabla f\\), and the directions perpendicular to the gradient are the tangent directions of the level curve — walking along a contour gains no height. Along \\(\\pm\\nabla f\\) the rate is at its extremes (\\(\\pm\\lVert\\nabla f\\rVert\\)); the axes carry the rates \\(f_x\\) and \\(f_y\\), zero only by coincidence." },
      { type: "numeric",
        q: "Let \\(z=x^2-y^2\\) with \\(x(t)=2t+1\\) and \\(y(t)=t^2\\). Find \\(dz/dt\\) at \\(t=1\\).",
        answer: 8, tolerance: 0.01,
        pattern: "missing-chain-factor",
        explain: "Partials: \\(z_x=2x\\), \\(z_y=-2y\\); path derivatives: \\(x'=2\\), \\(y'=2t\\). At \\(t=1\\): \\(x=3\\), \\(y=1\\), so \\(z_x=6\\), \\(z_y=-2\\), \\(y'=2\\). One term per route: \\(dz/dt=6\\times2+(-2)\\times2=12-4=8\\). Verify by substitution: \\(z(t)=(2t+1)^2-t^4\\), so \\(z'(t)=4(2t+1)-4t^3\\) and \\(z'(1)=12-4=8\\). Answering \\(12\\) drops the \\(y\\) route; answering \\(16\\) misses the minus sign on \\(z_y\\)." },
      { type: "mc",
        q: "Let \\(z=f(x,y)\\) with \\(x=x(s,t)\\) and \\(y=y(s,t)\\). Which expression is \\(\\partial z/\\partial s\\)?",
        choices: ["\\(f_x\\,\\dfrac{\\partial x}{\\partial s}+f_y\\,\\dfrac{\\partial y}{\\partial s}\\)", "\\(f_x\\,\\dfrac{\\partial x}{\\partial s}+f_y\\,\\dfrac{\\partial y}{\\partial t}\\)", "\\(f_x\\,\\dfrac{\\partial x}{\\partial s}\\)", "\\(f_x+f_y\\)"],
        answer: 0,
        patterns: [null, "notation-misread", "missing-chain-factor", "missing-chain-factor"],
        explain: "Trace the routes from \\(s\\) to \\(z\\): \\(s\\to x\\to z\\) and \\(s\\to y\\to z\\), one summand each, with every inner derivative taken with respect to \\(s\\). Mixing in \\(\\partial y/\\partial t\\) borrows a derivative from the other outer variable's question; keeping one term forgets a route; \\(f_x+f_y\\) forgets the inner derivatives entirely." },
      { type: "mc",
        q: "At a stationary point, \\(f_{xx}=-4\\), \\(f_{yy}=-2\\) and \\(f_{xy}=3\\). The point is…",
        choices: ["A saddle point", "A local maximum", "A local minimum", "The test is inconclusive"],
        answer: 0,
        patterns: [null, "conditions-ignored", "sign-error", "conditions-ignored"],
        explain: "Form the determinant: \\(D=f_{xx}f_{yy}-(f_{xy})^2=(-4)(-2)-3^2=8-9=-1<0\\): a saddle. Reading \u201cboth own-second-partials negative, so a maximum\u201d ignores the cross-partial — the surface curves down along both axes yet climbs along a diagonal, and \\(f_{xy}=3\\) is what detects it. The test is inconclusive only at \\(D=0\\)." },
      { type: "numeric",
        q: "Find the value of \\(f(x,y)=2x^2+y^2-8x+2y\\) at its single stationary point (which you should classify along the way).",
        answer: -9, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "First-order conditions: \\(f_x=4x-8=0\\) gives \\(x=2\\); \\(f_y=2y+2=0\\) gives \\(y=-1\\). Second partials: \\(f_{xx}=4\\), \\(f_{yy}=2\\), \\(f_{xy}=0\\), so \\(D=4\\times2-0=8>0\\) with \\(f_{xx}>0\\): a local minimum (global, since the function is a positive quadratic in each squared deviation). Value: \\(f(2,-1)=2\\times4+1-16-2=8+1-16-2=-9\\)." },
      { type: "numeric",
        q: "Run ONE gradient-descent step on the loss \\(f(x,y)=x^2+y^2\\) from \\((3,1)\\) with learning rate \\(\\eta=0.1\\), then report the loss at the NEW point.",
        answer: 6.4, tolerance: 0.01,
        pattern: "sign-error",
        explain: "Gradient: \\(\\nabla f=(2x,2y)=(6,2)\\) at \\((3,1)\\). Update: \\((3,1)-0.1\\times(6,2)=(3-0.6,\\,1-0.2)=(2.4,\\,0.8)\\). New loss: \\(f(2.4,0.8)=5.76+0.64=6.4\\), down from \\(9+1=10\\) — one step against the gradient, one drop in the loss. Adding the step instead gives \\((3.6,1.2)\\) with loss \\(14.4\\), rising: the sign is the algorithm." },
      { type: "mc",
        q: "In code, with small \\(h\\), the quantity \\(\\dfrac{f(x+h,\\,y)-f(x-h,\\,y)}{2h}\\) approximates…",
        choices: ["\\(f_x(x,y)\\)", "\\(f_y(x,y)\\)", "\\(f_{xx}(x,y)\\)", "\\(dz/dt\\) along a path"],
        answer: 0,
        patterns: [null, "notation-misread", "deriv-integral-confusion", "notation-misread"],
        explain: "Only the FIRST argument is nudged, with \\(y\\) frozen — the numerical version of freeze-and-differentiate — so this central difference approximates \\(f_x\\), with error of order \\(h^2\\) (better than the one-sided \\((f(x+h,y)-f(x,y))/h\\), whose error is order \\(h\\)). Nudging \\(y\\) would give \\(f_y\\); a second difference \\((f(x+h,y)-2f(x,y)+f(x-h,y))/h^2\\) would target \\(f_{xx}\\). Checking analytic gradients against finite differences is the standard audit in the coding lesson." }
    ]
  }
});
