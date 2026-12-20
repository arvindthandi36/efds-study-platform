/* module-y1-mathematical-foundations.js — module overview lesson, flashcards and
   question bank for the Year 1 "Mathematical Foundations" module page.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y1-mathematical-foundations"] = {
  lessons: [
    { id: "y1-mathematical-foundations-overview",
      title: "Mathematical Foundations — module overview & core lessons",
      url: "content/year-1/mathematical-foundations.html",
      type: "reinforcement", estMinutes: 60, difficulty: "introductory",
      required: [{ topic: "algebra", level: 3 }, { topic: "functions-graphs", level: 3 }, { topic: "differentiation", level: 2 }],
      recommended: [],
      appliesTopics: ["limits", "sequences-series", "linear-algebra", "multivariable-calculus", "partial-derivatives"],
      domains: ["mathematics", "economics", "finance"],
      stretch: false,
      summary: "Three worked mini-lessons — linear independence and rank, eigenvalues and eigenvectors, and gradients, Hessians and convexity — plus a covariance-matrix case study showing diversification and the minimum-variance portfolio as pure linear algebra and calculus." }
  ],
  flashcards: [
    { front: "Linear independence",
      back: "Vectors \\(\\mathbf{v}_1,\\dots,\\mathbf{v}_k\\) are linearly independent if the only solution of \\(c_1\\mathbf{v}_1+\\cdots+c_k\\mathbf{v}_k=\\mathbf{0}\\) is \\(c_1=\\cdots=c_k=0\\). If a non-trivial solution exists, at least one vector is a combination of the others and adds no new information.",
      type: "definition", subject: "mathematics" },
    { front: "Rank of a matrix",
      back: "The maximum number of linearly independent columns (equivalently rows — the two counts always agree). For a square matrix, full rank holds exactly when \\(\\det A \\neq 0\\); more than \\(n\\) vectors in \\(\\mathbb{R}^n\\) are always dependent.",
      type: "definition", subject: "mathematics" },
    { front: "Eigenvalue and eigenvector — defining equation",
      back: "\\(A\\mathbf{v} = \\lambda\\mathbf{v}\\) with \\(\\mathbf{v} \\neq \\mathbf{0}\\). Rearranging forces \\(A - \\lambda I\\) to be singular, so the eigenvalues are the roots of the characteristic equation \\(\\det(A - \\lambda I) = 0\\).",
      type: "formula", subject: "mathematics" },
    { front: "Trace and determinant checks on eigenvalues — formula",
      back: "\\(\\sum_i \\lambda_i = \\operatorname{tr} A\\) and \\(\\prod_i \\lambda_i = \\det A\\). The fastest sanity check on computed eigenvalues: for \\(\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}\\), the eigenvalues 5 and 2 satisfy \\(5+2=7=\\operatorname{tr}A\\) and \\(5\\times2=10=\\det A\\).",
      type: "formula", subject: "mathematics" },
    { front: "Gradient and Hessian",
      back: "The gradient \\(\\nabla f\\) is the vector of first partial derivatives and points in the direction of steepest ascent; it is \\(\\mathbf{0}\\) at stationary points. The Hessian \\(H\\) is the matrix of second partial derivatives and measures curvature, which classifies those points.",
      type: "definition", subject: "mathematics" },
    { front: "Positive definiteness test for a 2×2 Hessian — formula",
      back: "\\(H=\\begin{pmatrix}a&b\\\\b&c\\end{pmatrix}\\) is positive definite exactly when \\(a>0\\) and \\(\\det H = ac - b^2 > 0\\) (local minimum); negative definite when \\(a<0\\) and \\(\\det H>0\\) (local maximum); \\(\\det H<0\\) means indefinite — a saddle point.",
      type: "formula", subject: "mathematics" },
    { front: "Convex function",
      back: "A function whose Hessian is positive semi-definite everywhere on a convex set. The prize: every stationary point of a convex function is a global minimum, which is why convexity lets optimisation, economics and machine learning trust a zero-gradient point.",
      type: "definition", subject: "mathematics" },
    { front: "Second-order Taylor approximation — formula",
      back: "\\(f(\\mathbf{x}+\\mathbf{h}) \\approx f(\\mathbf{x}) + \\nabla f(\\mathbf{x})^{\\top}\\mathbf{h} + \\tfrac12\\,\\mathbf{h}^{\\top}H(\\mathbf{x})\\,\\mathbf{h}\\). Exact for quadratics; at a stationary point the linear term vanishes, so the Hessian quadratic form governs local behaviour.",
      type: "formula", subject: "mathematics" },
    { front: "Portfolio variance as a quadratic form — formula",
      back: "\\(\\operatorname{Var}(\\mathbf{w}^{\\top}\\mathbf{r}) = \\mathbf{w}^{\\top}\\Sigma\\,\\mathbf{w}\\), where \\(\\mathbf{w}\\) is the weight vector and \\(\\Sigma\\) the covariance matrix. \\(\\Sigma\\) positive semi-definite guarantees no portfolio has negative variance; its eigenvectors are the independent risk directions of the market.",
      type: "formula", subject: "finance" },
    { front: "Geometric series — formula",
      back: "\\(\\sum_{k=0}^{\\infty} ar^k = \\dfrac{a}{1-r}\\) for \\(|r|<1\\); the series diverges for \\(|r|\\ge 1\\). The workhorse convergent series of the real-analysis strand.",
      type: "formula", subject: "mathematics" }
  ],
  /* GTA batch, December 2026: multiple-choice items converted to the
     answer-generation schema (numeric/short), explanations preserved as
     model answers. Pending independent verification. */
  questions: [
    { q: "The vectors \\(\\mathbf{v}_1=(1,2,3)\\), \\(\\mathbf{v}_2=(2,1,0)\\) and \\(\\mathbf{v}_3=(4,5,6)\\) satisfy \\(\\mathbf{v}_3 = 2\\mathbf{v}_1 + \\mathbf{v}_2\\). State the rank of the matrix with these three columns.",
      type: "numeric", marks: 2, answer: 2, tolerance: 0,
      hint: "Count the independent directions the columns actually contribute.",
      solution: "Since \\(\\mathbf{v}_3\\) is a combination of the first two (\\(2(1,2,3)+(2,1,0)=(4,5,6)\\), checked coordinate by coordinate), it adds no new direction. \\(\\mathbf{v}_1\\) and \\(\\mathbf{v}_2\\) are not multiples of each other (no scalar sends 1 to 2 and 2 to 1 at once), so two independent directions remain: rank 2. Answering 3 would need all three columns independent; answering 1 would need all columns to be multiples of one vector.",
      explain: "Since \\(\\mathbf{v}_3\\) is a combination of the first two (\\(2(1,2,3)+(2,1,0)=(4,5,6)\\), checked coordinate by coordinate), it adds no new direction. \\(\\mathbf{v}_1\\) and \\(\\mathbf{v}_2\\) are not multiples of each other (no scalar sends 1 to 2 and 2 to 1 at once), so two independent directions remain: rank 2. Answering 3 would need all three columns independent; answering 1 would need all columns to be multiples of one vector.",
      subject: "mathematics" },
    { q: "Compute the larger eigenvalue of \\(A=\\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}\\).",
      type: "numeric", marks: 2, answer: 5, tolerance: 0,
      hint: "Form the characteristic equation \\(\\det(A-\\lambda I)=0\\) and factorise; check your roots against the trace and determinant.",
      solution: "Characteristic equation: \\(\\det(A-\\lambda I)=(4-\\lambda)(3-\\lambda)-2 = \\lambda^2-7\\lambda+10 = 0\\), which factorises as \\((\\lambda-5)(\\lambda-2)=0\\), so the eigenvalues are 5 and 2 and the larger is 5. Check: \\(5+2=7=\\operatorname{tr}A\\), \\(5\\times2=10=\\det A\\). Answering 7 confuses the larger eigenvalue with the trace (the SUM of the eigenvalues); answering 10 gives the determinant (their product); answering 2 picks the smaller eigenvalue.",
      explain: "Characteristic equation: \\(\\det(A-\\lambda I)=(4-\\lambda)(3-\\lambda)-2 = \\lambda^2-7\\lambda+10 = 0\\), which factorises as \\((\\lambda-5)(\\lambda-2)=0\\), so the eigenvalues are 5 and 2 and the larger is 5. Check: \\(5+2=7=\\operatorname{tr}A\\), \\(5\\times2=10=\\det A\\). Answering 7 confuses the larger eigenvalue with the trace (the SUM of the eigenvalues); answering 10 gives the determinant (their product); answering 2 picks the smaller eigenvalue.",
      subject: "mathematics" },
    { q: "For \\(f(x,y)=x^2+xy+2y^2-4x-5y\\), the Hessian is \\(H=\\begin{pmatrix}2&1\\\\1&4\\end{pmatrix}\\) at every point. Classify the stationary point of \\(f\\) (minimum, maximum or saddle), and state whether the classification is local or global — with the reason.",
      type: "short", marks: 3,
      answer: "Global minimum — H is positive definite and constant, so f is strictly convex",
      accept: ["global minimum", "a global minimum", "global min"],
      hint: "Run the leading-minor test on \\(H\\), then ask what a Hessian that never changes tells you about convexity.",
      model: "Leading minors: \\(2>0\\) and \\(\\det H=(2)(4)-(1)(1)=8-1=7>0\\), so \\(H\\) is positive definite. Because \\(H\\) is the same at every point, \\(f\\) is strictly convex, and for a convex function a stationary point is the GLOBAL minimum. Common wrong routes: off-diagonal entries do not create saddles by themselves; \\(\\det H>0\\) alone signals definiteness of one sign or the other, with the top-left entry deciding which; and constancy of \\(H\\) is exactly what upgrades local to global.",
      explain: "Leading minors: \\(2>0\\) and \\(\\det H=(2)(4)-(1)(1)=8-1=7>0\\), so \\(H\\) is positive definite. Because \\(H\\) is the same at every point, \\(f\\) is strictly convex, and for a convex function a stationary point is the GLOBAL minimum. Common wrong routes: off-diagonal entries do not create saddles by themselves; \\(\\det H>0\\) alone signals definiteness of one sign or the other, with the top-left entry deciding which; and constancy of \\(H\\) is exactly what upgrades local to global.",
      subject: "mathematics" },
    { q: "Two assets have volatilities 20% and 30% with correlation 0.3, so \\(\\Sigma=\\begin{pmatrix}0.04&0.018\\\\0.018&0.09\\end{pmatrix}\\). Compute the variance of the 50/50 portfolio \\(\\mathbf{w}=(0.5,0.5)\\).",
      type: "numeric", marks: 3, answer: 0.0415, tolerance: 0.0005,
      hint: "Evaluate the quadratic form \\(\\mathbf{w}^{\\top}\\Sigma\\,\\mathbf{w}\\) — do not forget the cross-term, counted twice.",
      solution: "\\(\\mathbf{w}^{\\top}\\Sigma\\,\\mathbf{w} = 0.25(0.04)+0.25(0.09)+2(0.25)(0.018) = 0.01+0.0225+0.009 = 0.0415\\), a volatility of \\(\\sqrt{0.0415}\\approx 20.37\\%\\) — barely above the safer asset alone, which is diversification at work. Answering 0.0325 forgets the covariance cross-term; answering 0.0650 averages the two variances without the \\(0.25\\) weights squared; answering 0.0625 squares the average volatility \\(0.25 = (0.5)(0.2)+(0.5)(0.3)\\), wrongly averaging volatilities instead of using the quadratic form.",
      explain: "\\(\\mathbf{w}^{\\top}\\Sigma\\,\\mathbf{w} = 0.25(0.04)+0.25(0.09)+2(0.25)(0.018) = 0.01+0.0225+0.009 = 0.0415\\), a volatility of \\(\\sqrt{0.0415}\\approx 20.37\\%\\) — barely above the safer asset alone, which is diversification at work. Answering 0.0325 forgets the covariance cross-term; answering 0.0650 averages the two variances without the \\(0.25\\) weights squared; answering 0.0625 squares the average volatility \\(0.25 = (0.5)(0.2)+(0.5)(0.3)\\), wrongly averaging volatilities instead of using the quadratic form.",
      subject: "finance" },
    { q: "Compute the sum of the geometric series \\(\\sum_{k=0}^{\\infty} 100\\,(0.9)^k\\).",
      type: "numeric", marks: 2, answer: 1000, tolerance: 0,
      hint: "Identify \\(a\\) and \\(r\\), confirm \\(|r|<1\\), then apply \\(a/(1-r)\\).",
      solution: "With \\(a=100\\) and \\(r=0.9\\), \\(|r|<1\\) so the series converges to \\(\\dfrac{a}{1-r} = \\dfrac{100}{1-0.9} = \\dfrac{100}{0.1} = 1000\\). Answering 900 computes \\(a\\,r/(1-r)\\), the sum starting from \\(k=1\\); answering 190 stops after two terms; claiming divergence would require \\(|r|\\ge 1\\).",
      explain: "With \\(a=100\\) and \\(r=0.9\\), \\(|r|<1\\) so the series converges to \\(\\dfrac{a}{1-r} = \\dfrac{100}{1-0.9} = \\dfrac{100}{0.1} = 1000\\). Answering 900 computes \\(a\\,r/(1-r)\\), the sum starting from \\(k=1\\); answering 190 stops after two terms; claiming divergence would require \\(|r|\\ge 1\\).",
      subject: "mathematics" }
  ]
};
