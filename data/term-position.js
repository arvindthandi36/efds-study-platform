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
        topic: 'Logic (real course week 2; week 1 was set theory — per the course file names)',
        note: 'Platform start: the Mathematical Foundations hub\u2019s logic and proof material (lesson 1, Logic, sets and proof) plus the hub mini-lessons.',
        lessonHref: 'content/year-1/mathematical-foundations/lesson-01-logic-sets-proof.html'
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
        topic: 'Early probability (exact week-2 lecture content unverified until the slide PDFs are readable)',
        lessonHref: 'content/foundation-companion/probability/lesson-01-axioms-counting.html',
        note: 'Platform start: probability axioms and counting, then conditional probability. Will be aligned to the real slides once PDF reading is available.'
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
