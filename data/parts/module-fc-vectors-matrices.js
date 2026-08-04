/* module-fc-vectors-matrices.js — lesson registry, flashcards and question bank
   for the "Vectors and matrices" support lesson.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["fc-vectors-matrices"] = {
  lessons: [
    { id: "fc-vectors-matrices-main",
      title: "Vectors and matrices",
      url: "content/foundation-companion/vectors-matrices.html",
      type: "reinforcement", estMinutes: 50, difficulty: "foundation",
      required: [],
      recommended: [],
      appliesTopics: ["linear-algebra"],
      domains: ["mathematics"],
      stretch: false,
      summary: "The mechanical linear-algebra toolkit — dot products as weighted sums, matrix multiplication on data matrices, 2×2 determinants and inverses, and solving linear systems — taught with portfolio weight vectors and return histories as the running examples." }
  ],
  flashcards: [
    { front: "Dot product — formula and finance reading",
      back: "\\(\\mathbf{a}\\cdot\\mathbf{b}=\\sum_{i=1}^{n}a_ib_i\\): multiply matching entries, add the signed terms. Finance reading: with weights \\(\\mathbf{w}\\) and asset returns \\(\\mathbf{r}\\), the portfolio return is \\(\\mathbf{w}\\cdot\\mathbf{r}\\) — how much of each, times how each performed, totalled.",
      type: "formula", subject: "mathematics" },
    { front: "Euclidean norm — formula",
      back: "\\(\\lVert\\mathbf{v}\\rVert=\\sqrt{\\mathbf{v}\\cdot\\mathbf{v}}=\\sqrt{v_1^2+\\dots+v_n^2}\\) — the length of the vector. Example: \\(\\lVert(3,4)\\rVert=\\sqrt{9+16}=5\\).",
      type: "formula", subject: "mathematics" },
    { front: "Matrix multiplication — definition and the dimension rule",
      back: "\\((AB)_{ij}=\\) (row \\(i\\) of \\(A\\)) \\(\\cdot\\) (column \\(j\\) of \\(B\\)). Defined only when the column count of \\(A\\) equals the row count of \\(B\\); an \\(m\\times n\\) times an \\(n\\times p\\) gives an \\(m\\times p\\). Not entrywise, and not commutative: in general \\(AB\\neq BA\\).",
      type: "definition", subject: "mathematics" },
    { front: "Data matrix — convention and what \\(X\\mathbf{w}\\) computes",
      back: "Rows are observations (days, people, firms), columns are variables (assets, regressors). If \\(X\\) is a return history and \\(\\mathbf{w}\\) a weight vector, \\(X\\mathbf{w}\\) applies the same weighted sum to every row — the portfolio's return on every day at once. This is what vectorised NumPy code (X @ w) computes.",
      type: "definition", subject: "mathematics" },
    { front: "Determinant of a \\(2\\times2\\) matrix — formula and meaning",
      back: "\\(\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc\\): main diagonal product minus off-diagonal product. Non-zero \\(\\Leftrightarrow\\) the matrix is invertible \\(\\Leftrightarrow\\) the system \\(A\\mathbf{x}=\\mathbf{b}\\) has a unique solution. Determinant zero means information is collapsed and cannot be undone.",
      type: "formula", subject: "mathematics" },
    { front: "Inverse of a \\(2\\times2\\) matrix — recipe",
      back: "\\(A^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\\), provided \\(ad-bc\\neq0\\): swap the diagonal entries, negate the off-diagonal entries, divide by the determinant. Always verify by computing \\(AA^{-1}\\) — it must give \\(I\\), and a non-zero off-diagonal entry in the product points at the exact sign that went wrong.",
      type: "formula", subject: "mathematics" },
    { front: "Linear system \\(A\\mathbf{x}=\\mathbf{b}\\) — solution routine",
      back: "Check \\(\\det A\\) first: non-zero means one solution, zero means none or infinitely many. Then eliminate a variable by substitution (or apply \\(\\mathbf{x}=A^{-1}\\mathbf{b}\\)) and substitute the answer back into both original equations. Finance instance: full investment \\(w_1+w_2=1\\) plus a return target is a \\(2\\times2\\) system for the weights.",
      type: "definition", subject: "mathematics" },
    { front: "Full-investment check — formula",
      back: "\\(\\mathbf{1}\\cdot\\mathbf{w}=1\\): dotting the weight vector with the ones vector sums the weights, and a fully invested portfolio's weights sum to \\(1\\). A free sanity check whenever a portfolio question is solved.",
      type: "formula", subject: "mathematics" }
  ],
  questions: [
    { q: "Compute the dot product \\((1,2,3)\\cdot(4,0,-2)\\).",
      choices: ["\\(-2\\)", "10", "4", "\\(-6\\)"],
      answer: 0,
      explain: "Multiply matching entries and add the signed terms: \\(1(4)+2(0)+3(-2)=4+0-6=-2\\). Answering \\(10\\) adds \\(4+0+6\\), losing the minus sign on the final term; \\(4\\) keeps only the first term; \\(-6\\) keeps only the last. A dot product uses every pair of entries and finishes with the sum.",
      subject: "mathematics" },
    { q: "Compute \\(\\det\\begin{pmatrix}7&4\\\\2&2\\end{pmatrix}\\).",
      choices: ["6", "22", "\\(-6\\)", "14"],
      answer: 0,
      explain: "The determinant is the main diagonal product minus the off-diagonal product: \\(7(2)-4(2)=14-8=6\\). Answering \\(22\\) adds \\(14+8\\) instead of subtracting; \\(-6\\) subtracts in the wrong order, \\(8-14\\); \\(14\\) stops at the diagonal product and forgets the \\(bc\\) term entirely.",
      subject: "mathematics" },
    { q: "A portfolio holds weights \\(\\mathbf{w}=(0.7,\\;0.3)\\) in two assets whose returns this month are \\(5\\%\\) and \\(-5\\%\\). The portfolio return \\(\\mathbf{w}\\cdot\\mathbf{r}\\) is:",
      choices: ["\\(2.0\\%\\)", "\\(5.0\\%\\)", "\\(0\\%\\)", "\\(3.5\\%\\)"],
      answer: 0,
      explain: "Write each signed term: \\(0.7(5)+0.3(-5)=3.5-1.5=2.0\\%\\). Answering \\(5.0\\%\\) adds \\(3.5+1.5\\), losing the minus sign on the second asset; \\(0\\%\\) averages the two returns as if the weights were equal — but the weights are \\(0.7\\) and \\(0.3\\); \\(3.5\\%\\) counts only the first asset and ignores the losing position.",
      subject: "mathematics" },
    { q: "Solve the system \\(3x+y=9\\), \\(x-y=-1\\). The value of \\(x\\) is:",
      choices: ["2", "3", "4", "\\(-2\\)"],
      answer: 0,
      explain: "Add the two equations — the \\(+y\\) and \\(-y\\) cancel: \\((3x+y)+(x-y)=9+(-1)\\), so \\(4x=8\\) and \\(x=2\\). Then from the second equation \\(2-y=-1\\), so \\(y=3\\). Substitute back into both originals: \\(3(2)+3=6+3=9\\) — matches — and \\(2-3=-1\\) — matches. The determinant check confirms uniqueness in advance: \\(\\det\\begin{pmatrix}3&1\\\\1&-1\\end{pmatrix}=3(-1)-1(1)=-4\\neq0\\).",
      subject: "mathematics" },
    { q: "The inverse of \\(\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}\\) is:",
      choices: ["\\(\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}\\)", "\\(\\begin{pmatrix}3&1\\\\5&2\\end{pmatrix}\\)", "\\(\\begin{pmatrix}2&-1\\\\-5&3\\end{pmatrix}\\)", "\\(\\begin{pmatrix}-3&1\\\\5&-2\\end{pmatrix}\\)"],
      answer: 0,
      explain: "First the determinant: \\(2(3)-1(5)=6-5=1\\), so dividing by it changes nothing. Swap the diagonal (\\(2\\leftrightarrow3\\)) and negate the off-diagonal (\\(1\\to-1\\), \\(5\\to-5\\)): \\(\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}\\). Verify: \\(\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}=\\begin{pmatrix}6-5&-2+2\\\\15-15&-5+6\\end{pmatrix}=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}=I\\). The second choice swaps without negating; the third negates without swapping; the fourth negates the wrong pair of entries.",
      subject: "mathematics" }
  ]
};
