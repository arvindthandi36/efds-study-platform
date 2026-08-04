/* ============================================================
   subjects.js — subject-based navigation areas.
   ============================================================ */
window.EFDS = window.EFDS || {};

EFDS.subjects = [
  { id: 'mathematics',    title: 'Mathematics',             icon: '∑',  page: 'subject-mathematics.html',
    blurb: 'The mathematical spine of the whole programme: algebra, calculus, linear algebra and optimisation, always taught with the finance and economics applications in view. This subject area is deliberately built around your existing main-plan sequence — most pages here reinforce or extend what you are already studying rather than restarting it.' },
  { id: 'economics',      title: 'Economics',               icon: '⚖️', page: 'subject-economics.html',
    blurb: 'Micro and macro from principles to policy evaluation: consumer and producer theory, markets, game theory, welfare, growth and monetary economics. Economics is where your calculus earns its keep — marginal analysis, elasticities and constrained optimisation appear from the first lesson.' },
  { id: 'finance',        title: 'Finance',                 icon: '🏦', page: 'subject-finance.html',
    blurb: 'From the time value of money to portfolio theory, asset pricing, fixed income, derivatives and risk management. Each model states its prerequisites from your main plan and unlocks when you are ready for the mathematics it uses.' },
  { id: 'probability',    title: 'Probability',             icon: '🎲', page: 'subject-probability.html',
    blurb: 'Random variables, distributions, expectation and dependence — the language in which risk, returns and statistical inference are written. Integration from your main plan maps directly onto continuous distributions and expected values here.' },
  { id: 'statistics',     title: 'Statistics',              icon: '📐', page: 'subject-statistics.html',
    blurb: 'Sampling, estimation, confidence intervals, hypothesis testing and maximum likelihood: the machinery for learning from data honestly, including how each method fails.' },
  { id: 'econometrics',   title: 'Econometrics',            icon: '📉', page: 'subject-econometrics.html',
    blurb: 'Regression and causal inference: what each method identifies, under what assumptions, how to implement it, and how to explain it in an interview. The heart of empirical economics.' },
  { id: 'data-science',   title: 'Data science',            icon: '📊', page: 'subject-data-science.html',
    blurb: 'Cleaning, exploring and visualising data with NumPy, pandas and Matplotlib, plus SQL, APIs, reproducibility and responsible practice.' },
  { id: 'programming',    title: 'Programming',             icon: '🐍', page: 'subject-programming.html',
    blurb: 'Python from syntax to object-oriented design, debugging, Git and computational thinking — every lesson has runnable, commented code and tasks with collapsible solutions.' },
  { id: 'machine-learning', title: 'Machine learning',      icon: '🤖', page: 'subject-machine-learning.html',
    blurb: 'Regression, classification, trees and ensembles, clustering, regularisation, cross-validation, calibration and model evaluation — with the bias–variance trade-off and responsible-use questions treated as first-class content.' },
  { id: 'quant-finance',  title: 'Quantitative finance',    icon: '📈', page: 'subject-quant-finance.html',
    blurb: 'Where everything converges: volatility, Value at Risk, expected shortfall, option pricing, factor research and backtesting. Almost everything here has prerequisites — pages stay locked until your plan says you are ready.' }
];
