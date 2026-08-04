/* ============================================================
   mistake-patterns.js — taxonomy of recurring mistake patterns.
   Quiz questions may tag wrong answers with a pattern id; the
   engine counts occurrences and recommends targeted revision.
   ============================================================ */
window.EFDS = window.EFDS || {};

EFDS.mistakePatterns = [
  { id: 'sign-error',            name: 'Sign errors',                          advice: 'Slow down at every subtraction and negative exponent; rewrite “minus a negative” explicitly before simplifying.', revisionTopics: ['algebra'] },
  { id: 'wrong-limits',          name: 'Incorrect integration limits',         advice: 'When substituting, transform the limits at the same time as the variable — never carry old limits into a new variable.', revisionTopics: ['substitution', 'definite-integration'] },
  { id: 'missing-chain-factor',  name: 'Missing chain-rule factors',           advice: 'After differentiating any composite function, ask: “what is the inside function, and did I multiply by its derivative?”', revisionTopics: ['chain-rule'] },
  { id: 'deriv-integral-confusion', name: 'Confusing derivative and integral formulas', advice: 'Keep a two-column formula sheet (derivative | antiderivative) and check direction before applying a rule.', revisionTopics: ['differentiation', 'ftc'] },
  { id: 'conditions-ignored',    name: 'Using formulas without checking conditions', advice: 'Before using a theorem or formula, state its conditions in one line and verify each against the question.', revisionTopics: ['mean-value-theorem', 'improper-integrals'] },
  { id: 'algebra-slip',          name: 'Algebra mistakes',                     advice: 'Expand and factorise on separate lines; substituting a numeric check value catches most slips in seconds.', revisionTopics: ['algebra'] },
  { id: 'inequality-direction',  name: 'Incorrect inequality direction',       advice: 'Multiplying or dividing by a negative flips the inequality — annotate the flip every time it happens.', revisionTopics: ['algebra'] },
  { id: 'notation-misread',      name: 'Misunderstanding notation',            advice: 'Translate each symbol into words before manipulating; ambiguity in notation is a prompt to define terms, not guess.', revisionTopics: ['functions-graphs'] },
  { id: 'probability-misinterpretation', name: 'Incorrect interpretation of probability', advice: 'Write the event in set notation and identify whether you need a joint, marginal or conditional probability before computing.', revisionTopics: ['probability'] },
  { id: 'code-syntax',           name: 'Code syntax mistakes',                 advice: 'Read the full traceback bottom-up; the last line names the error, the lines above locate it.', revisionTopics: ['python'] },
  { id: 'data-leakage',          name: 'Data leakage',                         advice: 'Any transformation fitted on data must be fitted on the training split only — pipelines make this automatic.', revisionTopics: ['data-analysis'] },
  { id: 'causal-misinterpretation', name: 'Incorrect causal interpretation',   advice: 'A regression coefficient is a comparison, not an effect, unless the identification assumptions hold — name the assumption before the claim.', revisionTopics: ['econometrics'] },
  { id: 'units-scaling',         name: 'Units and scaling errors',             advice: 'Carry units through every step; percentages, decimals and basis points must be converted explicitly.', revisionTopics: ['quant-finance-applications'] },
  { id: 'compounding-convention', name: 'Mixing compounding conventions',      advice: 'State the compounding convention (annual, periodic, continuous) before writing any discounting formula.', revisionTopics: ['quant-finance-applications'] }
];
