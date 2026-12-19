/* module-y1-data-structures-and-algorithms.js — module overview lesson,
   flashcards and question bank for the Year 1 "Data Structures and
   Algorithms" module page. Concatenated into data/generated.js by
   tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y1-data-structures-and-algorithms"] = {
  lessons: [
    { id: "y1-data-structures-and-algorithms-overview",
      title: "Data Structures and Algorithms — module overview & core lessons",
      url: "content/year-1/data-structures-and-algorithms.html",
      type: "application", estMinutes: 60, difficulty: "introductory",
      required: [{ topic: "python", level: 2 }],
      recommended: [],
      appliesTopics: ["python"],
      domains: ["programming", "data-science", "mathematics"],
      stretch: false,
      summary: "Complexity analysis with linear versus binary search, insertion versus merge sort, and Dijkstra's shortest paths — all with runnable instrumented Python, plus an as-of market-data lookup case study." }
  ],
  flashcards: [
    { front: "Big-O notation",
      back: "\\(T(n) = O(g(n))\\) if \\(T(n) \\le c\\,g(n)\\) for some constant \\(c > 0\\) and all sufficiently large \\(n\\): cost measured by growth rate as input size grows, discarding constant factors and lower-order terms.",
      type: "definition", subject: "programming" },
    { front: "Binary search worst case — formula",
      back: "At most \\(\\lfloor\\log_2 n\\rfloor + 1\\) probes on a sorted list of \\(n\\) items — 20 probes for a million items, 30 for a billion. Precondition: the data must be sorted.",
      type: "formula", subject: "programming" },
    { front: "Insertion sort comparison counts — formula",
      back: "Worst case (reversed input): \\(\\dfrac{n(n-1)}{2}\\) comparisons, i.e. \\(O(n^2)\\); best case (already sorted): \\(n - 1\\) comparisons, i.e. \\(O(n)\\) — which is why it excels on nearly-sorted data.",
      type: "formula", subject: "programming" },
    { front: "Merge sort complexity — formula",
      back: "Recurrence \\(T(n) = 2\\,T(n/2) + O(n)\\), giving \\(O(n\\log n)\\) comparisons in every case (\\(\\log_2 n\\) levels, linear merge work per level), at the price of \\(O(n)\\) auxiliary space.",
      type: "formula", subject: "programming" },
    { front: "Python list vs dict/set operation costs",
      back: "List: index \\(O(1)\\), append amortised \\(O(1)\\), membership and front-insertion \\(O(n)\\). Dict/set: membership, insert and delete average \\(O(1)\\) via hashing (keys must be hashable).",
      type: "definition", subject: "programming" },
    { front: "Adjacency list",
      back: "A graph representation storing, for each vertex, the list of its (neighbour, weight) pairs — space \\(O(V + E)\\), the standard choice for sparse graphs and the input format for Dijkstra's algorithm.",
      type: "definition", subject: "programming" },
    { front: "Dijkstra's algorithm — cost and precondition",
      back: "Computes single-source shortest paths in \\(O((V+E)\\log V)\\) with a binary heap, settling each vertex cheapest-first. Requires non-negative edge weights; with negative edges use Bellman–Ford.",
      type: "definition", subject: "programming" },
    { front: "Loop invariant",
      back: "A property a loop preserves at every iteration, used to argue code correct — for binary search: 'if the target is present, it lies within [lo, hi]'. Checking the invariant on tiny inputs is the fastest way to find off-by-one bugs.",
      type: "definition", subject: "programming" },
    /* Ground-truth aligned, December 2026 — the five cards below serve the
       delivered course's examinable weeks 2 (bisection), 7 (BFS), 8 (heaps)
       and 9 (greedy/knapsack), per docs/gta/DSA_ALIGNMENT.md fix 9; authored
       in GTA batch, pending independent verification. */
    { front: "Exchange argument (greedy correctness)",
      back: "The standard proof that a greedy rule is optimal: take any optimal solution that disagrees with greedy, swap in the greedy choice without making it worse, repeat until it becomes greedy's solution. Works for earliest-finish interval scheduling and fractional knapsack; where no exchange goes through (0/1 knapsack, general coin change), greedy carries no warranty.",
      type: "definition", subject: "programming" },
    { front: "Fractional vs 0/1 knapsack",
      back: "Divisible cargo: greedy by value density (value/weight), \\(O(n\\log n)\\), provably optimal by exchange. Indivisible items: the same density rule can be beaten — on a verified 4-item, 40 kg instance it scores 165 against the true optimum 170 — so 0/1 knapsack needs dynamic programming or search. Divisibility is the boundary.",
      type: "definition", subject: "programming" },
    { front: "BFS vs Dijkstra — which search when?",
      back: "All edges equal (hops, links): breadth-first search — a queue, layers outward, first sighting = fewest edges, \\(O(V+E)\\). Non-negative varying weights: Dijkstra with a heap, \\(O((V+E)\\log V)\\). Dijkstra on an unweighted graph is correct but pays a needless log factor; BFS on weighted edges is simply wrong.",
      type: "definition", subject: "programming" },
    { front: "Binary heap — layout and push/pop costs — formula",
      back: "Array-stored complete tree: children of index \\(i\\) at \\(2i+1\\) and \\(2i+2\\), parent at \\(\\lfloor(i-1)/2\\rfloor\\); every parent \\(\\le\\) its children. Peek min \\(O(1)\\); push (sift up) and pop (sift down) each walk one root-to-leaf path of height \\(\\lfloor\\log_2 n\\rfloor\\), so \\(O(\\log n)\\) — about 20 swaps at a million entries.",
      type: "formula", subject: "programming" },
    { front: "Bisection search — tolerance and iteration count — formula",
      back: "Root-finding on a monotone continuous function: keep a bracket \\([lo, hi]\\) containing the crossing, halve on the midpoint's sign, terminate on \\(hi - lo < tol\\) — never on float equality, which hangs. Iterations: \\(\\lceil\\log_2((hi-lo)/tol)\\rceil\\) — a width-1 bracket to \\(10^{-6}\\) takes 20.",
      type: "formula", subject: "programming" }
  ],
  questions: [
    { q: "What is the worst-case number of loop iterations for binary search on a sorted array of 4,096 items?",
      choices: ["12", "13", "64", "4096"],
      answer: 1,
      explain: "\\(4096 = 2^{12}\\), so the worst case is \\(\\lfloor\\log_2 4096\\rfloor + 1 = 12 + 1 = 13\\) iterations. The answer 12 forgets the final probe on a one-element bracket (needed when the target is absent); 64 is \\(\\sqrt{4096}\\); 4096 is linear search.",
      subject: "programming" },
    { q: "A function contains a loop over all \\(n\\) items, and inside it another loop over all \\(n\\) items. Its running time is:",
      choices: ["\\(O(n)\\), because each loop is linear",
                "\\(O(2n)\\), which simplifies to \\(O(n)\\)",
                "\\(O(n^2)\\), because nested loops multiply",
                "\\(O(n\\log n)\\)"],
      answer: 2,
      explain: "The inner loop's \\(O(n)\\) body runs once per outer iteration, so total work is \\(n \\times n = n^2\\). Sequential loops add (\\(O(n) + O(n) = O(n)\\)); nested loops multiply. \\(O(n\\log n)\\) would need the inner range to shrink geometrically, as in merge sort's recursion.",
      subject: "programming" },
    { q: "Checking whether an item belongs to a Python set costs on average:",
      choices: ["\\(O(1)\\)", "\\(O(\\log n)\\)", "\\(O(n)\\)", "\\(O(n\\log n)\\)"],
      answer: 0,
      explain: "Sets are hash tables: the item's hash locates its bucket directly, so membership is average \\(O(1)\\) regardless of the set's size. \\(O(\\log n)\\) is binary search in a sorted array; \\(O(n)\\) is membership in an unsorted list — which is why universe lookups in data pipelines should use sets, not lists.",
      subject: "programming" },
    { q: "Dijkstra's algorithm is guaranteed correct only when:",
      choices: ["The graph is undirected",
                "All edge weights are non-negative",
                "The graph has no cycles",
                "There is a unique shortest path"],
      answer: 1,
      explain: "The algorithm settles each vertex the moment it is popped with the smallest tentative distance, relying on the fact that extending a path never reduces its cost. A negative edge breaks that guarantee. Direction, cycles with non-negative weights, and tied paths are all handled correctly; negative weights call for Bellman–Ford.",
      subject: "programming" },
    { q: "Which data structure serves items in last-in, first-out (LIFO) order?",
      choices: ["Queue", "Stack", "Sorted list", "Hash table"],
      answer: 1,
      explain: "A stack pushes and pops at the same end, so the most recently added item leaves first — the discipline behind function-call frames and undo histories. A queue is the opposite, first-in first-out; sorted lists serve by ordering and hash tables have no serving order at all.",
      subject: "programming" },
    /* Ground-truth aligned, December 2026 — three answer-generation items in
       the written exam's claim-plus-justification style (no choices; state
       the answer, then justify), per docs/gta/DSA_ALIGNMENT.md fix 9;
       authored in GTA batch, pending independent verification. */
    { q: "True or false, with a two-sentence justification: an algorithm whose worst case is \\(O(n\\log n)\\) runs faster than one whose worst case is \\(O(n^2)\\) on every input.",
      answer: "False. Asymptotic bounds compare growth rates for large n and say nothing about any particular input size — the quadratic algorithm's constants can make it faster on small inputs (and big-O is only an upper bound on the worst case, not a running time). The honest claim: for all sufficiently large n, the \\(O(n\\log n)\\) algorithm's worst case is better.",
      explain: "The written exam rewards exactly this discrimination: 'asymptotically better' means better beyond some input size \\(n_0\\), not better everywhere. Lesson 1's limit test makes the comparison precise, and its timing section shows a quadratic routine beating a linearithmic one at small n.",
      subject: "programming" },
    { q: "Your Dijkstra implementation's frontier heap holds a million entries. State the cost of one pop and justify it in one sentence.",
      answer: "\\(O(\\log n)\\) — about 20 swaps: the pop moves the last array element to the root and sifts it down one root-to-leaf path, whose length is the tree's height \\(\\lfloor\\log_2 10^6\\rfloor = 19\\).",
      explain: "The heap is a complete binary tree stored in an array, so its height is \\(\\lfloor\\log_2 n\\rfloor\\) and every repair walks at most one such path. That is why 'pop the node with the lowest score' stays cheap however large the frontier grows, and why Dijkstra's total is \\(O((V+E)\\log V)\\).",
      subject: "programming" },
    { q: "A till offers coins of value 1, 3 and 4. Show by computation that take-the-largest-coin fails to minimise the number of coins for a charge of 6, and state what the failure teaches about greedy algorithms.",
      answer: "Greedy pays 4, then 1, then 1 — three coins — while 3 + 3 pays with two (both verified by enumeration). Teaching: a greedy rule is a conjecture, not a guarantee; it needs an exchange or stays-ahead argument for the specific problem, or a counterexample like this one will beat it.",
      explain: "Greedy coin change happens to be optimal for canonical systems such as British coinage, which is why the failure surprises people — the correctness belongs to the denomination structure, not to the greedy idea. Hub mini-lesson 5 gives the exchange argument that works (interval scheduling, fractional knapsack) and the cases that break (coin change, 0/1 knapsack).",
      subject: "programming" }
  ]
};
