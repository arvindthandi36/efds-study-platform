/* module-fc-statistical-inference.js — base registry, flashcards and question
   bank for the "Statistical inference" module (fc-statistical-inference).
   The lessons array is deliberately empty here: the six lesson entries are
   pushed by module-fc-statistical-inference.lessons.js, and further questions
   and flashcards by module-fc-statistical-inference.qbank.js.
   Every number verified with python3 (scipy/numpy/sympy).
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["fc-statistical-inference"] = {
  lessons: [],
  flashcards: [
    { front: "Sampling distribution — definition",
      back: "The probability distribution of a statistic (such as \\(\\bar X\\), \\(s^2\\) or \\(\\hat p\\)) across all samples of a fixed size \\(n\\) that could have been drawn from the population. It is a distribution of an <em>estimate</em>, not of the data: the population distribution describes one observation, the sample distribution describes the numbers you happen to hold, and the sampling distribution describes how the summary would jump around if you could repeat the whole study. Every standard error, confidence interval and p-value is a statement about this third object.",
      type: "definition", subject: "statistics" },
    { front: "Mean and standard error of the sample mean — formula",
      back: "For i.i.d. \\(X_1,\\dots,X_n\\) with mean \\(\\mu\\) and variance \\(\\sigma^2\\): \\(\\mathbb{E}[\\bar X]=\\mu\\) (linearity of expectation) and \\(\\operatorname{Var}(\\bar X)=\\sigma^2/n\\) (independence, then the \\(a^2\\) scaling rule). Hence the standard error \\(\\operatorname{SE}(\\bar X)=\\sigma/\\sqrt{n}\\), estimated by \\(s/\\sqrt{n}\\). The \\(\\sqrt{n}\\) is the whole economics of sampling: quartering the standard error costs sixteen times the data.",
      type: "formula", subject: "statistics" },
    { front: "Central Limit Theorem — formula",
      back: "If \\(X_1,\\dots,X_n\\) are i.i.d. with finite mean \\(\\mu\\) and finite variance \\(\\sigma^2\\), then \\(\\dfrac{\\bar X-\\mu}{\\sigma/\\sqrt n}\\ \\xrightarrow{d}\\ N(0,1)\\) as \\(n\\to\\infty\\). The shape of the population is irrelevant in the limit — only that the variance is finite. It is a statement about the <em>average</em>, never about the individual observations, which keep their original skewed or heavy-tailed shape however large \\(n\\) grows.",
      type: "formula", subject: "statistics" },
    { front: "Bias of an estimator — definition",
      back: "\\(\\operatorname{Bias}(\\hat\\theta)=\\mathbb{E}[\\hat\\theta]-\\theta\\): the gap between the centre of the estimator's sampling distribution and the truth. Unbiased means the gap is zero for every possible \\(\\theta\\) — the estimator is right <em>on average across repeated samples</em>, which says nothing about the error in the one sample you hold. \\(s^2\\) with divisor \\(n-1\\) is unbiased for \\(\\sigma^2\\); the maximum-likelihood version with divisor \\(n\\) has bias \\(-\\sigma^2/n\\).",
      type: "definition", subject: "statistics" },
    { front: "Mean squared error decomposition — formula",
      back: "\\(\\operatorname{MSE}(\\hat\\theta)=\\mathbb{E}\\!\\left[(\\hat\\theta-\\theta)^2\\right]=\\operatorname{Var}(\\hat\\theta)+\\bigl(\\operatorname{Bias}(\\hat\\theta)\\bigr)^2\\). Proof in one line: add and subtract \\(\\mathbb{E}[\\hat\\theta]\\) inside the square and expand; the cross term is \\(2\\,\\operatorname{Bias}\\cdot\\mathbb{E}[\\hat\\theta-\\mathbb{E}[\\hat\\theta]]=0\\). The decomposition is why a slightly biased estimator with much smaller variance can beat an unbiased one — the trade-off that motivates shrinkage and regularisation.",
      type: "formula", subject: "statistics" },
    { front: "Likelihood and maximum likelihood estimator — definition",
      back: "The likelihood \\(L(\\theta)=\\prod_{i=1}^{n} f(x_i;\\theta)\\) is the joint density (or pmf) of the observed data read as a function of \\(\\theta\\) with the data held fixed. The MLE \\(\\hat\\theta\\) maximises it — equivalently maximises \\(\\ell(\\theta)=\\log L(\\theta)=\\sum_i \\log f(x_i;\\theta)\\), since \\(\\log\\) is strictly increasing. Read it as: which parameter value would have made data like these least surprising?",
      type: "definition", subject: "statistics" },
    { front: "Confidence interval for \\(\\mu\\) — formula",
      back: "Known \\(\\sigma\\): \\(\\bar x \\pm z_{\\alpha/2}\\,\\dfrac{\\sigma}{\\sqrt n}\\), with \\(z_{0.025}=1.9600\\) for 95%. Unknown \\(\\sigma\\): \\(\\bar x \\pm t_{\\alpha/2,\\,n-1}\\,\\dfrac{s}{\\sqrt n}\\). Proportion (Wald): \\(\\hat p \\pm z_{\\alpha/2}\\sqrt{\\hat p(1-\\hat p)/n}\\). All three have the same anatomy: estimate ± (critical value) × (standard error).",
      type: "formula", subject: "statistics" },
    { front: "What 95% confidence actually means — definition",
      back: "Coverage is a property of the <em>procedure</em>, not of one interval: if the study were repeated many times and an interval built the same way each time, about 95% of those intervals would contain the fixed unknown \\(\\mu\\). Once your numbers are in, the interval either contains \\(\\mu\\) or it does not — there is no probability left to attach to it in the frequentist framework. \"There is a 95% probability that \\(\\mu\\) lies in (a, b)\" is the standard misreading.",
      type: "definition", subject: "statistics" },
    { front: "Type I error, Type II error and power — definition",
      back: "Type I: rejecting \\(H_0\\) when it is true; its probability is the significance level \\(\\alpha\\), chosen in advance. Type II: failing to reject \\(H_0\\) when a specific alternative is true; its probability is \\(\\beta\\). Power \\(=1-\\beta\\) is the chance of detecting that alternative, and it rises with the sample size, with the true effect size, with a larger \\(\\alpha\\) and with a smaller \\(\\sigma\\). Power is defined against a stated alternative — \"the power of the test\" alone is an incomplete phrase.",
      type: "definition", subject: "statistics" },
    { front: "P-value — definition (and the three standard misreadings)",
      back: "The probability, computed <em>assuming \\(H_0\\) is true</em>, of obtaining a test statistic at least as extreme as the one observed. It is \\(P(\\text{data at least this extreme}\\mid H_0)\\). It is NOT \\(P(H_0\\text{ true}\\mid\\text{data})\\); NOT the probability the result was a fluke; and NOT a measure of effect size — with \\(n\\) large enough, an economically meaningless difference produces an arbitrarily small p-value.",
      type: "definition", subject: "statistics" }
  ],
  questions: [
    { q: "Daily returns on a strategy are i.i.d. with standard deviation \\(\\sigma = 1.2\\%\\). What is the standard error of the mean return over \\(n = 144\\) days?",
      choices: ["\\(0.10\\%\\)", "\\(1.2\\%\\)", "\\(0.0083\\%\\)", "\\(14.4\\%\\)"],
      answer: 0,
      explain: "The standard error of the sample mean is \\(\\sigma/\\sqrt n = 1.2\\%/\\sqrt{144} = 1.2\\%/12 = 0.10\\%\\). Answering \\(1.2\\%\\) reports the standard deviation of a single day, which is the spread of the data, not of the average. Dividing by \\(n\\) instead of \\(\\sqrt n\\) gives \\(0.0083\\%\\) and overstates the precision by a factor of 12. The \\(\\sqrt n\\) is the reason averaging 144 days shrinks the noise twelvefold, not 144-fold.",
      subject: "statistics", difficulty: "foundation" },
    { q: "The same strategy has true mean daily return \\(\\mu = 0.03\\%\\) and \\(\\sigma = 1.2\\%\\). Using the Central Limit Theorem, what is \\(P(\\bar X > 0.20\\%)\\) over \\(n = 144\\) days?",
      choices: ["\\(0.0446\\)", "\\(0.4443\\)", "\\(0.0228\\)", "\\(0.1587\\)"],
      answer: 0,
      explain: "Standardise the sample mean: \\(\\operatorname{SE} = 1.2/\\sqrt{144} = 0.10\\), so \\(z = (0.20 - 0.03)/0.10 = 1.70\\). Then \\(P(\\bar X > 0.20\\%) = 1 - \\Phi(1.70) = 1 - 0.9554 = 0.0446\\). The distractor \\(0.4443\\) is \\(1-\\Phi(0.14)\\), the answer you get by standardising with \\(\\sigma\\) instead of \\(\\sigma/\\sqrt n\\) — the single most common slip. \\(0.0228\\) is \\(1-\\Phi(2)\\) and \\(0.1587\\) is \\(1-\\Phi(1)\\), both from rounding the z-score to a familiar landmark.",
      subject: "statistics", difficulty: "standard" },
    { q: "Why does the sample variance use the divisor \\(n - 1\\) rather than \\(n\\)?",
      choices: ["Because deviations are taken from \\(\\bar x\\) rather than from \\(\\mu\\), which makes \\(\\sum(x_i-\\bar x)^2\\) systematically too small; dividing by \\(n-1\\) makes the estimator unbiased for \\(\\sigma^2\\)", "Because it makes the estimator have the smallest possible variance", "Because one observation is always discarded as an outlier", "Because the sample mean is itself unknown, so the sum has \\(n-1\\) terms"],
      answer: 0,
      explain: "The sample mean is, by construction, the point that minimises \\(\\sum(x_i - a)^2\\) over all \\(a\\). So measuring deviations from \\(\\bar x\\) rather than from the true \\(\\mu\\) makes the sum of squares as small as it can possibly be, and it undershoots on average: \\(\\mathbb{E}\\!\\left[\\sum(X_i-\\bar X)^2\\right] = (n-1)\\sigma^2\\). Dividing by \\(n-1\\) exactly cancels the shortfall, giving \\(\\mathbb{E}[s^2]=\\sigma^2\\). It is a bias correction, not a variance minimisation (the divisor \\(n+1\\) actually gives a smaller MSE under normality), no data are discarded, and the sum still has all \\(n\\) terms — only \\(n-1\\) of them are free once \\(\\bar x\\) is fixed.",
      subject: "statistics", difficulty: "standard" },
    { q: "In 20 independent trades a strategy is profitable 13 times. Treating outcomes as Bernoulli\\((p)\\), what is the maximum-likelihood estimate of \\(p\\), and its estimated standard error?",
      choices: ["\\(\\hat p = 0.65\\), \\(\\operatorname{SE} = 0.1067\\)", "\\(\\hat p = 0.65\\), \\(\\operatorname{SE} = 0.0114\\)", "\\(\\hat p = 0.50\\), \\(\\operatorname{SE} = 0.1118\\)", "\\(\\hat p = 0.65\\), \\(\\operatorname{SE} = 0.4770\\)"],
      answer: 0,
      explain: "Log-likelihood: \\(\\ell(p) = 13\\ln p + 7\\ln(1-p)\\). Differentiate: \\(\\ell'(p) = 13/p - 7/(1-p)\\). Setting this to zero gives \\(13(1-p) = 7p\\), so \\(20p = 13\\) and \\(\\hat p = 13/20 = 0.65\\) — the sample proportion. Standard error: \\(\\sqrt{\\hat p(1-\\hat p)/n} = \\sqrt{0.65 \\times 0.35/20} = \\sqrt{0.011375} = 0.1067\\) (4 d.p.). The distractor \\(0.0114\\) forgets the square root (it is the variance); \\(0.4770\\) forgets to divide by \\(n\\). With a standard error this large, the interval around 0.65 comfortably contains 0.5: thirteen wins out of twenty is not evidence of skill.",
      subject: "statistics", difficulty: "standard" },
    { q: "A 95% confidence interval for mean weekly sales is \\((32.55,\\ 36.65)\\) thousand pounds. Which statement is correct?",
      choices: ["If the study were repeated many times and an interval built the same way each time, about 95% of those intervals would contain the true mean", "There is a 95% probability that the true mean lies between 32.55 and 36.65", "95% of weeks have sales between 32.55 and 36.65 thousand pounds", "The sample mean has a 95% chance of falling in this interval"],
      answer: 0,
      explain: "Coverage is a property of the procedure across hypothetical repetitions, not of the one interval in front of you: the true mean is a fixed number, this interval either contains it or does not, and the frequentist framework attaches no probability to that. The interval also describes the <em>mean</em>, not individual weeks — a prediction interval for a single week would be far wider, because it must carry the whole spread \\(s\\) rather than \\(s/\\sqrt n\\). And the sample mean is at the centre of the interval by construction, with probability 1.",
      subject: "statistics", difficulty: "standard" },
    { q: "A test of \\(H_0: \\mu = 0\\) returns \\(p = 0.03\\). What does this mean?",
      choices: ["If \\(H_0\\) were true, data at least as extreme as these would arise about 3% of the time", "There is a 3% probability that \\(H_0\\) is true", "There is a 97% probability that the alternative hypothesis is true", "The effect is large enough to matter in practice"],
      answer: 0,
      explain: "A p-value is computed <em>under</em> the null: it is \\(P(\\text{data this extreme}\\mid H_0)\\), a statement about data given a hypothesis. Reversing the conditioning to \\(P(H_0\\mid\\text{data})\\) is the transposed-conditional error, and Bayes' rule shows the two can differ enormously: with a 10% prior probability that the hypothesis is true and 80% power, a significant result at \\(\\alpha = 0.05\\) leaves the hypothesis only \\((0.10)(0.80)/[(0.10)(0.80)+(0.90)(0.05)] = 0.08/0.125 = 64\\%\\) likely to be true, not 97%. And significance is not size: with \\(n\\) large enough, an economically irrelevant difference produces a tiny p-value.",
      subject: "statistics", difficulty: "standard" },
    { q: "A test has power 0.35 against the effect size the researcher cares about, and the study finds no significant result. What is the correct conclusion?",
      choices: ["The study was largely uninformative — even if the effect were real and of that size, this design would have missed it about 65% of the time", "The effect has been shown not to exist", "The null hypothesis has been proven true", "The p-value must have been greater than 0.35"],
      answer: 0,
      explain: "Power 0.35 means that <em>if</em> the effect were exactly the size the researcher cares about, the study would detect it only about a third of the time. Failing to reject in a design like that is close to no evidence at all — absence of evidence is not evidence of absence. A test never proves \\(H_0\\); it fails to reject it, which is a statement about the data's ability to discriminate, not about the truth of \\(H_0\\). And power is not a bound on the p-value: an underpowered study can still return \\(p = 0.20\\) or \\(p = 0.80\\).",
      subject: "statistics", difficulty: "standard" }
  ]
};
