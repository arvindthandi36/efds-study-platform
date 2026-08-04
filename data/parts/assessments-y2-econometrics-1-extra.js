/* assessments-y2-econometrics-1-extra.js — cumulative module test for
   "Econometrics 1" (Stage A depth upgrade, batch A3). Distinct in every
   question from y2-econometrics-1-exam, y2-econometrics-1-ps1,
   ps-ols-inference, ps-causal-thinking and every lesson quiz: this test
   samples all NINE lessons in order, from the causal question through to
   matrix OLS and Frisch-Waugh-Lovell, which no existing assessment does.
   The exam renderer displays the quiz, so the per-question mark allocation
   is carried at the head of each explanation as well as in the markScheme
   field below — the two agree. All arithmetic verified with python3
   (numpy for the matrix results). Concatenated into the assessments
   aggregate by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.exams.push({
  title: "Econometrics 1 — cumulative module test",
  estMinutes: 90,
  moduleId: "y2-econometrics-1",
  subject: "econometrics",
  markScheme: "40 marks over 14 questions, 90 minutes, sat in one sitting under exam conditions. Allocation: Q1–Q9 and Q11–Q13 are 3 marks each (1 method mark for the correct formula or identification of the object, 1 method mark for the substitution or the algebra, 1 accuracy mark for the value with its sign and units); Q10 and Q14 are 2 marks each (1 for the verdict, 1 for the reason). Total 40. Work to 4 decimal places unless told otherwise, and state the direction of any bias in words as well as in sign. Interpretation questions earn the accuracy mark only when the units of the coefficient are named. The 70/60/50/40 practice bands apply as self-calibration only — they are this platform's conventions, not Imperial grade boundaries.",
  quiz: {
    id: "y2-econometrics-1-module-test",
    title: "Econometrics 1 — cumulative module test",
    mode: "exam",
    timeLimitMin: 90,
    questions: [
      { type: "mc",
        q: "LESSON 1. Firms that adopt a new management system have 12% higher productivity than firms that do not. Under the potential-outcomes framework, the gap between this observed difference and the average treatment effect on the treated is:",
        choices: ["The selection-bias term \\(E[Y_0\\mid D=1]-E[Y_0\\mid D=0]\\): how the two groups would have differed WITHOUT the system", "Measurement error in the productivity variable", "The standard error of the difference in means", "Zero, provided the sample is large enough"],
        answer: 0,
        patterns: [null, "notation-misread", "notation-misread", "causal-misinterpretation"],
        explain: "[3 marks: 1 for naming selection bias, 1 for writing the term in potential-outcomes notation, 1 for stating its likely sign here.] The observed difference decomposes as \\(\\underbrace{E[Y_1-Y_0\\mid D=1]}_{\\text{ATT}}+\\underbrace{E[Y_0\\mid D=1]-E[Y_0\\mid D=0]}_{\\text{selection bias}}\\). Better-run firms are both more likely to adopt and more productive anyway, so the bias term is positive and the 12% overstates the effect. No sample size removes it — a larger sample estimates the biased quantity more precisely, which is the whole point of the distinction between bias and noise." },
      { type: "numeric",
        q: "LESSON 2. Summary statistics: \\(\\sum(x_i-\\bar x)(y_i-\\bar y)=48\\), \\(\\sum(x_i-\\bar x)^{2}=60\\), \\(\\bar x=5\\), \\(\\bar y=12\\). Compute the OLS intercept \\(\\hat\\beta_0\\).",
        answer: 8, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for the slope, 1 for the intercept formula, 1 for the value.] The slope is \\(\\hat\\beta_1=48/60=0.8\\). The first normal equation forces the line through the point of means, so \\(\\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x=12-0.8\\times5=12-4=8\\). Adding rather than subtracting gives 16 and puts the line four units above the centroid. Check by substituting: at \\(x=5\\) the fitted value is \\(8+0.8\\times5=12=\\bar y\\) ✓." },
      { type: "numeric",
        q: "LESSON 2. A simple regression has sample correlation \\(r=0.6\\) between \\(x\\) and \\(y\\). Compute \\(R^{2}\\).",
        answer: 0.36, tolerance: 0.005,
        pattern: "notation-misread",
        explain: "[3 marks: 1 for the relationship, 1 for the arithmetic, 1 for the interpretation.] In SIMPLE regression \\(R^{2}=r^{2}=0.6^{2}=0.36\\): the model accounts for 36% of the variation in \\(y\\). Reporting 0.6 confuses the correlation with the share of variance explained — a difference that grows as \\(r\\) falls, since a correlation of 0.3 explains only 9%. The identity is specific to one regressor; with several, \\(R^{2}\\) is the squared correlation between \\(y\\) and the FITTED values." },
      { type: "mc",
        q: "LESSON 3. Hourly wages are regressed on years of schooling, omitting innate ability. Ability raises wages and is positively correlated with schooling. The estimated return to schooling is therefore:",
        choices: ["Biased UPWARDS, by (effect of ability on wages) × (slope of ability regressed on schooling), both positive", "Biased downwards, since ability absorbs part of the wage", "Unbiased, because ability is unobserved and therefore uncorrelated with the error", "Biased in an unknowable direction"],
        answer: 0,
        patterns: [null, "sign-error", "causal-misinterpretation", "conditions-ignored"],
        explain: "[3 marks: 1 for the direction, 1 for the two-factor formula, 1 for stating both signs.] The omitted-variable-bias identity gives short slope = long slope + \\(\\beta_{\\text{ability}}\\times\\delta\\), where \\(\\delta\\) is the slope from regressing ability on schooling. Both factors are positive, so the product is positive and the estimate overstates the causal return. The direction is knowable whenever both signs can be argued, which is exactly what makes the identity useful in a discussion of results — and being unobserved is what makes ability a problem, not what makes it harmless." },
      { type: "numeric",
        q: "LESSON 4. A coefficient is estimated as \\(\\hat\\beta=0.72\\) with standard error 0.24 in a large sample. Compute the upper limit of the 95% confidence interval, to 4 decimal places.",
        answer: 1.1904, tolerance: 0.002,
        pattern: "units-scaling",
        explain: "[3 marks: 1 for the multiplier, 1 for the arithmetic, 1 for the interpretation.] \\(0.72+1.96\\times0.24=0.72+0.4704=1.1904\\); the lower limit is \\(0.72-0.4704=0.2496\\). Because the interval excludes zero, the coefficient is significant at the 5% level — consistent with \\(t=0.72/0.24=3.0\\). Using 1.645 gives a 90% interval, and using the variance 0.0576 instead of the standard error gives an interval so narrow that it would be a reporting error rather than a rounding one." },
      { type: "numeric",
        q: "LESSON 4. Testing 2 exclusion restrictions: the restricted model has RSS = 200 and the unrestricted model has RSS = 170 with \\(n-k=60\\) degrees of freedom. Compute the \\(F\\) statistic to 4 decimal places.",
        answer: 5.2941, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for the formula, 1 for the two degrees-of-freedom counts, 1 for the value.] \\(F=\\dfrac{(\\text{RSS}_r-\\text{RSS}_u)/q}{\\text{RSS}_u/(n-k)}=\\dfrac{(200-170)/2}{170/60}=\\dfrac{15}{2.833333}=5.294118\\). The 5% critical value for \\(F(2,60)\\) is about 3.15, so the joint null is rejected. Dividing the numerator by \\(n-k\\) or forgetting to divide by \\(q\\) are the two scaling slips this formula invites; note also that a joint test can reject even when neither individual \\(t\\) statistic does, which is the situation correlated regressors produce." },
      { type: "numeric",
        q: "LESSON 5. In \\(\\widehat{\\ln(\\text{salary})}=10.4+0.25\\,\\text{London}\\), compute the EXACT percentage salary premium for London, to 4 decimal places.",
        answer: 28.4025, tolerance: 0.02,
        pattern: "units-scaling",
        explain: "[3 marks: 1 for recognising that the approximation is not exact, 1 for the exponential formula, 1 for the value.] With the dependent variable in logs, the exact proportional effect of a dummy is \\(e^{\\hat\\beta}-1=e^{0.25}-1=1.284025-1=0.284025\\), that is 28.4025%. The linear approximation \\(100\\hat\\beta=25\\%\\) understates by more than three percentage points here, because the approximation \\(e^{z}\\approx1+z\\) degrades as \\(z\\) grows: at 0.05 the error is under 0.13 percentage points, at 0.25 it is 3.4." },
      { type: "numeric",
        q: "LESSON 6. A Breusch–Pagan auxiliary regression of the squared residuals on the 2 regressors gives \\(R^{2}_{\\text{aux}}=0.08\\) with \\(n=120\\). Compute the test statistic.",
        answer: 9.6, tolerance: 0.05,
        pattern: "conditions-ignored",
        explain: "[3 marks: 1 for the formula, 1 for the value, 1 for the correct reference distribution and verdict.] The statistic is \\(nR^{2}_{\\text{aux}}=120\\times0.08=9.6\\), compared with \\(\\chi^{2}\\) on 2 degrees of freedom — one per auxiliary regressor — whose 5% critical value is 5.991. Since \\(9.6>5.991\\), homoskedasticity is rejected. The response is to keep the OLS coefficients, which remain unbiased, and report heteroskedasticity-robust standard errors instead of the conventional ones." },
      { type: "mc",
        q: "LESSON 7. A script runs sm.OLS(y, X).fit() with X taken straight from a DataFrame of three regressors, and the reported \\(R^{2}\\) is suspiciously high while the residuals do not sum to zero. The most likely cause is:",
        choices: ["sm.add_constant(X) was omitted, so the model was fitted through the origin — the coefficients differ, the residuals need not sum to zero, and \\(R^{2}\\) is computed on a different basis", "The standard errors were left at their classical setting", "The DataFrame should have been converted to a NumPy array first", "The dependent variable was not standardised"],
        answer: 0,
        patterns: [null, "code-syntax", "code-syntax", "notation-misread"],
        explain: "[3 marks: 1 for identifying the missing constant, 1 for the residual-sum symptom, 1 for the \\(R^{2}\\) symptom.] statsmodels' array interface includes only the columns supplied, unlike R's formula interface, so omitting the constant silently estimates a no-intercept model. Two symptoms follow. The first normal equation is what forces \\(\\sum\\hat u_i=0\\), and it exists only when a column of ones is present. And the no-intercept \\(R^{2}\\) is computed against zero rather than against \\(\\bar y\\), which usually inflates it. Robust covariance settings change standard errors only, and pandas objects are accepted directly." },
      { type: "numeric",
        q: "LESSON 8. Average earnings (£000s): treated region 30 before and 41 after; control region 28 before and 33 after. Compute the difference-in-differences estimate.",
        answer: 6, tolerance: 0.05,
        pattern: "causal-misinterpretation",
        explain: "[2 marks: 1 for the double difference, 1 for the value and its assumption.] Treated change \\(=41-30=11\\); control change \\(=33-28=5\\); the estimate is \\(11-5=6\\), that is £6,000. The simple before-and-after figure of 11 attributes the whole change to the policy, and the simple after-only gap of \\(41-33=8\\) attributes the pre-existing regional difference to it. The identifying assumption is parallel trends: absent the policy, the treated region's earnings would have moved by the same 5 as the control's — an assumption about a counterfactual, which data can support but never prove." },
      { type: "numeric",
        q: "LESSON 9. For a two-column design matrix, \\(X'X=\\begin{pmatrix}4&8\\\\8&20\\end{pmatrix}\\) and \\(X'y=\\begin{pmatrix}12\\\\32\\end{pmatrix}\\). Solve the normal equations and give the SLOPE coefficient.",
        answer: 2, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for writing \\(X'Xb=X'y\\), 1 for the elimination, 1 for both coefficients.] The system is \\(4b_0+8b_1=12\\) and \\(8b_0+20b_1=32\\). From the first, \\(b_0=3-2b_1\\); substituting into the second gives \\(8(3-2b_1)+20b_1=32\\), that is \\(24+4b_1=32\\), so \\(b_1=2\\) and \\(b_0=3-4=-1\\). Check: \\(4(-1)+8(2)=12\\) ✓ and \\(8(-1)+20(2)=32\\) ✓. Solving the system is also the numerically preferred route in code — np.linalg.solve rather than forming \\((X'X)^{-1}\\) explicitly." },
      { type: "numeric",
        q: "LESSON 9. Continuing from the previous question, with \\(\\hat\\sigma^{2}=4\\), compute the standard error of the slope coefficient.",
        answer: 1, tolerance: 0.01,
        pattern: "units-scaling",
        explain: "[3 marks: 1 for the variance formula, 1 for the correct diagonal entry of the inverse, 1 for the square root.] \\(\\operatorname{Var}(b\\mid X)=\\hat\\sigma^{2}(X'X)^{-1}\\). The determinant is \\(4\\times20-8\\times8=16\\), so \\((X'X)^{-1}=\\tfrac{1}{16}\\begin{pmatrix}20&-8\\\\-8&4\\end{pmatrix}=\\begin{pmatrix}1.25&-0.5\\\\-0.5&0.25\\end{pmatrix}\\). The slope's variance is the SECOND diagonal entry times \\(\\hat\\sigma^{2}\\): \\(4\\times0.25=1\\), so the standard error is \\(\\sqrt1=1\\). Taking the first diagonal entry gives the intercept's variance of 5 instead, and forgetting the square root reports a variance as a standard error." },
      { type: "numeric",
        q: "LESSON 9. An auxiliary regression of \\(x_j\\) on the other regressors gives \\(R_j^{2}=0.80\\). By what factor is \\(\\operatorname{SE}(\\hat\\beta_j)\\) larger than it would be with an orthogonal regressor? Give your answer to 4 decimal places.",
        answer: 2.2361, tolerance: 0.005,
        pattern: "units-scaling",
        explain: "[3 marks: 1 for the VIF, 1 for recognising that it multiplies the variance, 1 for the value.] The variance inflation factor is \\(1/(1-0.80)=5\\), and it multiplies the VARIANCE, so the standard error is multiplied by \\(\\sqrt5=2.236068\\). Quoting 5 overstates the damage by more than a factor of two. Read through Frisch–Waugh–Lovell, the mechanism is transparent: the coefficient is identified only by the variation in \\(x_j\\) left after the other regressors are partialled out, and 80% of it has been removed. The estimate itself remains unbiased." },
      { type: "mc",
        q: "PROOF. In deriving \\(\\operatorname{Var}(b\\mid X)=\\sigma^{2}(X'X)^{-1}\\), which assumption does the work and where?",
        choices: ["\\(\\operatorname{Var}(u\\mid X)=\\sigma^{2}I\\), which collapses the middle of the sandwich \\((X'X)^{-1}X'\\operatorname{Var}(u\\mid X)X(X'X)^{-1}\\)", "Normality of \\(u\\), needed to evaluate the expectation", "\\(E[u\\mid X]=0\\), which removes the middle term", "The central limit theorem, applied as \\(n\\to\\infty\\)"],
        answer: 0,
        patterns: [null, "conditions-ignored", "notation-misread", "conditions-ignored"],
        explain: "[2 marks: 1 for identifying the homoskedasticity assumption, 1 for locating it in the sandwich.] Begin from \\(b-\\beta=(X'X)^{-1}X'u\\), so \\(\\operatorname{Var}(b\\mid X)=(X'X)^{-1}X'\\operatorname{Var}(u\\mid X)X(X'X)^{-1}\\). Substituting \\(\\sigma^{2}I\\) gives \\(\\sigma^{2}(X'X)^{-1}X'X(X'X)^{-1}=\\sigma^{2}(X'X)^{-1}\\). Zero conditional mean delivers unbiasedness and centres the calculation but performs no collapse; normality is needed only for exact finite-sample distributions; and the result is exact at every \\(n\\), so no limit theorem is involved. When \\(\\operatorname{Var}(u\\mid X)\\neq\\sigma^{2}I\\), the sandwich is kept in full — that is precisely the White/HC estimator." }
    ]
  }
});
