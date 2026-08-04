/* module-y1-data-structures-and-algorithms.lessons.js — Stage A lesson registry
   additions for the Year 1 "Data Structures and Algorithms" module.
   Appends to the lessons array initialised by
   module-y1-data-structures-and-algorithms.js.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};

EFDS.moduleData["y1-data-structures-and-algorithms"].lessons.push({
  id: "y1-data-structures-and-algorithms-l01",
  title: "Complexity analysis and big-O in practice",
  url: "content/year-1/data-structures-and-algorithms/lesson-01-complexity-big-o.html",
  type: "application", estMinutes: 65, difficulty: "introductory",
  required: [{ topic: "python", level: 2 }],
  recommended: [],
  appliesTopics: ["python", "data-analysis"],
  domains: ["programming"],
  stretch: false,
  summary: "Counting operations exactly, big-O, big-Omega and big-Theta with the limit test, best, average and worst case, the amortised cost of list append derived from the doubling argument, the real cost of list versus set membership, dictionary lookup, sorting and pandas joins, the binary-search and merge-sort recurrences, space complexity, and a log-log timing experiment that recovers the empirical growth exponent."
});
