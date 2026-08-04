/* ============================================================
   mappings.js — the visible mathematics-to-EFDS application map.
   Each mapping: main-plan topic → applications, each with a
   minimum prerequisite level, lesson link, example, and links
   into assessments / interview cards / projects.
   ============================================================ */
window.EFDS = window.EFDS || {};

EFDS.mappings = [
  {
    topic: 'algebra',
    applications: [
      { area: 'Equilibrium models', minLevel: 3,
        text: 'Setting demand equal to supply and solving for price and quantity is pure simultaneous-equation algebra.',
        example: 'Solve \\(Q_d = 60 - 2P\\), \\(Q_s = 4P\\) to get \\(P^* = 10\\), \\(Q^* = 40\\).',
        url: 'content/foundation-companion/algebra.html' },
      { area: 'Regression notation', minLevel: 3,
        text: 'Reading \\(y_i = \\beta_0 + \\beta_1 x_i + u_i\\) fluently is an algebra skill before it is a statistics skill.',
        interviewCard: 'omitted-variable-bias' },
      { area: 'Portfolio equations', minLevel: 3,
        text: 'Weights that sum to one, expected return as a weighted average — the accounting identities of portfolios.',
        example: '\\(r_p = w r_A + (1-w) r_B\\).', project: 'portfolio-optimisation' }
    ]
  },
  {
    topic: 'functions-graphs',
    applications: [
      { area: 'Supply and demand', minLevel: 3,
        text: 'Curves, shifts and intersections — the first diagrams of microeconomics are function graphs read economically.',
        url: 'content/foundation-companion/functions-graphs.html' },
      { area: 'Payoff diagrams', minLevel: 3,
        text: 'Option payoffs are piecewise-linear functions; combining them is function addition you can see.',
        example: 'A long call: \\(\\max(S - K, 0)\\).', interviewCard: 'option-pricing' },
      { area: 'Loss functions', minLevel: 3,
        text: 'Machine learning fits models by minimising a loss function — recognising its shape tells you how errors are punished.',
        interviewCard: 'overfitting' }
    ]
  },
  {
    topic: 'differentiation',
    applications: [
      { area: 'Marginal cost and marginal revenue', minLevel: 2,
        text: 'Every “marginal” in economics is a derivative; profit maximisation is where two derivatives meet.',
        example: '\\(MC(q) = C\'(q)\\).', url: 'content/foundation-companion/derivative-applications.html' },
      { area: 'Elasticity', minLevel: 3,
        text: 'Price elasticity is a scaled derivative: \\(\\varepsilon = \\frac{dQ}{dP}\\cdot\\frac{P}{Q}\\).' },
      { area: 'Optimisation', minLevel: 3,
        text: 'First-order conditions turn “find the best” questions into “solve the derivative equals zero” questions.',
        url: 'content/foundation-companion/optimisation.html' },
      { area: 'Gradient-based learning', minLevel: 3,
        text: 'Gradient descent updates parameters against the derivative of the loss — the chain rule is what backpropagation automates.' }
    ]
  },
  {
    topic: 'optimisation',
    applications: [
      { area: 'Consumer choice', minLevel: 3,
        text: 'Maximise utility subject to a budget: the canonical constrained-optimisation problem of microeconomics.' },
      { area: 'Profit maximisation', minLevel: 2,
        text: 'One-variable optimisation over output; available before you touch partial derivatives.',
        url: 'content/foundation-companion/derivative-applications.html' },
      { area: 'Portfolio allocation', minLevel: 3,
        text: 'Choosing weights to minimise variance for a target return — constrained optimisation with a covariance matrix.',
        project: 'portfolio-optimisation', interviewCard: 'portfolio-optimisation' },
      { area: 'Model fitting', minLevel: 3,
        text: 'Least squares literally minimises a sum of squared residuals — estimation is optimisation.' }
    ]
  },
  {
    topic: 'definite-integration',
    applications: [
      { area: 'Consumer surplus', minLevel: 3,
        text: 'Surplus is the area between the demand curve and the price line — a definite integral you can draw.',
        example: '\\(CS = \\int_0^{Q^*} \\big(P_d(q) - P^*\\big)\\,dq\\).' },
      { area: 'Expected values', minLevel: 3,
        text: 'For continuous random variables, \\(E[X] = \\int x f(x)\\,dx\\): expectation is integration against a density.',
        url: 'content/foundation-companion/probability.html' },
      { area: 'Probability distributions', minLevel: 3,
        text: 'Probabilities are areas under densities; the CDF is an accumulated integral.', interviewCard: 'value-at-risk' },
      { area: 'Continuous-time finance foundations', minLevel: 4,
        text: 'Discounting continuous cash flows and integrating over outcomes underlie bond mathematics and option pricing.' }
    ]
  },
  {
    topic: 'substitution',
    applications: [
      { area: 'Probability density functions', minLevel: 3,
        text: 'Verifying a density integrates to one, or finding moments, usually runs through a substitution.',
        example: '\\(\\int_0^\\infty \\lambda e^{-\\lambda x} dx = 1\\) via \\(u = \\lambda x\\).',
        url: 'content/foundation-companion/integration.html' },
      { area: 'Transformed variables', minLevel: 3,
        text: 'The change-of-variables idea in probability is substitution with a Jacobian bolted on.' }
    ]
  },
  {
    topic: 'linear-algebra',
    applications: [
      { area: 'Regression', minLevel: 3,
        text: 'OLS in matrix form, \\(\\hat\\beta = (X^\\top X)^{-1} X^\\top y\\), is a projection of y onto the column space of X.',
        url: 'content/foundation-companion/linear-algebra.html' },
      { area: 'Covariance matrices', minLevel: 3,
        text: 'Portfolio variance is the quadratic form \\(w^\\top \\Sigma w\\) — positive definiteness is why variance cannot go negative.',
        project: 'portfolio-optimisation' },
      { area: 'Factor models', minLevel: 3,
        text: 'Returns decomposed into factor exposures times factor returns — a matrix product with an economic story.',
        project: 'factor-investing', interviewCard: 'capm' },
      { area: 'Machine learning', minLevel: 3,
        text: 'PCA is an eigendecomposition of the covariance matrix; regularisation penalises the norm of a coefficient vector.',
        interviewCard: 'regularisation' }
    ]
  },
  {
    topic: 'probability',
    applications: [
      { area: 'Risk', minLevel: 3,
        text: 'Value at Risk and expected shortfall are statements about the quantiles and tail expectations of a loss distribution.',
        interviewCard: 'value-at-risk', project: 'var-engine' },
      { area: 'Asset returns', minLevel: 2,
        text: 'Treating returns as random variables is the founding move of quantitative finance.' },
      { area: 'Bayesian reasoning', minLevel: 3,
        text: 'Updating beliefs with data via Bayes’ rule — from spam filters to default prediction.' },
      { area: 'Classification uncertainty', minLevel: 3,
        text: 'A classifier outputs probabilities; calibration asks whether those probabilities mean what they claim.',
        interviewCard: 'calibration' }
    ]
  },
  {
    topic: 'statistics',
    applications: [
      { area: 'Estimation', minLevel: 3,
        text: 'Point estimates, standard errors and the sampling distributions that justify them.' },
      { area: 'Hypothesis testing', minLevel: 3,
        text: 'Formal rules for deciding whether an effect is distinguishable from noise — and the false-positive cost of the rule.',
        interviewCard: 'false-positives' },
      { area: 'Econometrics', minLevel: 3,
        text: 'Regression inference, robust standard errors, and the causal designs built on top of them.',
        interviewCard: 'difference-in-differences' },
      { area: 'Model validation', minLevel: 3,
        text: 'Out-of-sample thinking: cross-validation, backtesting, calibration curves.', interviewCard: 'cross-validation' }
    ]
  },
  {
    topic: 'python',
    applications: [
      { area: 'Data cleaning', minLevel: 2,
        text: 'Loading, filtering, reshaping and sanity-checking data — the unglamorous 60% of every project.',
        url: 'content/foundation-companion/python.html' },
      { area: 'Modelling', minLevel: 3,
        text: 'From OLS with statsmodels to scikit-learn pipelines.' },
      { area: 'Simulation', minLevel: 3,
        text: 'Monte Carlo: simulate the randomness you cannot solve analytically, then average.', project: 'var-engine' },
      { area: 'Backtesting', minLevel: 3,
        text: 'Replaying a trading rule through history, without letting the future leak into the past.',
        project: 'strategy-backtest', interviewCard: 'overfitting' }
    ]
  }
];
