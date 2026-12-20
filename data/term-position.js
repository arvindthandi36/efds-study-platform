/* term-position.js — where the learner actually is in the Imperial year.
   Hand-edited (or updated on request); the hubs listed in activeModules show a
   "You are here" banner with the matching week pointer. Bump `week` as term
   progresses. weekPointers: real-course week -> what to study on this platform,
   stated only where the real week topic is evidenced (file names / GTA
   alignment reports); otherwise omitted and the banner stays generic. */
window.EFDS = window.EFDS || {};
EFDS.termPosition = {
  updated: '2026-12-19',
  label: 'Year 1 · Term 1 (Autumn) · Week 2',
  week: 2,
  activeModules: [
    'y1-mathematical-foundations',
    'y1-probability-and-statistics',
    'y1-introduction-to-data-science',
    'y1-big-issues-in-economics-and-finance'
  ],
  weekPointers: {
    'y1-mathematical-foundations': {
      2: {
        topic: 'Numbers and the reals — decimal expansions, irrationality of \u221a2, fields and ordered fields, sup/inf, the Archimedean property, the Triangle Inequality and induction (week-2 lecture = notes ch. 3, 48-slide Analysis\u2013Numbers deck); the week-2 TUTORIAL still practises week-1 propositional logic and truth tables',
        note: 'Platform start: lesson 2 (Number systems and the reals) for the lecture; keep lesson 1\u2019s logic/truth-table material warm for the tutorial. Evidence: docs/gta/MF_ALIGNMENT.md.',
        lessonHref: 'content/year-1/mathematical-foundations/lesson-02-number-systems-reals.html'
      }
    },
    'y1-introduction-to-data-science': {
      2: {
        topic: 'Base R into first dplyr verbs with %>% (real course weeks 1\u20132 are base R; dplyr starts weeks 2\u20133 — per the GTA alignment of the actual handouts)',
        lessonHref: 'content/year-1/introduction-to-data-science/lesson-01-r-rstudio-and-vectors.html',
        note: 'Platform start: R strand lessons 01\u201303, then lesson 04\u2019s %>% section.'
      }
    },
    'y1-probability-and-statistics': {
      2: {
        topic: 'Conditional probability, the law of total probability, Bayes\u2019 rule and independence (week-2 lecture = slides 2, Larsen & Marx 2.4\u20132.5); the week-2 tutorial reviews Problem Set 1 (set algebra and counting) and sets PS2 (independence proofs, Bayes)',
        lessonHref: 'content/foundation-companion/probability/lesson-02-conditional-independence.html',
        note: 'Platform start: companion lessons 2 (Conditional probability and independence) and 3 (Bayes and base rates); lesson 1\u2019s axioms/counting is the PS1 territory the tutorial reviews. Evidence: docs/gta/PS_ALIGNMENT.md.'
      }
    },
    'y1-big-issues-in-economics-and-finance': {
      2: {
        topic: 'Early-term contemporary issues (no course archive exists for this module; pointer is platform-structural only)',
        lessonHref: 'content/year-1/big-issues-in-economics-and-finance.html',
        note: 'Platform start: the hub\u2019s first two issue sections. No real-course materials supplied for this module.'
      }
    }
  }
};
