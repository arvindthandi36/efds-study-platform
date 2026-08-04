/* ============================================================
   curriculum.js — curriculum structure.
   Foundation-companion section is authored here (it supports the
   user's main plan and is not part of the Imperial spec).
   Year 1–3 sections are populated from verified research against
   the official Imperial EFDS programme information — see
   sources.html for the source register. Until research completes
   they carry a pending note (never fake modules).

   Module fields:
     id, title, shortTitle, status(core|compulsory|elective),
     role (foundation pages only), url, description,
     topics[{slug,title}], subjects[], difficulty,
     required[{topic,level}]  ← plan-topic gates (engine),
     planTopics[]             ← main-plan topics this page serves,
     contentStatus (planned|drafted|reviewed|tested|complete),
     mathsLevel, programmingLevel, term, credits, assessment,
     source (public source URL), estHours
   ============================================================ */
window.EFDS = window.EFDS || {};

EFDS.curriculum = {
  academicYear: 'pending-research',
  sections: [
    {
      id: 'foundation',
      title: 'Foundation companion',
      intro: 'Support for your existing mathematics sequence — second explanations, universal checklists, extra worked examples, error correction and applied bridges into EFDS material. This is not a separate foundation course and it never restarts your plan.',
      modules: [
        {
          id: 'fc-algebra', title: 'Algebra essentials', shortTitle: 'Algebra',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/algebra.html',
          description: 'Rearranging, expanding, factorising, solving linear and quadratic equations, and the algebraic habits that stop marks leaking everywhere else. Applied bridge: equilibrium models, regression notation and portfolio identities.',
          subjects: ['mathematics'], difficulty: 'foundation',
          required: [], planTopics: ['algebra'],
          topics: [
            { slug: 'rearranging', title: 'Rearranging and solving linear equations' },
            { slug: 'expanding-factorising', title: 'Expanding and factorising' },
            { slug: 'quadratics', title: 'Quadratic equations and the formula' },
            { slug: 'simultaneous', title: 'Simultaneous equations' },
            { slug: 'fractions-surds', title: 'Algebraic fractions and surds' },
            { slug: 'efds-bridge', title: 'Bridge: equilibrium and portfolio identities' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 4
        },
        {
          id: 'fc-functions-graphs', title: 'Functions and graphs', shortTitle: 'Functions & graphs',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/functions-graphs.html',
          description: 'Function notation, composition and inverses, transformations, and reading graphs the way economists do. Applied bridge: supply and demand curves, payoff diagrams and loss functions.',
          subjects: ['mathematics'], difficulty: 'foundation',
          required: [], planTopics: ['functions-graphs'],
          topics: [
            { slug: 'notation', title: 'Function notation, domain and range' },
            { slug: 'composition-inverse', title: 'Composition and inverse functions' },
            { slug: 'transformations', title: 'Shifts, stretches and reflections' },
            { slug: 'families', title: 'Linear, quadratic, exponential and log families' },
            { slug: 'efds-bridge', title: 'Bridge: demand curves, payoffs, loss functions' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 4
        },
        {
          id: 'fc-exponents-logs', title: 'Exponents and logarithms', shortTitle: 'Exponents & logs',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/exponents-logs.html',
          description: 'Index laws, the exponential function, logarithm rules and log scales. Applied bridge: compound growth, continuous compounding and log returns — the single most used piece of algebra in finance.',
          subjects: ['mathematics', 'finance'], difficulty: 'foundation',
          required: [], planTopics: ['algebra', 'functions-graphs'],
          topics: [
            { slug: 'index-laws', title: 'Index laws' },
            { slug: 'exp-function', title: 'The exponential function and e' },
            { slug: 'log-rules', title: 'Logarithm rules and change of base' },
            { slug: 'log-scales', title: 'Log scales and elasticities preview' },
            { slug: 'efds-bridge', title: 'Bridge: compounding and log returns' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 3
        },
        {
          id: 'fc-trigonometry', title: 'Trigonometry', shortTitle: 'Trigonometry',
          status: 'core', role: 'Optional extension', url: 'content/foundation-companion/trigonometry.html',
          description: 'Radians, the unit circle, key identities and trig derivatives — needed occasionally for integration technique and for Fourier/cycles intuition in time series, so it is kept deliberately lean.',
          subjects: ['mathematics'], difficulty: 'foundation',
          required: [], planTopics: ['functions-graphs'],
          topics: [
            { slug: 'radians-circle', title: 'Radians and the unit circle' },
            { slug: 'identities', title: 'Core identities' },
            { slug: 'graphs', title: 'Sine and cosine graphs, amplitude and period' },
            { slug: 'calculus-links', title: 'Trig in differentiation and integration' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 3
        },
        {
          id: 'fc-inequalities', title: 'Inequalities', shortTitle: 'Inequalities',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/inequalities.html',
          description: 'Linear, quadratic and rational inequalities, absolute values, and the sign-flip discipline. Applied bridge: budget constraints, no-arbitrage bounds and confidence intervals all live in inequality language.',
          subjects: ['mathematics'], difficulty: 'foundation',
          required: [], planTopics: ['algebra'],
          topics: [
            { slug: 'linear', title: 'Linear inequalities and the sign flip' },
            { slug: 'quadratic', title: 'Quadratic and rational inequalities' },
            { slug: 'absolute-value', title: 'Absolute-value inequalities' },
            { slug: 'efds-bridge', title: 'Bridge: constraints and interval estimates' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 3
        },
        {
          id: 'fc-sequences-series', title: 'Sequences and series', shortTitle: 'Sequences & series',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/sequences-series.html',
          description: 'Arithmetic and geometric sequences, sigma notation, convergence of geometric series. Applied bridge: annuities, perpetuities and bond pricing are geometric series wearing a suit.',
          subjects: ['mathematics', 'finance'], difficulty: 'foundation',
          required: [], planTopics: ['sequences-series'],
          topics: [
            { slug: 'arithmetic-geometric', title: 'Arithmetic and geometric sequences' },
            { slug: 'sigma', title: 'Sigma notation' },
            { slug: 'geometric-series', title: 'Geometric series and convergence' },
            { slug: 'efds-bridge', title: 'Bridge: annuities, perpetuities, bond prices' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 3
        },
        {
          id: 'fc-limits-continuity', title: 'Limits and continuity', shortTitle: 'Limits & continuity',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/limits-continuity.html',
          description: 'Limit laws, one-sided limits, indeterminate forms and what continuity buys you (IVT, well-behaved optimisation). The gateway to everything differential in your plan.',
          subjects: ['mathematics'], difficulty: 'foundation',
          required: [], planTopics: ['limits', 'continuity'],
          topics: [
            { slug: 'limit-idea', title: 'The limit idea and notation' },
            { slug: 'limit-laws', title: 'Limit laws and standard tricks' },
            { slug: 'one-sided-infinity', title: 'One-sided limits and limits at infinity' },
            { slug: 'continuity', title: 'Continuity and the Intermediate Value Theorem' },
            { slug: 'efds-bridge', title: 'Bridge: convergence in finance and statistics' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 4
        },
        {
          id: 'fc-differentiation', title: 'Differentiation', shortTitle: 'Differentiation',
          status: 'core', role: 'Reinforcement lesson', url: 'content/foundation-companion/differentiation.html',
          description: 'First principles, the full rule set (power, product, quotient, chain), implicit and logarithmic differentiation — organised as a reinforcement layer over your main-plan sequence with an error-correction focus.',
          subjects: ['mathematics'], difficulty: 'foundation',
          required: [{ topic: 'limits', level: 1 }], planTopics: ['differentiation', 'product-rule', 'quotient-rule', 'chain-rule', 'implicit-differentiation', 'logarithmic-differentiation'],
          topics: [
            { slug: 'first-principles', title: 'First principles and what a derivative means' },
            { slug: 'rules', title: 'Power, product and quotient rules' },
            { slug: 'chain', title: 'Chain rule (and spotting compositions)' },
            { slug: 'implicit-log', title: 'Implicit and logarithmic differentiation' },
            { slug: 'error-clinic', title: 'Error clinic: the five classic slips' },
            { slug: 'efds-bridge', title: 'Bridge: marginals, elasticity, gradients' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 6
        },
        {
          id: 'fc-derivative-applications', title: 'Applications of derivatives', shortTitle: 'Derivative applications',
          status: 'core', role: 'Reinforcement lesson', url: 'content/foundation-companion/derivative-applications.html',
          description: 'Curve sketching, optimisation, Mean Value Theorem, linear approximation and Newton–Raphson — with the economics and finance applications (marginal analysis, profit maximisation, root-finding for yields) built in from the start.',
          subjects: ['mathematics', 'economics', 'finance'], difficulty: 'foundation',
          required: [{ topic: 'differentiation', level: 2 }], planTopics: ['derivative-applications', 'curve-sketching', 'optimisation', 'mean-value-theorem', 'rolles-theorem', 'linear-approximation', 'newton-raphson'],
          topics: [
            { slug: 'monotonicity-extrema', title: 'Monotonicity, extrema and the second derivative' },
            { slug: 'curve-sketching', title: 'Curve sketching workflow' },
            { slug: 'optimisation', title: 'Optimisation word problems' },
            { slug: 'mvt', title: 'Mean Value Theorem and Rolle’s Theorem' },
            { slug: 'newton-raphson', title: 'Linear approximation and Newton–Raphson' },
            { slug: 'efds-bridge', title: 'Bridge: profit maximisation and yield solving' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 6
        },
        {
          id: 'fc-integration', title: 'Integration and its applications', shortTitle: 'Integration (reference module)',
          status: 'core', role: 'Reinforcement lesson', url: 'content/foundation-companion/integration.html',
          description: 'The deep reference module for the integration arc of your plan: Riemann sums, the Fundamental Theorem, substitution, parts, partial fractions and improper integrals — then straight into what EFDS uses them for: consumer surplus, probability densities, expected values and Monte Carlo. Nine lessons, thirty-plus practice questions with full solutions, two quizzes, a problem set, a timed assessment and a project.',
          subjects: ['mathematics', 'probability', 'finance'], difficulty: 'foundation',
          required: [{ topic: 'differentiation', level: 2 }, { topic: 'chain-rule', level: 2 }],
          planTopics: ['riemann-sums', 'definite-integration', 'ftc', 'substitution', 'integration-by-parts', 'partial-fractions', 'improper-integrals'],
          topics: [
            { slug: 'riemann', title: 'Riemann sums and the area idea' },
            { slug: 'antiderivatives-ftc', title: 'Antiderivatives and the Fundamental Theorem' },
            { slug: 'properties-applications', title: 'Properties, areas and consumer surplus' },
            { slug: 'substitution', title: 'Integration by substitution' },
            { slug: 'integration-by-parts', title: 'Integration by parts' },
            { slug: 'partial-fractions', title: 'Partial fractions' },
            { slug: 'improper-integrals', title: 'Improper integrals and convergence' },
            { slug: 'probability-densities', title: 'Probability densities and expected values' },
            { slug: 'monte-carlo-finance', title: 'Monte Carlo and finance applications' }
          ],
          contentStatus: "complete", mathsLevel: 'foundation', programmingLevel: 'basic', estHours: 22
        },
        {
          id: 'fc-multivariable', title: 'Multivariable calculus and partial derivatives', shortTitle: 'Multivariable',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/multivariable.html',
          description: 'Functions of several variables, partial derivatives, gradients, the chain rule in several variables and second-order conditions. Applied bridge: utility and production functions, marginal products, and gradient descent.',
          subjects: ['mathematics', 'economics'], difficulty: 'foundation',
          required: [{ topic: 'differentiation', level: 3 }], planTopics: ['multivariable-calculus', 'partial-derivatives'],
          topics: [
            { slug: 'surfaces-contours', title: 'Surfaces, contours and level curves' },
            { slug: 'partials', title: 'Partial derivatives and cross-partials' },
            { slug: 'gradient-chain', title: 'Gradients and the multivariable chain rule' },
            { slug: 'second-order', title: 'Second-order conditions and the Hessian idea' },
            { slug: 'efds-bridge', title: 'Bridge: marginal products and gradient descent' }
          ],
          contentStatus: "reviewed", mathsLevel: 'intermediate', programmingLevel: 'none', estHours: 6
        },
        {
          id: 'fc-optimisation', title: 'Optimisation, unconstrained and constrained', shortTitle: 'Optimisation',
          status: 'core', role: 'Reinforcement lesson', url: 'content/foundation-companion/optimisation.html',
          description: 'One-variable and multivariable optimisation, and constrained optimisation with Lagrange multipliers. Applied bridge: consumer choice, profit maximisation, portfolio allocation and model fitting are all this one idea.',
          subjects: ['mathematics', 'economics', 'finance'], difficulty: 'foundation',
          required: [{ topic: 'optimisation', level: 1 }], planTopics: ['optimisation', 'constrained-optimisation'],
          topics: [
            { slug: 'one-variable', title: 'One-variable optimisation recap' },
            { slug: 'multivariable', title: 'Multivariable stationary points' },
            { slug: 'lagrange', title: 'Lagrange multipliers' },
            { slug: 'interpretation', title: 'Interpreting the multiplier (shadow prices)' },
            { slug: 'efds-bridge', title: 'Bridge: consumer choice and portfolio weights' }
          ],
          contentStatus: "reviewed", mathsLevel: 'intermediate', programmingLevel: 'none', estHours: 6
        },
        {
          id: 'fc-vectors-matrices', title: 'Vectors and matrices', shortTitle: 'Vectors & matrices',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/vectors-matrices.html',
          description: 'Vector arithmetic, dot products, matrix multiplication, inverses and determinants — the mechanical toolkit, taught with portfolio weight vectors and data matrices as the running examples.',
          subjects: ['mathematics'], difficulty: 'foundation',
          required: [], planTopics: ['linear-algebra'],
          topics: [
            { slug: 'vectors', title: 'Vectors, dot products and norms' },
            { slug: 'matrix-mult', title: 'Matrix multiplication (and why order matters)' },
            { slug: 'inverse-det', title: 'Inverses and determinants' },
            { slug: 'solving-systems', title: 'Solving linear systems' },
            { slug: 'efds-bridge', title: 'Bridge: weight vectors and data matrices' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 5
        },
        {
          id: 'fc-linear-algebra', title: 'Linear algebra: the ideas that matter', shortTitle: 'Linear algebra',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/linear-algebra.html',
          description: 'Linear independence, rank, eigenvalues and eigenvectors, positive definiteness and projections — chosen because regression, covariance matrices, factor models and PCA depend on exactly these.',
          subjects: ['mathematics', 'econometrics', 'data-science'], difficulty: 'foundation',
          required: [{ topic: 'linear-algebra', level: 1 }], planTopics: ['linear-algebra'],
          topics: [
            { slug: 'independence-rank', title: 'Linear independence and rank' },
            { slug: 'eigen', title: 'Eigenvalues and eigenvectors' },
            { slug: 'quadratic-forms', title: 'Quadratic forms and positive definiteness' },
            { slug: 'projection', title: 'Projection (the geometry of least squares)' },
            { slug: 'efds-bridge', title: 'Bridge: covariance matrices, OLS, PCA' }
          ],
          contentStatus: "reviewed", mathsLevel: 'intermediate', programmingLevel: 'none', estHours: 6
        },
        {
          id: 'fc-probability', title: 'Probability foundations', shortTitle: 'Probability',
          status: 'core', role: 'EFDS application', url: 'content/foundation-companion/probability.html',
          description: 'Sample spaces, conditional probability, Bayes’ rule, discrete and continuous random variables, expectation and variance. Where your integration skills first become finance skills.',
          subjects: ['probability'], difficulty: 'foundation',
          required: [{ topic: 'algebra', level: 3 }], planTopics: ['probability'],
          topics: [
            { slug: 'axioms-counting', title: 'Sample spaces, events and counting' },
            { slug: 'conditional-bayes', title: 'Conditional probability and Bayes’ rule' },
            { slug: 'discrete-rvs', title: 'Discrete random variables' },
            { slug: 'continuous-rvs', title: 'Continuous random variables and densities' },
            { slug: 'expectation-variance', title: 'Expectation and variance' },
            { slug: 'efds-bridge', title: 'Bridge: returns as random variables' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'none', estHours: 8
        },
        {
          id: 'fc-statistical-inference', title: 'Statistical inference', shortTitle: 'Statistical inference',
          status: 'core', role: 'EFDS application', url: 'content/foundation-companion/statistical-inference.html',
          description: 'How a sample becomes a defensible claim about a population: sampling distributions and the Central Limit Theorem, estimators judged by bias, variance and mean squared error, maximum likelihood as the general recipe for turning data into parameter estimates, confidence intervals, hypothesis tests and power — and an honest account of what a p-value does and does not say, including why so many published findings fail to replicate. Every regression coefficient you will ever report carries a standard error, a confidence interval and a p-value; this module is where those three objects are built from first principles.',
          subjects: ['statistics'], difficulty: 'foundation',
          required: [{ topic: 'probability', level: 3 }], planTopics: ['statistics'],
          topics: [
            { slug: 'sampling-distributions', title: 'Sampling distributions and the Central Limit Theorem' },
            { slug: 'estimators', title: 'Estimators: bias, variance and mean squared error' },
            { slug: 'maximum-likelihood', title: 'Maximum likelihood estimation' },
            { slug: 'confidence-intervals', title: 'Confidence intervals and what they mean' },
            { slug: 'hypothesis-testing', title: 'Hypothesis tests, error types and power' },
            { slug: 'p-values-replication', title: 'P-values, their abuse, and the replication crisis' }
          ],
          contentStatus: "reviewed", mathsLevel: 'intermediate', programmingLevel: 'basic', estHours: 10
        },
        {
          id: 'fc-descriptive-statistics', title: 'Descriptive statistics', shortTitle: 'Descriptive stats',
          status: 'core', role: 'EFDS application', url: 'content/foundation-companion/descriptive-statistics.html',
          description: 'Location, spread, shape, correlation, and honest data summaries — including the standard ways summaries mislead. First applied stop for your data-analysis work.',
          subjects: ['statistics', 'data-science'], difficulty: 'foundation',
          required: [{ topic: 'algebra', level: 3 }], planTopics: ['statistics', 'data-analysis'],
          topics: [
            { slug: 'location-spread', title: 'Mean, median, variance, IQR' },
            { slug: 'shape', title: 'Skewness, kurtosis and outliers' },
            { slug: 'correlation', title: 'Covariance and correlation' },
            { slug: 'misleading', title: 'How summaries mislead' },
            { slug: 'efds-bridge', title: 'Bridge: return distributions in practice' }
          ],
          contentStatus: "reviewed", mathsLevel: 'foundation', programmingLevel: 'basic', estHours: 5
        },
        {
          id: 'fc-python', title: 'Python foundations', shortTitle: 'Python',
          status: 'core', role: 'Support lesson', url: 'content/foundation-companion/python.html',
          description: 'Syntax, data types, control flow, functions and debugging habits — every example is runnable in the browser, and every task has a collapsible solution and a challenge extension.',
          subjects: ['programming'], difficulty: 'foundation',
          required: [], planTopics: ['python'],
          topics: [
            { slug: 'syntax-types', title: 'Syntax, variables and data types' },
            { slug: 'control-flow', title: 'Conditionals and loops' },
            { slug: 'functions', title: 'Functions and scope' },
            { slug: 'collections', title: 'Lists, dicts and comprehensions' },
            { slug: 'debugging', title: 'Reading tracebacks and debugging' },
            { slug: 'efds-bridge', title: 'Bridge: your first financial calculations' }
          ],
          contentStatus: "reviewed", mathsLevel: 'none', programmingLevel: 'foundation', estHours: 8
        }
      ]
    }
    /* Year 1–3 sections are pushed by data/curriculum-years.js,
       generated from verified research (tools/gen_curriculum_years.py). */
  ]
};
