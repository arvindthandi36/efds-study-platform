/* assessments-general-diagnostics.js — platform-wide diagnostic tests
   (probability & statistics; Python & data analysis). Not tied to a single
   module. Concatenated into data/assessments.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.diagnostics.push({
  title: "Probability & statistics diagnostic",
  estMinutes: 25,
  moduleId: null,
  subject: "statistics",
  quiz: {
    id: "diag-prob-stats",
    title: "Probability & statistics diagnostic",
    questions: [
      { type: "mc",
        q: "A bank holds 20 loans. Over the next year each loan defaults independently of the others with probability 0.03. Which distribution exactly describes the number of defaults?",
        choices: [
          "Poisson with mean 0.6",
          "Binomial with \\(n=20\\) and \\(p=0.03\\)",
          "Normal with mean 0.6 and variance 0.582",
          "Geometric with \\(p=0.03\\)"
        ],
        answer: 1,
        patterns: ["conditions-ignored", null, "conditions-ignored", "probability-misinterpretation"],
        explain: "Check the binomial conditions one by one: a fixed number of trials (20 loans), each trial has two outcomes (default or not), the trials are independent, and the success probability is the same for every trial (0.03). Counting the number of successes under those conditions is the definition of a Binomial\\((20, 0.03)\\) random variable. The Poisson with mean \\(np = 20 \\times 0.03 = 0.6\\) is a limiting approximation for large \\(n\\) and small \\(p\\), not the exact law. The normal (with matching mean \\(0.6\\) and variance \\(np(1-p) = 0.6 \\times 0.97 = 0.582\\)) is a continuous approximation and cannot be exact for a count. The geometric distribution answers a different question — how many loans you inspect until the first default — not how many default in total." },
      { type: "numeric",
        q: "Let \\(X \\sim \\text{Binomial}(40, 0.2)\\). Compute \\(\\operatorname{Var}(X)\\).",
        answer: 6.4, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "For a binomial random variable, \\(\\operatorname{Var}(X) = np(1-p)\\). Substitute each factor: \\(n = 40\\), \\(p = 0.2\\), \\(1-p = 0.8\\). So \\(\\operatorname{Var}(X) = 40 \\times 0.2 \\times 0.8\\). Compute in two steps: \\(40 \\times 0.2 = 8\\), then \\(8 \\times 0.8 = 6.4\\). The commonest slip is stopping at \\(np = 8\\) — but that is the mean, not the variance; the \\((1-p)\\) factor shrinks the variance because outcomes near-certain in either direction vary less." },
      { type: "numeric",
        q: "A strategy's daily profit \\(X\\) (in £ thousands) takes the value \\(-1\\) with probability 0.3, \\(0\\) with probability 0.3, and \\(+2\\) with probability 0.4. Compute \\(\\operatorname{Var}(X)\\).",
        answer: 1.65, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "Use \\(\\operatorname{Var}(X) = E[X^2] - (E[X])^2\\). First the mean: \\(E[X] = (-1)(0.3) + (0)(0.3) + (2)(0.4) = -0.3 + 0 + 0.8 = 0.5\\). Next the second moment, squaring the values (not the probabilities): \\(E[X^2] = (-1)^2(0.3) + 0^2(0.3) + 2^2(0.4) = 0.3 + 0 + 1.6 = 1.9\\). Finally subtract the squared mean: \\(\\operatorname{Var}(X) = 1.9 - 0.5^2 = 1.9 - 0.25 = 1.65\\). Reporting 1.9 means the \\((E[X])^2\\) term was forgotten — the variance measures spread around the mean, so the mean must be removed." },
      { type: "mc",
        q: "In a payments system, 1% of transactions are fraudulent. A filter flags 90% of fraudulent transactions, but also wrongly flags 5% of legitimate ones. A transaction has been flagged. What is the probability it is fraudulent?",
        choices: [
          "About 90%",
          "About 95%",
          "About 15%",
          "About 0.9%"
        ],
        answer: 2,
        patterns: ["probability-misinterpretation", "probability-misinterpretation", null, "notation-misread"],
        explain: "This asks for \\(P(\\text{fraud} \\mid \\text{flagged})\\), which Bayes' theorem builds from the reverse conditional. Numerator (fraudulent and flagged): \\(0.01 \\times 0.90 = 0.009\\). The other route to a flag (legitimate and flagged): \\(0.99 \\times 0.05 = 0.0495\\). Total probability of a flag: \\(0.009 + 0.0495 = 0.0585\\). Therefore \\(P(\\text{fraud} \\mid \\text{flagged}) = \\frac{0.009}{0.0585} \\approx 0.154\\), about 15%. Answering 90% confuses \\(P(\\text{flag} \\mid \\text{fraud})\\) with \\(P(\\text{fraud} \\mid \\text{flag})\\) and ignores the base rate: legitimate transactions are so numerous that their 5% false-flag rate produces most of the flags. The value 0.9% is the joint probability \\(P(\\text{fraud and flagged})\\), not the conditional." },
      { type: "numeric",
        q: "Two cards are drawn without replacement from a standard 52-card deck. What is the probability that both are aces? Give your answer to 4 decimal places.",
        answer: 0.0045, tolerance: 0.0002,
        pattern: "conditions-ignored",
        explain: "Use the multiplication rule with a conditional second factor. First card an ace: \\(\\frac{4}{52}\\). Given that happened, the deck now holds 51 cards of which 3 are aces, so the second factor is \\(\\frac{3}{51}\\), not \\(\\frac{4}{52}\\). Multiply: \\(\\frac{4}{52} \\times \\frac{3}{51} = \\frac{12}{2652} = \\frac{1}{221} \\approx 0.0045\\). Treating the draws as independent gives \\(\\left(\\frac{4}{52}\\right)^2 \\approx 0.0059\\), which is wrong because drawing without replacement changes the composition of the deck — the second probability must condition on the first draw." },
      { type: "mc",
        q: "A population is strongly right-skewed with mean 50 and standard deviation 12. You repeatedly draw random samples of size \\(n = 36\\) and record each sample mean \\(\\bar{X}\\). The distribution of these sample means is approximately:",
        choices: [
          "Right-skewed with mean 50 and standard deviation 12",
          "Normal with mean 50 and standard deviation 12",
          "Normal with mean 50 and standard deviation 2",
          "Normal with mean 50 and standard deviation 1/3"
        ],
        answer: 2,
        patterns: ["probability-misinterpretation", "units-scaling", null, "units-scaling"],
        explain: "Two facts combine here. Shape: by the Central Limit Theorem the distribution of \\(\\bar{X}\\) is approximately normal for \\(n = 36\\), even though the population is skewed — the sampling distribution does not inherit the population's shape. Spread: the standard error of the mean is \\(\\sigma/\\sqrt{n} = 12/\\sqrt{36} = 12/6 = 2\\). Keeping 12 forgets that averaging cancels much of the individual variation; dividing by \\(n\\) instead of \\(\\sqrt{n}\\) gives \\(12/36 = 1/3\\) and overstates how fast precision improves — variance scales with \\(1/n\\), so the standard deviation scales with \\(1/\\sqrt{n}\\)." },
      { type: "numeric",
        q: "From \\(n = 64\\) observations you compute a sample mean of 102.5. The population standard deviation is known to be 8. Using \\(z = 1.96\\), compute the upper limit of the 95% confidence interval for the population mean, to 2 decimal places.",
        answer: 104.46, tolerance: 0.01,
        pattern: "units-scaling",
        explain: "The interval is \\(\\bar{x} \\pm z \\cdot \\sigma/\\sqrt{n}\\). Compute the standard error first: \\(\\sigma/\\sqrt{n} = 8/\\sqrt{64} = 8/8 = 1\\). The half-width is \\(1.96 \\times 1 = 1.96\\). Upper limit: \\(102.5 + 1.96 = 104.46\\). Using the raw standard deviation 8 instead of the standard error gives \\(102.5 + 1.96 \\times 8 = 118.18\\) — an interval for a single observation's spread, not for the mean, which is far more precisely estimated." },
      { type: "mc",
        q: "A 95% confidence interval for a population mean is computed as \\((4.1,\\ 6.3)\\). Which statement is correct?",
        choices: [
          "There is a 95% probability that the population mean lies between 4.1 and 6.3",
          "95% of the individual observations lie between 4.1 and 6.3",
          "The sample mean has a 95% chance of lying between 4.1 and 6.3",
          "If the sampling were repeated many times, about 95% of the intervals constructed this way would contain the population mean"
        ],
        answer: 3,
        patterns: ["probability-misinterpretation", "probability-misinterpretation", "notation-misread", null],
        explain: "In the frequentist framework the population mean is a fixed (unknown) number, not a random variable: once the interval \\((4.1, 6.3)\\) is computed, it either contains the mean or it does not — there is no 95% probability about it. The 95% describes the procedure: across repeated samples, 95% of the intervals built by this recipe capture the true mean. The interval says nothing about where individual observations fall (that would be a prediction or tolerance interval), and the sample mean is certain to lie in the interval because it is the centre of it." },
      { type: "mc",
        q: "You test \\(H_0\\): a new execution algorithm has no effect on trading costs. The test returns \\(p = 0.03\\). Which is the correct reading?",
        choices: [
          "There is a 3% probability that \\(H_0\\) is true",
          "If \\(H_0\\) were true, data at least this extreme would occur about 3% of the time; at the 5% significance level we reject \\(H_0\\)",
          "The probability that the algorithm affects costs is 97%",
          "The cost saving is large enough to matter commercially"
        ],
        answer: 1,
        patterns: ["probability-misinterpretation", null, "probability-misinterpretation", "causal-misinterpretation"],
        explain: "A p-value is computed under the assumption that \\(H_0\\) is true: it is \\(P(\\text{data at least this extreme} \\mid H_0)\\), here 3%. Since \\(0.03 < 0.05\\), the result is significant at the 5% level and we reject \\(H_0\\). It is not \\(P(H_0 \\mid \\text{data})\\) — inverting the conditional requires a prior, via Bayes' theorem — so neither \"3% chance the null is true\" nor \"97% chance of an effect\" follows. And statistical significance says nothing about magnitude: with enough data, a commercially negligible saving produces a small p-value." },
      { type: "numeric",
        q: "You test \\(H_0\\): \\(\\mu = 100\\) against \\(H_1\\): \\(\\mu \\neq 100\\). The population standard deviation is known, \\(\\sigma = 10\\), the sample size is \\(n = 25\\), and the sample mean is 104. Compute the z test statistic.",
        answer: 2, tolerance: 0.01,
        pattern: "units-scaling",
        explain: "The statistic is \\(z = \\frac{\\bar{x} - \\mu_0}{\\sigma/\\sqrt{n}}\\). Denominator first: \\(\\sigma/\\sqrt{n} = 10/\\sqrt{25} = 10/5 = 2\\). Numerator: \\(104 - 100 = 4\\). So \\(z = 4/2 = 2\\). Dividing by \\(\\sigma = 10\\) instead of the standard error gives 0.4 and would wrongly retain \\(H_0\\). Since \\(|z| = 2 > 1.96\\), the result is (narrowly) significant at the 5% level for this two-sided test." }
    ]
  }
});

EFDS.assessments.diagnostics.push({
  title: "Python & data-analysis diagnostic",
  estMinutes: 20,
  moduleId: null,
  subject: "programming",
  quiz: {
    id: "diag-python",
    title: "Python & data-analysis diagnostic",
    questions: [
      { type: "mc",
        q: "What does <code>'quantitative'[2:6]</code> evaluate to?",
        choices: [
          "<code>'anti'</code>",
          "<code>'antit'</code>",
          "<code>'uant'</code>",
          "<code>'nti'</code>"
        ],
        answer: 0,
        patterns: [null, "code-syntax", "code-syntax", "notation-misread"],
        explain: "Python indexing is 0-based and a slice <code>[start:stop]</code> includes <code>start</code> but excludes <code>stop</code>. Number the characters: q(0) u(1) a(2) n(3) t(4) i(5) t(6) a(7) t(8) i(9) v(10) e(11). The slice takes indices 2, 3, 4, 5: 'a', 'n', 't', 'i', giving <code>'anti'</code>. Answering <code>'antit'</code> treats the stop index as included; <code>'uant'</code> comes from counting positions from 1 rather than 0." },
      { type: "numeric",
        q: "What does this print?<pre><code>print(sum(range(10)[::3]))</code></pre>",
        answer: 18, tolerance: 0,
        pattern: "code-syntax",
        explain: "<code>range(10)</code> is the integers 0 to 9 inclusive. The slice <code>[::3]</code> takes every third element starting from the first: 0, 3, 6, 9 (12 would be next but exceeds the range). Sum step by step: \\(0 + 3 = 3\\), \\(3 + 6 = 9\\), \\(9 + 9 = 18\\). The two classic slips are including 10 (the stop value of a range is excluded) and starting the stride from 3 rather than 0." },
      { type: "mc",
        q: "What does this program print?<pre><code>def add(x, items=[]):\n    items.append(x)\n    return items\n\nprint(add(1))\nprint(add(2))</code></pre>",
        choices: [
          "<code>[1]</code> then <code>[2]</code>",
          "<code>[1]</code> then <code>[1, 2]</code>",
          "<code>[1, 2]</code> then <code>[1, 2]</code>",
          "A <code>TypeError</code> is raised on the second call"
        ],
        answer: 1,
        patterns: ["code-syntax", null, "notation-misread", "code-syntax"],
        explain: "Default argument values are evaluated once, when the <code>def</code> statement runs — not on every call. Both calls that omit <code>items</code> therefore share the same list object. The first call appends 1 and prints <code>[1]</code>; the second call appends 2 to that same list and prints <code>[1, 2]</code>. This is the classic mutable-default-argument bug. The safe idiom is <code>items=None</code> inside the signature, then <code>if items is None: items = []</code> in the body, which creates a fresh list per call." },
      { type: "mc",
        q: "What does <code>[x**2 for x in range(6) if x % 2 == 0]</code> evaluate to?",
        choices: [
          "<code>[0, 1, 4, 9, 16, 25]</code>",
          "<code>[4, 16, 36]</code>",
          "<code>[1, 9, 25]</code>",
          "<code>[0, 4, 16]</code>"
        ],
        answer: 3,
        patterns: ["notation-misread", "code-syntax", "code-syntax", null],
        explain: "Work left to right: <code>range(6)</code> yields 0, 1, 2, 3, 4, 5. The filter <code>if x % 2 == 0</code> keeps the even values 0, 2, 4 (0 is even: \\(0 \\bmod 2 = 0\\)). Squaring each kept value: \\(0^2 = 0\\), \\(2^2 = 4\\), \\(4^2 = 16\\), so the result is <code>[0, 4, 16]</code>. The first option ignores the filter entirely; <code>[4, 16, 36]</code> forgets that ranges start at 0 and stop before 6; <code>[1, 9, 25]</code> inverts the condition and squares the odd numbers." },
      { type: "numeric",
        q: "What is the value of <code>total</code> after this loop runs?<pre><code>total = 0\nfor i in range(1, 6):\n    if i % 2:\n        total += i * 2</code></pre>",
        answer: 18, tolerance: 0,
        pattern: "code-syntax",
        explain: "<code>range(1, 6)</code> yields 1, 2, 3, 4, 5. The condition <code>if i % 2:</code> is truthy when the remainder is non-zero — that is, when <code>i</code> is odd (1, 3, 5), not even. Trace the additions: \\(1 \\times 2 = 2\\), then \\(3 \\times 2 = 6\\) (running total 8), then \\(5 \\times 2 = 10\\) (running total 18). Reading the condition as \"if even\" selects 2 and 4 and gives 12 instead; a bare <code>i % 2</code> is equivalent to <code>i % 2 != 0</code>." },
      { type: "mc",
        q: "What does this print?<pre><code>import pandas as pd\ndf = pd.DataFrame({'a': [5, 6, 7]}, index=[2, 0, 1])\nprint(df.loc[1, 'a'])</code></pre>",
        choices: [
          "<code>5</code>",
          "<code>6</code>",
          "<code>7</code>",
          "A <code>KeyError</code> is raised"
        ],
        answer: 2,
        patterns: ["notation-misread", "notation-misread", null, "code-syntax"],
        explain: "<code>.loc</code> selects by index <em>label</em>, not by position. The DataFrame's index labels are 2, 0, 1 attached to the values 5, 6, 7 in that order, so the row labelled 1 is the third row and <code>df.loc[1, 'a']</code> returns 7. Position-based selection is the job of <code>.iloc</code>: <code>df.iloc[1, 0]</code> would return 6 (second row by position). Confusing the two is harmless while labels happen to equal positions — and silently wrong the moment they differ, as after sorting or filtering." },
      { type: "mc",
        q: "What does <code>pd.Series([1.0, None, 4.0]).mean()</code> return?",
        choices: [
          "<code>NaN</code>",
          "<code>2.5</code>",
          "Approximately <code>1.67</code>",
          "A <code>TypeError</code> is raised"
        ],
        answer: 1,
        patterns: ["code-syntax", null, "code-syntax", "code-syntax"],
        explain: "pandas stores the <code>None</code> as <code>NaN</code> and its reductions skip missing values by default (<code>skipna=True</code>). The mean is therefore computed over the two observed values: \\((1.0 + 4.0)/2 = 2.5\\). Treating the missing entry as a zero would give \\(5/3 \\approx 1.67\\) — a different (and biased) answer, which is why silently filling missing data with 0 is dangerous. You would only get <code>NaN</code> by passing <code>skipna=False</code>. Note this differs from plain NumPy, where <code>np.mean</code> on an array containing <code>np.nan</code> returns <code>nan</code>." },
      { type: "mc",
        q: "You are building a model to predict next-day stock returns. Your pipeline z-scores every feature using the mean and standard deviation of the full dataset, then splits the data chronologically into training and test sets. Which statement is correct?",
        choices: [
          "The pipeline is fine, because z-scoring does not change the ordering of the values",
          "The pipeline leaks information: the scaling parameters were computed partly from test-period data, so the training inputs contain information from the future",
          "The only problem is that returns data should never be standardised",
          "The chronological split is the mistake; you should shuffle the rows before splitting"
        ],
        answer: 1,
        patterns: ["data-leakage", null, null, "data-leakage"],
        explain: "The test set is meant to simulate genuinely unseen future data, so nothing computed from it may touch the training pipeline. Here the full-sample mean and standard deviation summarise the test period too, and standardising the training features with them feeds future information into the model — a subtle but real leak that inflates backtest performance. The correct order is: split first, fit the scaler on the training window only, then apply that fitted scaler to the test window. Shuffling before splitting would make matters worse for time series: rows from the future would land in the training set outright." },
      { type: "numeric",
        q: "What does this print?<pre><code>counts = {}\nfor ch in 'banana':\n    counts[ch] = counts.get(ch, 0) + 1\nprint(counts['a'] * len(counts))</code></pre>",
        answer: 9, tolerance: 0,
        pattern: "code-syntax",
        explain: "The loop builds a letter-frequency dictionary. Walk through 'banana': b → {'b': 1}; a → {'b': 1, 'a': 1}; n → adds 'n'; then a, n, a increment existing keys, ending with <code>{'b': 1, 'a': 3, 'n': 2}</code>. So <code>counts['a']</code> is 3, and <code>len(counts)</code> is the number of <em>keys</em> — 3 distinct letters — not the 6 characters of the string. The product is \\(3 \\times 3 = 9\\). Reading <code>len(counts)</code> as the total letter count gives \\(3 \\times 6 = 18\\), the standard confusion between a dictionary's size and the sum of its values." },
      { type: "mc",
        q: "What is <code>xs</code> after this code runs?<pre><code>xs = [[0] * 2] * 3\nxs[0][0] = 9</code></pre>",
        choices: [
          "<code>[[9, 0], [0, 0], [0, 0]]</code>",
          "<code>[[9, 9], [9, 9], [9, 9]]</code>",
          "<code>[[9, 0], [9, 0], [9, 0]]</code>",
          "An <code>IndexError</code> is raised"
        ],
        answer: 2,
        patterns: ["code-syntax", "notation-misread", null, "code-syntax"],
        explain: "<code>[[0] * 2] * 3</code> builds one inner list <code>[0, 0]</code> and then repeats the <em>reference</em> to it three times — the outer list holds the same object in all three slots, not three copies. Assigning <code>xs[0][0] = 9</code> mutates that single shared list, so the change appears in every row: <code>[[9, 0], [9, 0], [9, 0]]</code>. (The inner <code>[0] * 2</code> is safe because integers are immutable; the aliasing only bites for the mutable inner list.) To get three independent rows, write <code>[[0] * 2 for _ in range(3)]</code>, which evaluates the inner expression afresh on each iteration." }
    ]
  }
});
