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

/* Repair batch G2, 7 August 2026: lesson 02 added, serving the second half of
   the published Python bullet — "file operations, exceptions, classes and
   object-oriented programming, the Python standard library" — previously
   taught nowhere on the platform, plus the assertions/tests layer of the
   good-programming-practices bullet. */
EFDS.moduleData["y1-data-structures-and-algorithms"].lessons.push({
  id: "y1-data-structures-and-algorithms-l02",
  title: "Python in the large: files, exceptions, classes and the standard library",
  url: "content/year-1/data-structures-and-algorithms/lesson-02-python-files-exceptions-classes-stdlib.html",
  type: "core", estMinutes: 75, difficulty: "introductory",
  required: [{ topic: "python", level: 2 }],
  recommended: [],
  appliesTopics: ["python", "data-analysis"],
  domains: ["programming", "finance"],
  stretch: false,
  officialTopics: ["collections-files-exceptions", "object-oriented-programming", "python-standard-library", "debugging-and-good-practice"],
  summary: "File operations with the with statement and the csv module on a dirty trade file, exceptions caught narrowly and raised deliberately with the try/except/else/finally grammar traced, classes and object-oriented programming built around a Position/Portfolio design that defends its own invariant, a working tour of the standard library (collections, statistics, datetime, csv/json, pathlib, bisect/heapq), and the good-practice layer of assertions and a three-case test suite. Authored in the August 2026 repair batch (G2); independently verified August 2026."
});
