/* assessments-y2-econometrics-1.js — problem set and timed assessment for the
   "Econometrics 1" reference module (regression and inference).
   Concatenated into data/assessments aggregate by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.problemSets.push({
  id: "y2-econometrics-1-ps1",
  title: "Econometrics 1 — problem set 1",
  moduleId: "y2-econometrics-1",
  subject: "econometrics",
  level: "intermediate",
  required: [
    { topic: "statistics", level: 3 },
    { topic: "econometrics", level: 2 }
  ],
  estMinutes: 90,
  marks: 40,
  difficulty: "intermediate",
  brief: "<p>Six questions, 40 marks, 90 minutes. The set walks the full arc of the module: selection bias and the causal question, OLS computed by hand, omitted-variable bias, functional form, heteroskedasticity testing, and difference-in-differences. Attempt every part before opening the solutions — partial credit follows the mark scheme, so written working matters. A calculator is allowed; no computer is needed, though checking Question 2 in Python afterwards is a worthwhile exercise.</p>",
  questionsHtml: "<ol>" +
    "<li><strong>Selection bias (6 marks).</strong> Patients treated in hospital have an average recovery score of 72; patients treated at home average 80.<br>(a) Define the two potential outcomes \\(Y_1, Y_0\\) for a patient and write the observed difference in means as the sum of the average treatment effect on the treated and a selection-bias term. <em>[3]</em><br>(b) A well-run randomised trial later shows hospital treatment improves recovery scores of hospital-type patients by 4 points on average. Compute the selection bias in the observational comparison. <em>[2]</em><br>(c) In one sentence, explain the sign of the selection bias you found. <em>[1]</em></li>" +
    "<li><strong>OLS by hand (8 marks).</strong> Five students report weekly study hours \\(x=(2,4,6,8,10)\\) and exam scores \\(y=(50,60,65,70,80)\\).<br>(a) Compute \\(\\hat\\beta_1\\) and \\(\\hat\\beta_0\\), showing the deviation sums. <em>[3]</em><br>(b) Compute the five fitted values and residuals, and verify that \\(\\sum\\hat u_i=0\\) and \\(\\sum x_i\\hat u_i=0\\). <em>[2]</em><br>(c) Compute \\(R^2\\). <em>[1]</em><br>(d) Compute the standard error of \\(\\hat\\beta_1\\) and test \\(H_0:\\beta_1=0\\) against a two-sided alternative at the 5% level (critical value \\(t_{0.975,3}=3.182\\)). <em>[2]</em></li>" +
    "<li><strong>Omitted-variable bias (6 marks).</strong> The true model is \\(\\ln(\\text{wage})=\\beta_0+\\beta_1\\text{educ}+\\beta_2\\text{ability}+u\\) with \\(\\beta_1=0.06\\) and \\(\\beta_2=0.4\\). Ability is unobserved; the auxiliary regression of ability on educ has slope \\(\\delta_1=0.05\\).<br>(a) State the omitted-variable-bias formula for the probability limit of the short-regression slope \\(\\hat\\beta_1\\). <em>[2]</em><br>(b) Compute the bias and the probability limit of \\(\\hat\\beta_1\\). <em>[2]</em><br>(c) A researcher argues: \"ability cannot be measured, so the regression is the best we can do and its estimate should be read as causal.\" Give the correct response in two sentences. <em>[2]</em></li>" +
    "<li><strong>Functional form (8 marks).</strong> A wage regression on survey data gives \\(\\widehat{\\ln(\\text{wage})}=1.20+0.09\\,\\text{educ}+0.025\\,\\text{exper}-0.00040\\,\\text{exper}^2-0.18\\,\\text{female}\\).<br>(a) Interpret the coefficient on educ, giving both the approximate and the exact percentage effect of one more year. <em>[2]</em><br>(b) Compute the exact percentage wage gap between women and men implied by the coefficient \\(-0.18\\). <em>[2]</em><br>(c) At how many years of experience does the predicted effect of experience on log wage reach zero? <em>[2]</em><br>(d) Compute the approximate and exact percentage wage effect of four additional years of education. <em>[2]</em></li>" +
    "<li><strong>Heteroskedasticity (6 marks).</strong><br>(a) Define heteroskedasticity and state precisely which properties of OLS it does and does not destroy. <em>[2]</em><br>(b) A Breusch–Pagan auxiliary regression of squared residuals on the model's two regressors gives \\(R^2_{\\hat u^2}=0.045\\) with \\(n=400\\). Compute the LM statistic and carry out the test at the 5% level (critical value \\(\\chi^2_{2,0.95}=5.99\\)). <em>[2]</em><br>(c) State what you would report instead of the usual standard errors, and why this fixes inference without re-estimating the coefficients. <em>[2]</em></li>" +
    "<li><strong>Difference-in-differences (6 marks).</strong> A state raises its minimum wage; a neighbouring state does not. Average fast-food employment per restaurant:<br>Treated state: 20.44 (before), 21.03 (after). Control state: 23.33 (before), 21.17 (after).<br>(a) Compute the difference-in-differences estimate of the policy's employment effect. <em>[2]</em><br>(b) Write the regression whose interaction coefficient reproduces this number exactly, defining every variable. <em>[2]</em><br>(c) State the parallel-trends assumption for this application and describe one concrete threat to it. <em>[2]</em></li>" +
    "</ol>",
  markScheme: "<h3>Mark scheme (40 marks)</h3><ol>" +
    "<li><strong>(6)</strong> (a) B1 for defining \\(Y_1\\) (recovery if hospitalised) and \\(Y_0\\) (recovery if at home) for the same patient; M1 for the decomposition \\(E[Y\\mid D=1]-E[Y\\mid D=0]=E[Y_1-Y_0\\mid D=1]+\\{E[Y_0\\mid D=1]-E[Y_0\\mid D=0]\\}\\); A1 for identifying the second brace as selection bias. (b) M1 for observed difference \\(72-80=-8\\); A1 for selection bias \\(-8-4=-12\\). (c) B1 for: hospital patients are sicker, so their untreated recovery \\(Y_0\\) would have been far below home patients' — negative selection.</li>" +
    "<li><strong>(8)</strong> (a) M1 for \\(\\bar x=6\\), \\(\\bar y=65\\), \\(\\sum(x_i-\\bar x)(y_i-\\bar y)=140\\), \\(\\sum(x_i-\\bar x)^2=40\\); A1 for \\(\\hat\\beta_1=3.5\\); A1 for \\(\\hat\\beta_0=65-3.5\\times6=44\\). (b) A1 for fitted values \\((51,58,65,72,79)\\) and residuals \\((-1,2,0,-2,1)\\); B1 for verifying both sums equal zero. (c) A1 for \\(R^2=1-10/500=0.98\\). (d) M1 for \\(s^2=10/3\\) and \\(\\operatorname{SE}(\\hat\\beta_1)=\\sqrt{(10/3)/40}=0.2887\\); A1 for \\(t=3.5/0.2887=12.12>3.182\\), reject \\(H_0\\).</li>" +
    "<li><strong>(6)</strong> (a) B2 for \\(\\operatorname{plim}\\hat\\beta_1=\\beta_1+\\beta_2\\delta_1\\) with \\(\\delta_1\\) defined as the auxiliary slope of ability on educ (B1 if formula stated without defining \\(\\delta_1\\)). (b) A1 for bias \\(=0.4\\times0.05=0.02\\); A1 for \\(\\operatorname{plim}\\hat\\beta_1=0.06+0.02=0.08\\). (c) B1 for: unobservability causes the bias rather than excusing it; B1 for a constructive follow-up (sign the bias as an upper bound, find a proxy such as test scores, or use a design — twins, instruments, experiments — that breaks the educ–ability correlation).</li>" +
    "<li><strong>(8)</strong> (a) B1 approximate: \\(100\\times0.09=9\\%\\) per year; B1 exact: \\(100(e^{0.09}-1)=9.42\\%\\). (b) M1 for \\(100(e^{-0.18}-1)\\); A1 for \\(-16.47\\%\\). (c) M1 for setting \\(\\partial\\ln(\\text{wage})/\\partial\\text{exper}=0.025-0.0008\\,\\text{exper}=0\\); A1 for \\(\\text{exper}=31.25\\) years. (d) B1 approximate: \\(100\\times0.36=36\\%\\); B1 exact: \\(100(e^{0.36}-1)=43.33\\%\\).</li>" +
    "<li><strong>(6)</strong> (a) B1 for \\(\\operatorname{Var}(u\\mid x)\\) non-constant; B1 for: coefficients remain unbiased/consistent, but the usual standard errors (hence t, F, CIs) are invalid. (b) M1 for \\(\\text{LM}=400\\times0.045=18\\); A1 for \\(18>5.99\\), reject homoskedasticity. (c) B1 for heteroskedasticity-robust (White/HC) standard errors; B1 for: the robust variance estimator is consistent whatever the form of \\(\\operatorname{Var}(u\\mid x)\\), and the coefficients were never the problem.</li>" +
    "<li><strong>(6)</strong> (a) M1 for \\((21.03-20.44)-(21.17-23.33)=0.59-(-2.16)\\); A1 for \\(2.75\\). (b) B1 for \\(y_{it}=\\beta_0+\\beta_1\\text{Treat}_i+\\beta_2\\text{Post}_t+\\delta(\\text{Treat}_i\\times\\text{Post}_t)+u_{it}\\); B1 for defining Treat (1 = treated state), Post (1 = after the rise) and \\(\\delta\\) as the DiD estimate. (c) B1 for: absent the policy, treated-state employment would have changed by the same amount as control-state employment; B1 for a concrete threat (a state-specific shock, e.g. differential regional recession, cross-border commuting, or anticipation effects before the rise).</li>" +
    "</ol>",
  solutionsHtml: "<h3>Model solutions</h3><ol>" +
    "<li><p><strong>(a)</strong> For each patient let \\(Y_1\\) be the recovery score if treated in hospital and \\(Y_0\\) the recovery score if treated at home; only one is ever observed. Adding and subtracting \\(E[Y_0\\mid D=1]\\): \\(E[Y\\mid D=1]-E[Y\\mid D=0]=E[Y_1\\mid D=1]-E[Y_0\\mid D=1]+E[Y_0\\mid D=1]-E[Y_0\\mid D=0]\\). The first pair is the average treatment effect on the treated; the second pair — \\(E[Y_0\\mid D=1]-E[Y_0\\mid D=0]\\) — is selection bias.</p><p><strong>(b)</strong> Observed difference: \\(72-80=-8\\). The trial pins the effect on the treated at \\(+4\\). Therefore selection bias \\(=-8-4=-12\\).</p><p><strong>(c)</strong> The bias is negative because hospital patients are sicker to begin with: had they stayed home, their recovery (\\(Y_0\\)) would have been about 12 points below that of the patients who actually stayed home.</p></li>" +
    "<li><p><strong>(a)</strong> \\(\\bar x=(2+4+6+8+10)/5=6\\); \\(\\bar y=(50+60+65+70+80)/5=65\\). Deviations of \\(x\\): \\((-4,-2,0,2,4)\\); of \\(y\\): \\((-15,-5,0,5,15)\\). Cross-products: \\((-4)(-15)+(-2)(-5)+0+2\\times5+4\\times15=60+10+0+10+60=140\\). Squared deviations of \\(x\\): \\(16+4+0+4+16=40\\). So \\(\\hat\\beta_1=140/40=3.5\\) and \\(\\hat\\beta_0=65-3.5\\times6=65-21=44\\).</p><p><strong>(b)</strong> Fitted values \\(\\hat y_i=44+3.5x_i\\): \\((51,58,65,72,79)\\). Residuals \\(y_i-\\hat y_i\\): \\((-1,2,0,-2,1)\\). Check: \\(-1+2+0-2+1=0\\). And \\(\\sum x_i\\hat u_i=2(-1)+4(2)+6(0)+8(-2)+10(1)=-2+8+0-16+10=0\\). Both normal equations hold.</p><p><strong>(c)</strong> \\(\\text{RSS}=1+4+0+4+1=10\\); \\(\\text{TSS}=225+25+0+25+225=500\\). \\(R^2=1-10/500=0.98\\).</p><p><strong>(d)</strong> \\(s^2=\\text{RSS}/(n-2)=10/3=3.333\\). \\(\\operatorname{SE}(\\hat\\beta_1)=\\sqrt{s^2/\\sum(x_i-\\bar x)^2}=\\sqrt{3.333/40}=\\sqrt{0.08333}=0.2887\\). Then \\(t=3.5/0.2887=12.12\\). Since \\(12.12>3.182\\), reject \\(H_0:\\beta_1=0\\) at the 5% level: study time is a strongly significant predictor in this sample.</p></li>" +
    "<li><p><strong>(a)</strong> \\(\\operatorname{plim}\\hat\\beta_1=\\beta_1+\\beta_2\\delta_1\\), where \\(\\delta_1\\) is the slope coefficient from the auxiliary regression of the omitted variable (ability) on the included regressor (educ).</p><p><strong>(b)</strong> Bias \\(=\\beta_2\\delta_1=0.4\\times0.05=0.02\\). Hence \\(\\operatorname{plim}\\hat\\beta_1=0.06+0.02=0.08\\): the short regression overstates the return to schooling by a third of the estimate itself (0.02 on a true 0.06).</p><p><strong>(c)</strong> The inability to measure ability is what creates the bias, so it cannot also be the licence to ignore it — the regression estimates 0.08, not the causal 0.06, no matter how carefully it is run. The honest options are to sign the bias and present 0.08 as an upper bound, to include a proxy for ability, or to use a research design (experiments, instruments, family comparisons) that breaks the educ–ability link.</p></li>" +
    "<li><p><strong>(a)</strong> Approximate: one more year of education is associated with \\(100\\times0.09=9\\%\\) higher wages, holding experience and sex fixed. Exact: \\(100(e^{0.09}-1)=9.42\\%\\). The approximation is close because 0.09 is small.</p><p><strong>(b)</strong> Exact gap: \\(100(e^{-0.18}-1)=100(0.8353-1)=-16.47\\%\\) — women are predicted to earn about 16.5% less than men with the same education and experience. (The approximate reading, \\(-18\\%\\), overstates the gap; for dummy coefficients this far from zero the exact formula matters.)</p><p><strong>(c)</strong> The experience profile is \\(0.025\\,\\text{exper}-0.00040\\,\\text{exper}^2\\). Differentiate with respect to exper and set to zero: \\(0.025-2\\times0.00040\\,\\text{exper}=0\\), so \\(\\text{exper}=0.025/0.0008=31.25\\) years. Beyond this point the predicted effect of additional experience turns negative.</p><p><strong>(d)</strong> Four more years change log wage by \\(4\\times0.09=0.36\\). Approximate: \\(36\\%\\). Exact: \\(100(e^{0.36}-1)=43.33\\%\\). The gap between the two readings shows why the approximation should be labelled as such once effects get large.</p></li>" +
    "<li><p><strong>(a)</strong> Heteroskedasticity means \\(\\operatorname{Var}(u\\mid x)\\) varies with \\(x\\) rather than equalling a constant \\(\\sigma^2\\). It does not destroy unbiasedness or consistency of the OLS coefficients — those rest on \\(E[u\\mid x]=0\\). It does destroy the usual standard-error formula, and with it the t statistics, F statistics and confidence intervals built from that formula.</p><p><strong>(b)</strong> \\(\\text{LM}=n R^2_{\\hat u^2}=400\\times0.045=18\\). Under \\(H_0\\) this is approximately \\(\\chi^2_2\\) (two regressors in the auxiliary regression). Since \\(18>5.99\\), reject homoskedasticity at the 5% level.</p><p><strong>(c)</strong> Report heteroskedasticity-robust (White/HC) standard errors. The robust variance estimator \\(\\sum(x_i-\\bar x)^2\\hat u_i^2/\\left(\\sum(x_i-\\bar x)^2\\right)^2\\) (simple-regression form) is consistent whatever the shape of \\(\\operatorname{Var}(u\\mid x)\\); the coefficients themselves were never biased, so replacing only the standard errors repairs exactly the part of the output that was broken.</p></li>" +
    "<li><p><strong>(a)</strong> Treated change: \\(21.03-20.44=0.59\\). Control change: \\(21.17-23.33=-2.16\\). DiD: \\(0.59-(-2.16)=2.75\\) jobs per restaurant. Employment rose relative to the counterfactual trend, even though the raw treated change alone (0.59) would have understated this and the cross-state post-period comparison would have mangled it entirely.</p><p><strong>(b)</strong> \\(y_{it}=\\beta_0+\\beta_1\\text{Treat}_i+\\beta_2\\text{Post}_t+\\delta(\\text{Treat}_i\\times\\text{Post}_t)+u_{it}\\), where \\(y_{it}\\) is employment at restaurant \\(i\\) in period \\(t\\), \\(\\text{Treat}_i=1\\) for restaurants in the treated state, \\(\\text{Post}_t=1\\) after the wage rise, and \\(\\delta\\) is the difference-in-differences estimate: with these four cell means, \\(\\hat\\delta=2.75\\) exactly.</p><p><strong>(c)</strong> Parallel trends: had the treated state not raised its minimum wage, its fast-food employment would have changed by the same amount as the control state's (\\(-2.16\\)). A concrete threat: a demand shock hitting one state but not the other in the same window — say a regional downturn concentrated in the control state — would be wrongly counted as a policy effect.</p></li>" +
    "</ol>",
  commonErrors: [
    "Reading an observed group difference as a treatment effect without writing down the selection-bias term first.",
    "Dividing the cross-product sum by n or by the variance of y instead of by the sum of squared x-deviations when computing the OLS slope.",
    "Computing R-squared as RSS/TSS and forgetting to subtract from 1.",
    "Reading a log-model coefficient of -0.18 as exactly -18% — the exact effect is 100(e^b - 1), which matters once |b| exceeds about 0.1.",
    "Treating heteroskedasticity as a source of coefficient bias and 'fixing' it by changing the estimator instead of the standard errors.",
    "Reporting the treated group's before–after change as the DiD estimate, without subtracting the control group's change.",
    "Forgetting the factor 2 when differentiating the quadratic experience term, which doubles the turning point."
  ]
});

EFDS.assessments.exams.push({
  title: "Econometrics 1 — timed assessment",
  estMinutes: 60,
  moduleId: "y2-econometrics-1",
  subject: "econometrics",
  quiz: {
    id: "y2-econometrics-1-exam",
    title: "Econometrics 1 — timed assessment",
    mode: "exam",
    timeLimitMin: 60,
    questions: [
      { type: "mc",
        q: "In the potential-outcomes framework, the selection-bias term in an observational comparison of treated and untreated groups is:",
        choices: [
          "\\(E[Y_1-Y_0\\mid D=1]\\)",
          "\\(E[Y_0\\mid D=1]-E[Y_0\\mid D=0]\\)",
          "\\(E[Y_1\\mid D=1]-E[Y_0\\mid D=0]\\)",
          "\\(E[Y_1-Y_0]\\)"
        ],
        answer: 1,
        patterns: ["notation-misread", null, "notation-misread", "causal-misinterpretation"],
        explain: "The decomposition is \\(E[Y\\mid D=1]-E[Y\\mid D=0]=E[Y_1-Y_0\\mid D=1]+\\{E[Y_0\\mid D=1]-E[Y_0\\mid D=0]\\}\\): the effect on the treated plus the difference in untreated outcomes between the groups. Choice 1 is the treatment effect itself; choice 3 is the whole observed difference; choice 4 is the population average treatment effect. Selection bias is the comparison of \\(Y_0\\) across groups — would the two groups have differed even without treatment?" },
      { type: "numeric",
        q: "Summary statistics: \\(\\sum(x_i-\\bar x)(y_i-\\bar y)=54\\), \\(\\sum(x_i-\\bar x)^2=30\\), \\(\\bar x=4\\), \\(\\bar y=10\\). Compute the OLS intercept \\(\\hat\\beta_0\\).",
        answer: 2.8, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "First the slope: \\(\\hat\\beta_1=54/30=1.8\\). Then the intercept from the point of means: \\(\\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x=10-1.8\\times4=10-7.2=2.8\\). Stopping at 1.8 answers the wrong question; the intercept always uses the slope and both means." },
      { type: "mc",
        q: "Which of the following is NOT required for the OLS coefficient estimates to be unbiased?",
        choices: [
          "Zero conditional mean: \\(E[u\\mid x]=0\\)",
          "Random sampling from the population",
          "Homoskedastic errors",
          "Sample variation in the regressor"
        ],
        answer: 2,
        patterns: ["conditions-ignored", "conditions-ignored", null, "conditions-ignored"],
        explain: "The unbiasedness proof uses zero conditional mean, random sampling and variation in \\(x\\) (so the slope formula's denominator is non-zero). Homoskedasticity appears nowhere in it — it matters only for the standard-error formula and for OLS being the minimum-variance linear estimator. This distinction is the single most-tested assumption question in econometrics exams." },
      { type: "numeric",
        q: "A regression has \\(\\text{RSS}=36\\) and \\(\\text{TSS}=90\\). Compute \\(R^2\\).",
        answer: 0.6, tolerance: 0.001,
        pattern: "algebra-slip",
        explain: "\\(R^2=1-\\text{RSS}/\\text{TSS}=1-36/90=1-0.4=0.6\\). Equivalently \\(\\text{ESS}=90-36=54\\) and \\(R^2=54/90=0.6\\). Reporting 0.4 stops at the residual share without subtracting from 1." },
      { type: "mc",
        q: "Test scores are regressed on class size across schools, omitting family income. Wealthier areas have both smaller classes and higher scores. Relative to the true effect of class size (expected negative: bigger classes, lower scores), the OLS coefficient will be:",
        choices: [
          "Too negative — the harm of larger classes is overstated",
          "Too positive — the harm of larger classes is understated",
          "Unbiased, because income affects scores only indirectly",
          "Exactly zero"
        ],
        answer: 0,
        patterns: [null, "sign-error", "conditions-ignored", "causal-misinterpretation"],
        explain: "Apply the OVB formula \\(\\operatorname{plim}\\hat\\beta_1=\\beta_1+\\beta_2\\delta_1\\): income's effect on scores is positive (\\(\\beta_2>0\\)) and income's association with class size is negative (\\(\\delta_1<0\\), since wealthy areas have smaller classes), so the bias \\(\\beta_2\\delta_1\\) is negative. Large classes are found where incomes are low, so class size wrongly absorbs the income disadvantage — the estimate is more negative than the truth, overstating the harm." },
      { type: "numeric",
        q: "A coefficient is estimated as \\(\\hat\\beta=-0.45\\) with standard error 0.18. Compute the t statistic for \\(H_0:\\beta=0\\).",
        answer: -2.5, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "\\(t=-0.45/0.18=-2.5\\). Since \\(|-2.5|=2.5>1.96\\), reject \\(H_0\\) at the 5% level in a large sample. The 95% confidence interval, \\(-0.45\\pm1.96\\times0.18=(-0.803,-0.097)\\), lies wholly below zero — the same verdict. Keep the sign: the t statistic is negative here." },
      { type: "mc",
        q: "In \\(\\widehat{\\ln(\\text{price})}=8.1+0.062\\,\\text{rooms}\\), one additional room is associated with approximately:",
        choices: [
          "A 6.2% higher price (exact: 6.4%)",
          "A £0.062 higher price",
          "A 62% higher price",
          "A 0.062% higher price"
        ],
        answer: 0,
        patterns: [null, "units-scaling", "units-scaling", "units-scaling"],
        explain: "Log–level form: \\(\\%\\Delta y\\approx100\\beta_1=6.2\\%\\) per room; the exact effect is \\(100(e^{0.062}-1)=6.4\\%\\). The £ reading ignores that the outcome is in logs; 62% multiplies by 1000 rather than 100; 0.062% forgets the factor of 100 entirely." },
      { type: "numeric",
        q: "A fitted model is \\(\\hat y=20+3x+5D+2\\,(x\\times D)\\), where \\(D\\) is a dummy. Compute the predicted effect of switching \\(D\\) from 0 to 1 at \\(x=4\\).",
        answer: 13, tolerance: 0.01,
        pattern: "notation-misread",
        explain: "The effect of \\(D\\) at a given \\(x\\) is the dummy coefficient plus the interaction times \\(x\\): \\(5+2\\times4=13\\). Check directly: at \\(D=1,x=4\\): \\(20+12+5+8=45\\); at \\(D=0,x=4\\): \\(20+12=32\\); difference \\(45-32=13\\). Answering 5 reads the dummy coefficient alone, which is the effect only at \\(x=0\\)." },
      { type: "mc",
        q: "An analyst finds strong heteroskedasticity and responds by recomputing the regression with heteroskedasticity-robust standard errors. Compared with the original output:",
        choices: [
          "Coefficients change; standard errors change",
          "Coefficients are identical; standard errors (and t statistics, p-values) change",
          "Coefficients change; standard errors are identical",
          "Nothing changes unless the errors are also non-normal"
        ],
        answer: 1,
        patterns: ["conditions-ignored", null, "notation-misread", "conditions-ignored"],
        explain: "Robust standard errors swap the variance estimator, not the coefficient estimator: \\(\\hat\\beta\\) still minimises the same sum of squared residuals, so every coefficient is numerically unchanged. Only the uncertainty measures move — sometimes a lot, which is why significance can appear or vanish when robust errors are switched on. Normality is a separate issue affecting neither claim." },
      { type: "numeric",
        q: "A job-training programme is rolled out in one region. Average earnings (£000s): treated region 12.0 before, 15.5 after; control region 11.0 before, 13.0 after. Compute the difference-in-differences estimate.",
        answer: 1.5, tolerance: 0.01,
        pattern: "causal-misinterpretation",
        explain: "Treated change: \\(15.5-12.0=3.5\\). Control change: \\(13.0-11.0=2.0\\). DiD: \\(3.5-2.0=1.5\\) (£1,500). The control's change measures the common trend — earnings were rising everywhere — so only the excess 1.5 is attributable to the programme, and even that requires the parallel-trends assumption to hold." }
    ]
  }
});
