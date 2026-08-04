/* ============================================================
   current-plan.js — seed structure for the user's EXISTING
   mathematics / quantitative-finance preparation plan.
   The platform never overwrites this file; the live, editable
   copy lives in localStorage (key efds:v1:plan) and is seeded
   from this structure on first run. Export/import round-trips
   it as JSON (current-plan.json).

   status levels (self-assessed, set via onboarding or plan editor):
     null = not yet assessed
     0 = Not studied
     1 = Currently studying
     2 = Understand with help
     3 = Mostly confident
     4 = Can solve independently
     5 = Can explain to someone else
   ============================================================ */
window.EFDS = window.EFDS || {};

EFDS.STATUS_LABELS = [
  'Not studied',
  'Currently studying',
  'Understand with help',
  'Mostly confident',
  'Can solve independently',
  'Can explain to someone else'
];

EFDS.defaultPlan = {
  schemaVersion: 1,
  name: 'Mathematics & quantitative-finance preparation',
  note: 'This is your main learning sequence. The EFDS companion sits on top of it and never replaces it.',
  topics: [
    // ---- algebra & precalculus ----
    { id: 'algebra',                  name: 'Algebra',                        subject: 'mathematics', order: 10,  prereqs: [] },
    { id: 'functions-graphs',         name: 'Functions and graphs',           subject: 'mathematics', order: 20,  prereqs: ['algebra'] },
    { id: 'limits',                   name: 'Limits',                         subject: 'mathematics', order: 30,  prereqs: ['functions-graphs'] },
    { id: 'continuity',               name: 'Continuity',                     subject: 'mathematics', order: 40,  prereqs: ['limits'] },
    // ---- differentiation ----
    { id: 'differentiation',          name: 'Differentiation (first principles & basic rules)', subject: 'mathematics', order: 50, prereqs: ['limits'] },
    { id: 'product-rule',             name: 'Product rule',                   subject: 'mathematics', order: 60,  prereqs: ['differentiation'] },
    { id: 'quotient-rule',            name: 'Quotient rule',                  subject: 'mathematics', order: 70,  prereqs: ['differentiation'] },
    { id: 'chain-rule',               name: 'Chain rule',                     subject: 'mathematics', order: 80,  prereqs: ['differentiation'] },
    { id: 'implicit-differentiation', name: 'Implicit differentiation',       subject: 'mathematics', order: 90,  prereqs: ['chain-rule'] },
    { id: 'logarithmic-differentiation', name: 'Logarithmic differentiation', subject: 'mathematics', order: 100, prereqs: ['chain-rule'] },
    { id: 'derivative-applications',  name: 'Applications of derivatives',    subject: 'mathematics', order: 110, prereqs: ['chain-rule'] },
    { id: 'curve-sketching',          name: 'Curve sketching',                subject: 'mathematics', order: 120, prereqs: ['derivative-applications'] },
    { id: 'optimisation',             name: 'Optimisation (one variable)',    subject: 'mathematics', order: 130, prereqs: ['derivative-applications'] },
    { id: 'mean-value-theorem',       name: 'Mean Value Theorem',             subject: 'mathematics', order: 140, prereqs: ['continuity', 'differentiation'] },
    { id: 'rolles-theorem',           name: "Rolle's Theorem",                subject: 'mathematics', order: 150, prereqs: ['mean-value-theorem'] },
    { id: 'linear-approximation',     name: 'Linear approximation',           subject: 'mathematics', order: 160, prereqs: ['differentiation'] },
    { id: 'newton-raphson',           name: 'Newton–Raphson method',          subject: 'mathematics', order: 170, prereqs: ['linear-approximation'] },
    // ---- integration ----
    { id: 'riemann-sums',             name: 'Riemann sums',                   subject: 'mathematics', order: 180, prereqs: ['limits'] },
    { id: 'definite-integration',     name: 'Definite integration',           subject: 'mathematics', order: 190, prereqs: ['riemann-sums'] },
    { id: 'ftc',                      name: 'Fundamental Theorem of Calculus', subject: 'mathematics', order: 200, prereqs: ['definite-integration', 'differentiation'] },
    { id: 'substitution',             name: 'Integration by substitution',    subject: 'mathematics', order: 210, prereqs: ['ftc', 'chain-rule'] },
    { id: 'integration-by-parts',     name: 'Integration by parts',           subject: 'mathematics', order: 220, prereqs: ['substitution', 'product-rule'] },
    { id: 'partial-fractions',        name: 'Partial fractions',              subject: 'mathematics', order: 230, prereqs: ['substitution', 'algebra'] },
    { id: 'improper-integrals',       name: 'Improper integrals',             subject: 'mathematics', order: 240, prereqs: ['ftc', 'limits'] },
    { id: 'sequences-series',         name: 'Sequences and series',           subject: 'mathematics', order: 250, prereqs: ['limits'] },
    // ---- multivariable ----
    { id: 'multivariable-calculus',   name: 'Multivariable calculus',         subject: 'mathematics', order: 260, prereqs: ['ftc'] },
    { id: 'partial-derivatives',      name: 'Partial derivatives',            subject: 'mathematics', order: 270, prereqs: ['multivariable-calculus'] },
    { id: 'constrained-optimisation', name: 'Constrained optimisation (Lagrange)', subject: 'mathematics', order: 280, prereqs: ['partial-derivatives', 'optimisation'] },
    // ---- linear algebra, probability, statistics ----
    { id: 'linear-algebra',           name: 'Linear algebra (vectors & matrices)', subject: 'mathematics', order: 290, prereqs: ['algebra'] },
    { id: 'probability',              name: 'Probability',                    subject: 'probability', order: 300, prereqs: ['algebra', 'sequences-series'] },
    { id: 'statistics',               name: 'Statistics',                     subject: 'statistics',  order: 310, prereqs: ['probability'] },
    { id: 'econometrics',             name: 'Econometrics foundations',       subject: 'econometrics', order: 320, prereqs: ['statistics', 'linear-algebra'] },
    // ---- computing & applications ----
    { id: 'python',                   name: 'Python',                         subject: 'programming', order: 330, prereqs: [] },
    { id: 'data-analysis',            name: 'Data analysis (NumPy / pandas)', subject: 'data-science', order: 340, prereqs: ['python'] },
    { id: 'quant-finance-applications', name: 'Quantitative-finance applications', subject: 'quant-finance', order: 350, prereqs: ['probability', 'statistics', 'python'] }
  ].map(function (t) {
    // Fields every plan topic carries. Nothing is pre-completed:
    // no fake scores, no fake activity.
    return Object.assign({
      status: null,            // see EFDS.STATUS_LABELS; null = not assessed
      confidence: null,        // 0–5, set by you
      dateStarted: null,
      dateCompleted: null,
      scores: [],              // assessment scores, e.g. [{date, assessment, pct}]
      notes: '',
      mistakes: [],            // [{date, pattern, note}]
      revisionPriority: 'none',// none | low | medium | high
      relatedEfds: [],         // module/lesson ids you have linked
      relatedProjects: [],
      relatedInterview: [],
      readyForApplication: false
    }, t);
  })
};
