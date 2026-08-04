/* AUTO-GENERATED: concatenation of data/parts/interview-*.js (tools/build.py). */
window.EFDS = window.EFDS || {};
EFDS.interviewCards = EFDS.interviewCards || [];

/* ---- interview-1.js ---- */
/* interview-1.js — causal-inference interview cards (econometrics core).
   Appends to EFDS.interviewCards; concatenated into data/interview.js
   by tools/build.py. All worked-example arithmetic verified by
   independent recomputation before writing. */
window.EFDS = window.EFDS || {};
EFDS.interviewCards = EFDS.interviewCards || [];

/* ------------------------------------------------------------------
   1. Difference-in-differences
   ------------------------------------------------------------------ */
EFDS.interviewCards.push({
  id: "difference-in-differences",
  title: "Difference-in-differences",
  subjects: ["econometrics"],
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  planTopic: "econometrics",
  tenSecond: "Difference-in-differences estimates a causal effect by comparing the change over time in a treated group with the change in an untreated control group, so that shared trends cancel out.",
  plain:
    "<p>Suppose a policy hits one group but not another, and you observe both groups before and after. You cannot use the treated group's before-versus-after change on its own, because other things were changing over the same period. You also cannot use the treated-versus-control gap after the policy, because the groups may have differed all along.</p>" +
    "<p>Difference-in-differences (DiD) combines the two comparisons. The control group's change over time estimates what would have happened to the treated group without the policy; subtracting it from the treated group's change strips out the common trend. What remains is attributed to the treatment.</p>" +
    "<p>The whole method rests on one counterfactual claim: absent treatment, both groups would have moved in parallel. Permanent level differences between the groups are fine — they difference out. Different <em>trends</em> are not.</p>",
  technical:
    "<p>With group indicator \\(D_i\\) (1 = treated group) and period indicator \\(P_t\\) (1 = post), the canonical two-period regression is</p>" +
    "<p>$$ Y_{it} = \\alpha + \\gamma D_i + \\lambda P_t + \\beta \\, (D_i \\times P_t) + \\varepsilon_{it}, $$</p>" +
    "<p>where \\(\\beta\\) is the DiD estimand. In potential-outcomes language, \\(\\beta\\) identifies the average treatment effect on the treated (ATT) under the <strong>parallel-trends assumption</strong>:</p>" +
    "<p>$$ \\mathbb{E}[Y^0_{i,\\text{post}} - Y^0_{i,\\text{pre}} \\mid D_i = 1] \\;=\\; \\mathbb{E}[Y^0_{i,\\text{post}} - Y^0_{i,\\text{pre}} \\mid D_i = 0], $$</p>" +
    "<p>i.e. the untreated potential outcome would have evolved identically in both groups. A no-anticipation condition is also needed: outcomes before treatment are not already affected by its announcement. With many periods and units the workhorse is the two-way fixed-effects regression \\(Y_{it} = \\alpha_i + \\lambda_t + \\beta T_{it} + \\varepsilon_{it}\\); with staggered adoption and heterogeneous effects that specification can be biased, which is why modern practice uses estimators built from clean treated-versus-not-yet-treated comparisons. Standard errors should be clustered at the level of treatment assignment because \\(\\varepsilon_{it}\\) is serially correlated within groups.</p>",
  example:
    "<p>An exchange (A) cuts its trading fee; a comparable rival (B) does not. Average daily volume in millions of shares:</p>" +
    "<p>Exchange A: 40 before, 52 after — change \\(52 - 40 = +12\\).<br>" +
    "Exchange B: 38 before, 44 after — change \\(44 - 38 = +6\\).</p>" +
    "<p>DiD estimate: \\(12 - 6 = +6\\) million shares per day attributed to the fee cut.</p>" +
    "<p>The same answer comes from differencing the other way: the post-period gap is \\(52 - 44 = 8\\), the pre-period gap was \\(40 - 38 = 2\\), and \\(8 - 2 = 6\\). The pre-existing level difference of 2 between the exchanges is removed by construction; the estimate is only credible if, without the fee cut, A's volume would have grown by the same 6 that B's did.</p>",
  assumptions: [
    "Parallel trends: absent treatment, the treated group's outcome would have followed the same time path as the control group's.",
    "No anticipation: outcomes in the pre-period are unaffected by knowledge of the coming treatment.",
    "Stable group composition: units do not select into or out of the groups in response to treatment.",
    "No spillovers (SUTVA): the control group is genuinely untreated — the treatment does not leak across, e.g. via order flow migrating between exchanges.",
    "The comparison group experiences the same common shocks as the treated group over the study window."
  ],
  limitations: [
    "Parallel trends is untestable in the post-period; flat pre-trends are supportive evidence, not proof.",
    "The assumption is functional-form specific: trends parallel in levels are generally not parallel in logs, so the modelling choice changes the estimand.",
    "With staggered treatment timing and heterogeneous effects, the standard two-way fixed-effects estimator mixes in comparisons of newly treated against already-treated units and can even flip sign.",
    "Serial correlation within groups makes naive standard errors far too small; clustering is essential and few clusters make inference fragile.",
    "Spillovers from treated to control units (common in markets, where activity migrates) bias the estimate by contaminating the counterfactual."
  ],
  natural:
    "<p>Difference-in-differences is what I reach for when a treatment hits one group and not another, and I can observe both before and after. The idea is that neither naive comparison works on its own: before-versus-after picks up everything else that changed over time, and treated-versus-control picks up pre-existing differences between groups. DiD nets both out — I take the change in the treated group and subtract the change in the control group, so common trends and fixed level differences cancel, and what's left is my treatment effect.</p>" +
    "<p>The price of that is the parallel-trends assumption: without treatment, both groups would have moved together. That's a statement about a counterfactual, so it can't be verified directly — what I can do is show the groups tracked each other before treatment, run placebo tests on periods or groups that shouldn't show an effect, and be honest that a common shock hitting only one group at treatment time would masquerade as an effect.</p>" +
    "<p>In a markets context I'd also worry hard about spillovers — if a fee cut on one venue pulls flow away from my control venue, my control is contaminated and I'll overstate the effect. And I'd cluster standard errors at the level treatment was assigned, because outcomes within a group are serially correlated and naive standard errors would badly overstate my confidence.</p>",
  followUps: [
    {
      q: "Parallel trends is untestable — so how would you actually build confidence in it?",
      a: "Three ways. First, an event-study specification: estimate period-by-period effects relative to treatment and show the pre-treatment coefficients are near zero — the groups were tracking each other. Second, placebo tests: fake treatment dates in the pre-period, or outcomes that should be unaffected; finding 'effects' there is a red flag. Third, argue from the institutional setting that no group-specific shock coincided with treatment. I would also present a sensitivity analysis — how large a violation of parallel trends would be needed to overturn the conclusion — rather than treating flat pre-trends as proof, because groups can track each other historically and still diverge for reasons unrelated to treatment."
    },
    {
      q: "What goes wrong when treatment is adopted at different times by different units?",
      a: "The two-way fixed-effects estimator is implicitly a weighted average of many two-by-two comparisons, and some of those use already-treated units as controls for newly treated ones. If effects grow over time, the already-treated 'control' is still changing because of its own treatment, which gets differenced into the estimate with the wrong sign — the weights can even be negative, so the aggregate estimate can have the opposite sign to every individual effect. The remedy is to use estimators that only compare treated units with not-yet-treated or never-treated units, estimate cohort-by-time effects, and aggregate them explicitly."
    },
    {
      q: "Levels or logs — does it matter?",
      a: "It matters a lot, because parallel trends is a functional-form assumption. If the control grows 10% and the treated group would also have grown 10% absent treatment, trends are parallel in logs but not in levels whenever the groups start from different bases. My example had A at 40 and B at 38, so it's ambiguous which is right — I'd ask which counterfactual is economically sensible: does volume grow additively or proportionally in this market? A useful discipline is that if the conclusion flips between levels and logs, the design isn't robust enough to lean on, and I'd say so."
    },
    {
      q: "How do you handle inference here?",
      a: "Cluster at the level of treatment assignment — if the fee cut applies to an exchange, the exchange is the cluster, because daily volume is serially correlated within an exchange and treating each day as independent massively overstates the effective sample size. The well-known problem is that DiD with few clusters — here, two — leaves cluster-robust asymptotics with nothing to work with. With very few treated units I'd move to design-based alternatives: permutation or placebo inference, where I re-run the estimate assigning treatment to each control unit in turn and ask whether the true estimate is extreme against that distribution."
    }
  ],
  mistakes: [
    "Claiming DiD 'controls for differences between the groups' in general — it only removes time-invariant level differences and common shocks; differential trends still kill it.",
    "Saying parallel trends 'was tested and holds' — pre-trends are supportive evidence about the pre-period; the assumption itself concerns the unobserved post-period counterfactual.",
    "Forgetting no-anticipation: if agents react at announcement, the 'pre' period is already treated and the estimate is diluted.",
    "Presenting naive standard errors — serial correlation within groups is the classic DiD inference failure.",
    "Describing the estimand as the overall average treatment effect: under parallel trends DiD identifies the effect on the treated (ATT), not the population ATE."
  ]
});

/* ------------------------------------------------------------------
   2. Regression discontinuity
   ------------------------------------------------------------------ */
EFDS.interviewCards.push({
  id: "regression-discontinuity",
  title: "Regression discontinuity",
  subjects: ["econometrics"],
  required: [{ topic: "econometrics", level: 2 }, { topic: "statistics", level: 3 }],
  planTopic: "econometrics",
  tenSecond: "Regression discontinuity compares units just either side of an arbitrary cutoff in a running variable — treatment status jumps at the cutoff while everything else varies smoothly, so the jump in outcomes is the causal effect there.",
  plain:
    "<p>Many treatments are assigned by a threshold rule: a loan is approved above a credit score, a scholarship above an exam mark, a stock enters an index above a market-cap rank. Someone scoring 649 and someone scoring 651 are, for all practical purposes, the same person — yet one gets the treatment and the other does not.</p>" +
    "<p>Regression discontinuity (RD) exploits this. Because units cannot precisely control which side of the cutoff they land on, being just above versus just below is as good as random. Everything that affects the outcome varies smoothly through the cutoff — except treatment, which switches on. So if the outcome itself jumps at the cutoff, that jump is the causal effect of treatment for people near the threshold.</p>" +
    "<p>In practice you fit a flexible curve on each side of the cutoff using only nearby observations, and measure the gap between the two fitted values at the threshold.</p>",
  technical:
    "<p>Let \\(X\\) be the running variable with cutoff \\(c\\), and in a <strong>sharp</strong> design let treatment be \\(T = \\mathbf{1}\\{X \\ge c\\}\\). The estimand is</p>" +
    "<p>$$ \\tau_{RD} = \\lim_{x \\downarrow c} \\mathbb{E}[Y \\mid X = x] \\; - \\; \\lim_{x \\uparrow c} \\mathbb{E}[Y \\mid X = x], $$</p>" +
    "<p>which equals the average treatment effect at the cutoff, \\(\\mathbb{E}[Y^1 - Y^0 \\mid X = c]\\), provided the conditional expectations of both potential outcomes, \\(\\mathbb{E}[Y^0 \\mid X = x]\\) and \\(\\mathbb{E}[Y^1 \\mid X = x]\\), are continuous at \\(c\\). Estimation is by local linear regression: fit \\(Y\\) on \\(X - c\\) separately on each side within a bandwidth \\(h\\), typically with a triangular kernel, and take the difference in intercepts. The bandwidth trades bias (large \\(h\\)) against variance (small \\(h\\)) and is chosen by data-driven rules, with robustness reported across bandwidths.</p>" +
    "<p>In a <strong>fuzzy</strong> design the probability of treatment jumps at \\(c\\) but not from 0 to 1; the cutoff indicator serves as an instrument, and the estimand becomes the jump in \\(Y\\) divided by the jump in the treatment probability — a local average treatment effect for cutoff compliers. Key diagnostics: continuity of the density of \\(X\\) at \\(c\\) (against manipulation) and no jumps in predetermined covariates at \\(c\\).</p>",
  example:
    "<p>A lender grants a credit-line increase to applicants with credit score \\(\\ge 650\\). Outcome: weekly card spending in pounds. Local linear fits near the cutoff:</p>" +
    "<p>Below: \\(\\hat{Y} = 30 + 0.20\\,(X - 650)\\). &nbsp; Above: \\(\\hat{Y} = 38 + 0.25\\,(X - 650)\\).</p>" +
    "<p>At the cutoff the fitted values are 30 (from the left) and 38 (from the right), so</p>" +
    "<p>$$ \\hat{\\tau}_{RD} = 38 - 30 = 8 $$</p>" +
    "<p>— the credit-line increase raises weekly spending by about £8 for marginal applicants. Sanity checks on the fitted lines: at \\(X = 640\\), \\(30 + 0.20 \\times (-10) = 28\\); at \\(X = 660\\), \\(38 + 0.25 \\times 10 = 40.5\\). Note the slopes differ on each side — imposing a common slope is an unnecessary restriction, and the estimate is the gap between intercepts at 650, not the gap between raw group means.</p>",
  assumptions: [
    "No precise manipulation: units cannot finely control their value of the running variable around the cutoff, so the density of the running variable is continuous at the threshold.",
    "Continuity: the conditional expectations of both potential outcomes are continuous in the running variable at the cutoff — nothing else relevant jumps there.",
    "The cutoff rule is actually followed (sharp), or the jump in treatment probability at the cutoff is substantial (fuzzy).",
    "The local functional form is adequate within the chosen bandwidth.",
    "For fuzzy RD: the cutoff affects the outcome only through treatment, and crossing it never discourages take-up (monotonicity)."
  ],
  limitations: [
    "Identification is local: the estimate applies to units at the cutoff, and extrapolating to units far from it requires assumptions RD does not provide.",
    "Effective sample size is small because only observations near the cutoff carry information, so estimates are noisy and underpowered relative to the full sample.",
    "Results can be sensitive to bandwidth and specification; high-order global polynomials in particular produce erratic boundary behaviour.",
    "If agents can sort precisely around the threshold (retaking a test, managing a score), the design collapses — those just above are no longer comparable to those just below.",
    "Multiple programmes sharing the same cutoff make the jump uninterpretable as the effect of any one of them."
  ],
  natural:
    "<p>Regression discontinuity is my favourite quasi-experimental design because the source of identification is so transparent. Whenever treatment is assigned by a threshold rule — a credit score, an exam mark, an index-inclusion rank — the people just either side of the cutoff are essentially identical; whether you land at 649 or 651 has a large element of luck. So treatment switches on discontinuously while everything else about people varies smoothly, and any jump in the outcome right at the cutoff has to be the treatment effect for those marginal units.</p>" +
    "<p>Practically, I fit local linear regressions on each side of the cutoff within a bandwidth and take the difference in intercepts, then show the result is stable across bandwidths. The two things I always check are manipulation and covariate smoothness: if people can precisely game the running variable, you see bunching in its density just above the cutoff, and comparability dies. And predetermined covariates should not jump at the threshold — if they do, something other than treatment changes there.</p>" +
    "<p>The honest limitation is that it's a local estimate — I learn the effect for people near the threshold, which is often exactly the policy-relevant group, but not for everyone. And because only observations near the cutoff are informative, RD estimates are noisier than the sample size suggests. Where the rule isn't followed perfectly, I'd use the cutoff as an instrument — that's fuzzy RD.</p>",
  followUps: [
    {
      q: "How would you detect manipulation of the running variable?",
      a: "Two standard checks. First, a density test: estimate the density of the running variable on each side of the cutoff and test for a discontinuity — if applicants can nudge their score over the line, you see a trough just below and a spike just above. Second, covariate balance: run the RD estimation with predetermined covariates as outcomes; they should show no jump at the cutoff. I'd also think institutionally — who knows the cutoff, who can influence the score, is retaking possible? A subtle point: some noise in the running variable is fine; the assumption fails only when control is precise, because imprecise manipulation still randomises units across the line."
    },
    {
      q: "What is fuzzy RD and what exactly does it identify?",
      a: "Fuzzy RD is the case where crossing the cutoff changes the probability of treatment rather than determining it — say approval jumps from 30% to 80% at the threshold. The cutoff indicator becomes an instrument for treatment: the estimand is the jump in the outcome divided by the jump in the take-up probability, which is exactly a Wald estimator. Under monotonicity it identifies a local average treatment effect for compliers at the cutoff — people whose treatment status is actually moved by the rule — which is doubly local: local to the cutoff and to compliers. All the IV caveats apply, including a weak-instrument problem when the take-up jump is small."
    },
    {
      q: "Why not fit one high-order polynomial across the whole sample instead of going local?",
      a: "Because global polynomials behave worst exactly where RD needs them to behave best — at the boundary. A high-order fit assigns heavy influence to observations far from the cutoff and can oscillate near it, manufacturing spurious jumps or erasing real ones; the estimated 'effect' can swing wildly with the polynomial order for no substantive reason. Standard practice is local linear regression within a bandwidth, ideally with a triangular kernel so the nearest observations get the most weight, reporting robustness across bandwidths and using bias-aware confidence intervals."
    },
    {
      q: "Where does RD show up in finance?",
      a: "Threshold rules are everywhere in markets. Index inclusion is the classic one: stocks crossing a rank or market-cap threshold enter an index, and comparing firms just inside versus just outside identifies the effect of passive ownership on prices, liquidity and governance. Credit-score cutoffs identify the effect of credit access on borrower behaviour; ratings boundaries — investment grade versus high yield — trigger discontinuous institutional demand; and regulatory thresholds based on size create discontinuities in compliance burden. The caveat I would flag is manipulation: firms and issuers often know these thresholds and manage towards them, so the density test is not optional."
    }
  ],
  mistakes: [
    "Presenting the RD estimate as an average effect for the whole population — it is the effect at the cutoff, full stop.",
    "Skipping the manipulation and covariate-balance checks, which are the design's main falsification tests.",
    "Comparing raw means above and below the cutoff instead of the limits of fitted regression functions — that conflates the jump with the slope of the running variable.",
    "Imposing the same slope on both sides of the cutoff without justification, or trusting a high-order global polynomial fit.",
    "Confusing the running variable with the treatment: the score is not the treatment; crossing the threshold is."
  ]
});

/* ------------------------------------------------------------------
   3. Randomised controlled trials
   ------------------------------------------------------------------ */
EFDS.interviewCards.push({
  id: "rcts",
  title: "Randomised controlled trials",
  subjects: ["econometrics"],
  required: [{ topic: "statistics", level: 3 }],
  planTopic: "statistics",
  tenSecond: "A randomised controlled trial assigns treatment by chance, making treated and control groups comparable in expectation, so the difference in average outcomes is an unbiased estimate of the average treatment effect.",
  plain:
    "<p>The fundamental problem of causal inference is that you never see the same unit both treated and untreated. Comparing people who chose treatment with people who did not is dangerous, because the choosers differ in ways that also affect the outcome.</p>" +
    "<p>Randomisation solves this by taking the choice away. When a coin flip decides who is treated, the treated and control groups have the same distribution of everything — age, wealth, risk appetite, things you cannot even name — in expectation. Any systematic difference in outcomes must then be caused by the treatment, and the difference in group means estimates the average treatment effect without further modelling.</p>" +
    "<p>This is why RCTs are the benchmark other methods are judged against, and why industry runs the same design constantly under the name A/B testing. The catch is that many important questions cannot be randomised — you cannot assign countries to interest-rate regimes — which is exactly why the quasi-experimental toolkit exists.</p>",
  technical:
    "<p>Let \\(Y^1_i, Y^0_i\\) be potential outcomes and \\(T_i\\) the treatment indicator. Random assignment gives independence \\((Y^1_i, Y^0_i) \\perp T_i\\), hence</p>" +
    "<p>$$ \\mathbb{E}[Y \\mid T=1] - \\mathbb{E}[Y \\mid T=0] = \\mathbb{E}[Y^1] - \\mathbb{E}[Y^0] = \\text{ATE}. $$</p>" +
    "<p>The selection-bias term \\(\\mathbb{E}[Y^0 \\mid T=1] - \\mathbb{E}[Y^0 \\mid T=0]\\), which plagues observational comparisons, is zero by design. For binary outcomes with sample proportions \\(\\hat{p}_T, \\hat{p}_C\\) and arm sizes \\(n_T, n_C\\), the difference in means has standard error</p>" +
    "<p>$$ \\text{SE} = \\sqrt{ \\frac{\\hat{p}_T(1-\\hat{p}_T)}{n_T} + \\frac{\\hat{p}_C(1-\\hat{p}_C)}{n_C} }. $$</p>" +
    "<p>Identification additionally requires SUTVA — no interference between units and a single version of treatment. With imperfect compliance, comparing by <em>assignment</em> gives the intention-to-treat effect (ITT); scaling the ITT by the compliance rate — instrumenting treatment received with treatment assigned — gives the local average treatment effect for compliers. Randomisation guarantees balance in expectation, not in any single sample, so stratified randomisation and pre-registered covariate adjustment are used to improve precision.</p>",
  example:
    "<p>A bank tests an email nudge for a savings product: 1,000 customers are randomised to receive it, 1,000 to a control. Sign-up rates: treatment \\(\\hat{p}_T = 0.11\\), control \\(\\hat{p}_C = 0.08\\).</p>" +
    "<p>Estimated effect: \\(0.11 - 0.08 = 0.03\\), i.e. 3 percentage points.</p>" +
    "<p>$$ \\text{SE} = \\sqrt{ \\tfrac{0.11 \\times 0.89}{1000} + \\tfrac{0.08 \\times 0.92}{1000} } = \\sqrt{0.0000979 + 0.0000736} = \\sqrt{0.0001715} \\approx 0.0131. $$</p>" +
    "<p>So \\(z = 0.03 / 0.0131 \\approx 2.29\\) (two-sided \\(p \\approx 0.022\\)), and the 95% confidence interval is \\(0.03 \\pm 1.96 \\times 0.0131 \\approx (0.004,\\ 0.056)\\): the nudge raises sign-ups by between roughly 0.4 and 5.6 percentage points. The effect is statistically significant, but note how wide the interval is even with 2,000 customers — detecting small lifts needs large samples.</p>",
  assumptions: [
    "Assignment is genuinely random and implemented correctly — no interference with the randomisation by staff or subjects.",
    "SUTVA: one unit's treatment does not affect another unit's outcome, and the treatment is the same thing for everyone who receives it.",
    "No differential attrition: dropping out of the sample is unrelated to treatment arm.",
    "Outcomes are measured the same way in both arms (no measurement asymmetry, e.g. treated users being monitored more closely).",
    "For the ITT-to-treatment-effect conversion: assignment affects outcomes only through take-up, and there are no defiers."
  ],
  limitations: [
    "External validity: an effect estimated on one population, at one time, at experimental scale may not transfer — scaling a nudge to all customers can change its effect.",
    "Many questions cannot be randomised for ethical, practical or market-structure reasons — monetary policy, systemic risk, anything requiring randomising prices in a live market with strategic participants.",
    "Randomisation balances covariates in expectation, not in any single draw; unlucky imbalance in a small trial is real and motivates stratification.",
    "Non-compliance and attrition degrade the clean design — ITT stays valid but answers a different question from the effect of treatment itself.",
    "Interference is endemic in financial settings: treated traders interact with control traders through the same order book, violating SUTVA.",
    "Experiments measure short-run responses; long-run or equilibrium effects (competitors reacting, customers habituating) are usually out of reach."
  ],
  natural:
    "<p>The reason RCTs are the gold standard is that randomisation deletes selection bias by construction. The core problem with observational data is that people who take a treatment differ from people who don't, in ways that also drive outcomes. When a coin flip assigns treatment, both groups have the same distribution of everything — observed and unobserved — in expectation, so the difference in mean outcomes is an unbiased estimate of the causal effect, with no modelling assumptions beyond the design itself. In industry this is A/B testing: at a bank or a trading platform you'd randomise a nudge, a fee structure, an interface change, and read the effect straight off the difference in means.</p>" +
    "<p>What I'd stress is that the design still has failure modes. If compliance is imperfect, the honest estimate is intention-to-treat — the effect of being offered the treatment — and recovering the effect of treatment itself means using assignment as an instrument. If treated and control units interact — very common in markets, where they share an order book — SUTVA breaks and the comparison is contaminated. Differential attrition can quietly reintroduce the selection you designed away.</p>" +
    "<p>And the deepest limitation is that randomisation buys internal validity, not external validity: the cleanest estimate in the world is still an estimate for that population, that implementation, that scale. Since most of the big questions in finance can't be randomised at all, RCTs mostly serve as the benchmark my quasi-experimental designs are trying to imitate.</p>",
  followUps: [
    {
      q: "Half your treatment group never opened the email. What do you report?",
      a: "I'd report the intention-to-treat effect as the headline: the difference in outcomes by assignment. It's unbiased because assignment is random, and it answers the deployable question — what happens if we roll out the offer, given realistic take-up. If stakeholders want the effect of actually receiving the treatment, I'd use random assignment as an instrument for receipt: the ITT divided by the difference in take-up rates between arms, which is the Wald estimator. That recovers the average effect for compliers, under the exclusion restriction that mere assignment doesn't move outcomes except through receipt. What I would never do is compare openers with non-openers directly — opening is self-selected, and that comparison reintroduces exactly the bias the trial was built to kill."
    },
    {
      q: "Your randomised groups turn out imbalanced on a key covariate. Was the randomisation broken?",
      a: "Not necessarily — randomisation guarantees balance in expectation, not in every draw, and with many covariates some will look imbalanced by chance; with twenty independent covariates you expect about one significant imbalance at the 5% level. I'd first check the mechanism for genuine failure — implementation bugs are more common than bad luck. If the mechanism is sound, the estimator is still unbiased, but I'd adjust for the imbalanced covariate in a pre-specified regression to improve precision, and note that conditional on this draw the unadjusted estimate may be off. The real lesson is prevention: stratify the randomisation on the few covariates you know are strongly prognostic, so balance is guaranteed rather than probable."
    },
    {
      q: "What goes wrong with continuously monitored A/B tests?",
      a: "Peeking. If you check the result daily and stop when \\(p < 0.05\\), the true false-positive rate is far above 5%, because you're giving yourself many chances for noise to cross the line — the test statistic is a random walk and you're stopping at its maximum. The fixes are either to fix the sample size in advance and test once, or to use methods that are valid under optional stopping: group-sequential designs with alpha-spending, or always-valid sequential inference. The same logic covers testing many metrics or many variants at once — multiplicity inflates false discoveries unless you correct for it. In a commercial setting I'd also pre-register the primary metric, because metric-shopping after the fact is the same disease."
    },
    {
      q: "When is an RCT the wrong tool in finance?",
      a: "Whenever the interesting effect is an equilibrium effect. Randomising across a small set of interacting units tells you about partial-equilibrium responses, but markets aggregate: if I randomise a trading rule across accounts sharing an order book, treated flow moves prices for controls too — SUTVA fails and the comparison understates or distorts the true effect. Anything operating at market level — monetary policy, a market-wide circuit breaker — has no valid control group by nature. There are also ethical and commercial constraints: you can't randomise credit denial lightly. In those settings I'd reach for quasi-experiments — DiD around policy changes, RD at eligibility thresholds, IV from institutional quirks — which trade some credibility for feasibility."
    }
  ],
  mistakes: [
    "Saying randomisation makes the groups 'identical' — it makes them comparable in expectation; any single sample can be imbalanced by chance.",
    "Analysing by treatment received instead of treatment assigned when compliance is imperfect — that reintroduces self-selection.",
    "Ignoring the level of randomisation in inference: if branches were randomised rather than customers, standard errors must be clustered at branch level.",
    "Treating statistical significance as economic significance — a 3-point lift can be significant yet not worth the cost, or vice versa.",
    "Claiming the result generalises automatically — internal validity is what randomisation buys; external validity is a separate argument."
  ]
});

/* ------------------------------------------------------------------
   4. Selection bias
   ------------------------------------------------------------------ */
EFDS.interviewCards.push({
  id: "selection-bias",
  title: "Selection bias",
  subjects: ["econometrics"],
  required: [{ topic: "statistics", level: 2 }],
  planTopic: "statistics",
  tenSecond: "Selection bias arises when the process deciding which observations you get to see is related to the outcome you are measuring, so the sample you observe no longer represents the population you care about.",
  plain:
    "<p>Every dataset is the output of a filter. Funds that closed are missing from fund databases; borrowers who were refused credit are missing from repayment data; stocks that delisted are missing from many price histories. If the filter is related to the outcome — and failure usually is — averages computed on the visible sample are systematically wrong about the full population.</p>" +
    "<p>The trap is that the visible data can look large, clean and internally consistent while being wrong about the question. No amount of extra data fixes it if the extra data passes through the same filter: you converge, very precisely, on the wrong number.</p>" +
    "<p>The discipline is to always ask: what had to be true for this observation to end up in my dataset? In finance the canonical case is survivorship bias — measuring historical performance only on funds or stocks that still exist today, which overstates achievable returns because failure is exactly what removed the others.</p>",
  technical:
    "<p>Let \\(S \\in \\{0,1\\}\\) indicate that a unit is observed. Selection bias is the statement \\(\\mathbb{E}[Y \\mid S=1] \\ne \\mathbb{E}[Y]\\), which occurs whenever \\(S\\) is statistically dependent on \\(Y\\) (directly, or through common causes). Conditioning on being sampled is conditioning on a variable, and if that variable is downstream of the outcome the conditional mean is distorted.</p>" +
    "<p>In treatment-effect settings, the naive comparison of observed groups decomposes as</p>" +
    "<p>$$ \\underbrace{\\mathbb{E}[Y \\mid T=1] - \\mathbb{E}[Y \\mid T=0]}_{\\text{observed gap}} = \\underbrace{\\mathbb{E}[Y^1 - Y^0 \\mid T=1]}_{\\text{ATT}} + \\underbrace{\\mathbb{E}[Y^0 \\mid T=1] - \\mathbb{E}[Y^0 \\mid T=0]}_{\\text{selection bias}}, $$</p>" +
    "<p>so the observed gap equals a causal effect plus a term measuring how the groups would have differed anyway. Randomisation sets the second term to zero. For sample-selection problems, corrections depend on what drives selection: if selection is ignorable given observables, reweighting (inverse probability of selection) works; if selection depends on unobservables correlated with the outcome, one needs a model of the selection equation — the Heckman approach — which leans on strong distributional assumptions or an exclusion restriction: a variable shifting selection but not the outcome.</p>",
  example:
    "<p>A database contains 100 hedge funds launched a decade ago. Sixty survived and averaged 8% annual returns; forty closed, having averaged 1% before closing. A researcher who studies only the current database sees the survivors' 8%.</p>" +
    "<p>True average across all 100 launched funds:</p>" +
    "<p>$$ \\frac{60 \\times 8\\% + 40 \\times 1\\%}{100} = \\frac{480 + 40}{100} = 5.2\\%. $$</p>" +
    "<p>The survivor-only figure overstates the experience of an investor who picked a fund at launch by \\(8\\% - 5.2\\% = 2.8\\) percentage points per year — a huge gap at compounding horizons. Nothing about a larger database of survivors fixes this; the missing 40 funds are missing <em>because</em> they performed badly, so the filter is correlated with the outcome by construction.</p>",
  assumptions: [
    "For a naive sample mean to be unbiased for the population: the sampling/selection mechanism must be independent of the outcome (data effectively missing at random with respect to the outcome).",
    "For reweighting fixes: selection must be ignorable conditional on observed covariates, and selection probabilities must be bounded away from zero.",
    "For Heckman-type corrections: a valid exclusion restriction — something shifting selection but not the outcome — or trust in strong distributional assumptions.",
    "For backtest validity: the investable universe must be defined point-in-time, including assets that later delisted or failed."
  ],
  limitations: [
    "The missing units are often not recorded anywhere, so the magnitude of the bias cannot be estimated from the selected sample alone — external information is needed.",
    "Selection on unobservables cannot be fixed by reweighting on observables, however rich.",
    "Heckman-style corrections are notoriously fragile without a credible exclusion restriction; identification off functional form alone is weak evidence.",
    "Selection can operate at several layers at once (which funds report, which periods they report, which databases include them), and fixing one layer does not fix the others.",
    "More data does not help when the collection filter is unchanged — precision improves around a biased target."
  ],
  natural:
    "<p>Selection bias is the first thing I look for in any dataset, because every dataset is the output of some filter, and the question is whether that filter is related to the outcome. If it is, my sample average is estimating the wrong quantity — not noisily, but systematically — and more data of the same kind makes me more confident in the wrong answer.</p>" +
    "<p>The example I'd give from finance is survivorship bias. Take a hedge fund database: funds that blew up were removed or never reported, so historical average returns computed on today's database describe the winners, not the choice an investor actually faced. If sixty of a hundred funds survived averaging 8% and the forty that died averaged 1%, the achievable average was 5.2% — the survivor number overstates it by nearly three points a year. The same disease affects backtests run on today's index constituents: you're implicitly conditioning on firms having succeeded enough to still be in the index, which is look-ahead selection. The fix is structural, not statistical: point-in-time universes, including dead assets, and databases that retain defunct funds.</p>" +
    "<p>More generally, whenever I see a comparison, I ask what had to happen for each unit to appear in the data. If appearing depends on the outcome — funds report when performance is good, borrowers appear in repayment data only if approved — the comparison is contaminated before any modelling starts, and the remedy is to fix the sampling frame or model the selection explicitly.</p>",
  followUps: [
    {
      q: "How is selection bias different from confounding?",
      a: "Confounding is about a common cause: a third variable drives both treatment and outcome, biasing the treated-versus-control contrast among units you observe. Selection bias is about which units you observe at all, or which you condition on — the distortion comes from the sampling or conditioning process, and it can occur with no treatment in sight, as in survivorship. In graphical terms, confounding is an open backdoor path through a common cause, while selection bias typically comes from conditioning on a common effect — a collider — such as 'being in the database'. The distinction matters for remedies: confounding is addressed by adjusting for the common cause; collider-type selection bias is often <em>created</em> by conditioning, so the fix is to not condition, or to recover the missing units."
    },
    {
      q: "Concretely, how does survivorship bias corrupt a backtest, and how do you build one that avoids it?",
      a: "Two mechanisms. First, universe look-ahead: if I backtest on the current index membership, I only include firms that succeeded enough to be there today, so buy-and-hold strategies look better than they were. Second, missing failures: delisted stocks often drop out of price files, and delisting returns are frequently severe, so excluding them truncates the left tail — this hits small-cap and distressed-stock strategies hardest. The fixes: reconstruct the universe point-in-time, so that each simulated date uses only names actually in the universe on that date; include delisted securities with their delisting returns; and apply the same discipline to fundamentals data, using vintages as originally reported rather than restated figures."
    },
    {
      q: "What is the idea behind the Heckman correction, in one breath?",
      a: "Model the selection process jointly with the outcome. First estimate the probability each unit is selected into the sample — say a probit of employment, or of a fund reporting — then include a correction term derived from that model, the inverse Mills ratio, in the outcome equation. Intuitively, the term controls for 'how surprising it is that this unit is observed', absorbing the correlation between the selection shock and the outcome shock. The catch is identification: it works credibly only with an exclusion restriction — a variable moving selection but not the outcome. Without one, the model is identified purely off the nonlinearity of the normal-distribution assumption, which few people find convincing."
    },
    {
      q: "Give an example where conditioning on a variable creates bias rather than removing it.",
      a: "Take fund databases: suppose skill and marketing budget both help a fund survive, and are unrelated to each other in the population of launched funds. Among survivors, they become negatively correlated — a fund that survived despite weak marketing probably had strong skill, and vice versa, because surviving required at least one of the two. Conditioning on survival — a common effect — has manufactured a correlation that does not exist in the population, and any regression run within the surviving sample inherits it. This is Berkson's paradox, and it is why 'we restricted the sample to complete cases' or 'to firms with continuous data' is not an innocent cleaning step: if completeness is an outcome of the variables under study, the restriction is doing causal damage."
    }
  ],
  mistakes: [
    "Suggesting a larger sample cures it — selection bias is systematic, so more filtered data means converging precisely on the wrong number.",
    "Treating it as only a treatment-assignment problem — selection into the dataset itself (survivorship, reporting, attrition) biases even a simple mean.",
    "Conflating it with confounding — one is about who gets treated, the other about who gets observed; the remedies differ.",
    "Forgetting that conditioning on a common effect (a collider) creates selection bias, so adding controls or restricting samples can introduce the problem.",
    "Quoting the survivorship example without the mechanism — the point is that the disappearance is caused by the outcome, which is what makes the filter informative."
  ]
});

/* ------------------------------------------------------------------
   5. Confounding
   ------------------------------------------------------------------ */
EFDS.interviewCards.push({
  id: "confounding",
  title: "Confounding",
  subjects: ["econometrics"],
  required: [{ topic: "statistics", level: 2 }],
  planTopic: "statistics",
  tenSecond: "Confounding is when a third variable drives both the treatment and the outcome, so their raw association mixes the true causal effect with the confounder's influence.",
  plain:
    "<p>Suppose you find that firms using a particular risk system have fewer trading losses. Before concluding the system works, ask: what kind of firm buys such a system? Probably larger, better-governed firms — and good governance reduces losses through many channels. The system and the outcome share a common cause, and the raw comparison credits the system with the effect of governance.</p>" +
    "<p>That common cause is a confounder. It creates an association between treatment and outcome that is not causal — or masks one that is, since bias can run either way. This is the precise content of the slogan that correlation is not causation: the correlation is real, but part of it flows through a backdoor.</p>" +
    "<p>Two families of remedies exist. Adjust: measure the confounder and compare like with like — regression, matching, stratification. Or design around it: find variation in treatment that the confounder does not touch, which is what RCTs, instrumental variables, difference-in-differences and regression discontinuity are for.</p>",
  technical:
    "<p>Omitted-variable bias makes confounding quantitative. Suppose the true model is</p>" +
    "<p>$$ y = \\beta_0 + \\beta_1 x + \\beta_2 z + u, $$</p>" +
    "<p>with \\(z\\) unobserved, and the linear projection of \\(z\\) on \\(x\\) has slope \\(\\delta = \\mathrm{Cov}(x,z)/\\mathrm{Var}(x)\\). Then the short regression of \\(y\\) on \\(x\\) alone converges to</p>" +
    "<p>$$ \\tilde{\\beta}_1 = \\beta_1 + \\beta_2 \\, \\delta. $$</p>" +
    "<p>The bias is the product of (i) the omitted variable's effect on the outcome and (ii) its association with the regressor — so it vanishes if either \\(\\beta_2 = 0\\) (not a cause of \\(y\\)) or \\(\\delta = 0\\) (unrelated to \\(x\\)), and its <em>sign</em> is the product of the two signs, which lets you reason about the direction of bias before seeing any data. In causal-graph language, a confounder opens a backdoor path \\(x \\leftarrow z \\rightarrow y\\); identification by adjustment requires conditioning on a set of variables blocking every backdoor path while conditioning on no collider or mediator. The corresponding statistical condition is conditional independence: \\((Y^1, Y^0) \\perp T \\mid Z\\) — selection on observables.</p>",
  example:
    "<p>Truth: \\( y = 2 + 0.5x + 3z + u \\), but \\(z\\) is omitted, and \\(z\\) is related to \\(x\\) by \\( z = 1 + 0.4x + v \\) (so \\(\\delta = 0.4\\)).</p>" +
    "<p>The short regression of \\(y\\) on \\(x\\) alone estimates</p>" +
    "<p>$$ \\tilde{\\beta}_1 = 0.5 + 3 \\times 0.4 = 0.5 + 1.2 = 1.7. $$</p>" +
    "<p>The true direct effect is 0.5, but the naive slope is 1.7 — more than three times too large — because each unit of \\(x\\) drags 0.4 units of \\(z\\) with it, and each of those contributes 3 to \\(y\\). (Simulating this model with 200,000 draws gives a short-regression slope of 1.69, confirming the formula.) A finance reading: \\(y\\) is a strategy's return, \\(x\\) the signal being evaluated, \\(z\\) market exposure; if the signal is correlated with beta, its apparent alpha of 1.7 is mostly borrowed market risk premium.</p>",
  assumptions: [
    "For adjustment to identify the causal effect: all confounders are observed and included — conditional independence (selection on observables) holds.",
    "The adjustment set blocks every backdoor path while excluding mediators and colliders.",
    "Confounders are measured accurately — controlling for a noisy proxy removes only part of the bias.",
    "The functional form of the adjustment is adequate (a linear control for a nonlinear relationship leaves residual confounding)."
  ],
  limitations: [
    "Unobserved confounding is untestable from the joint distribution of the data alone; adjustment-based claims rest on subject-matter argument, not statistics.",
    "Adding controls is not monotonically good: conditioning on a mediator removes part of the true effect, and conditioning on a collider manufactures bias.",
    "Signing the bias requires knowing the signs of two relationships, which is sometimes contestable.",
    "Sensitivity analysis bounds how strong hidden confounding would need to be, but cannot rule it out.",
    "Large samples do nothing for confounding — the bias term is in the estimand, not the noise."
  ],
  natural:
    "<p>Confounding is the reason correlation isn't causation, made precise. A confounder is a variable that drives both the treatment and the outcome, so the raw association between them mixes the causal effect with the confounder's influence — and the mixing can inflate, shrink, or flip the sign of what you see.</p>" +
    "<p>What I like about the econometrics framing is that it's quantitative, not merely a slogan. The omitted-variable-bias formula says the bias equals the omitted variable's effect on the outcome times its association with the regressor. That gives me two practical tools. First, I can sign the bias before seeing data: if both relationships are positive, my naive estimate is biased upwards. Second, it tells me exactly when I'm safe — the omitted variable must either not affect the outcome or be unrelated to my regressor. The example I'd give in finance: evaluating a trading signal where the signal is correlated with market beta. The naive regression attributes the market's risk premium to the signal, and the 'alpha' is largely borrowed beta — which is why we evaluate against factor models rather than raw returns.</p>" +
    "<p>On remedies, there are two roads. If I can measure the confounders, I adjust — regression, matching — but that stands on the assumption that I've measured <em>all</em> of them, which I can never verify. If I can't, I look for a design: an experiment, an instrument, a discontinuity, a policy change — some source of variation in treatment that the confounder doesn't touch. And I'm careful that controlling more isn't automatically better: conditioning on a mediator or a collider makes things worse, so the choice of controls is a causal decision, not a kitchen-sink one.</p>",
  followUps: [
    {
      q: "How do you reason about the direction of omitted-variable bias?",
      a: "Sign the two pieces of the bias term and multiply. The bias on the coefficient of \\(x\\) is the omitted variable's effect on \\(y\\) times its association with \\(x\\). Take estimating the effect of education on wages with ability omitted: ability raises wages (positive) and correlates positively with education (positive), so positive times positive means the naive return to education is biased upwards. If the omitted variable's two relationships have opposite signs, the naive estimate is biased downwards — it can even mask a true positive effect entirely. In an interview I'd add the caveat that this clean logic applies to one omitted variable; with several, or with other controls in the model, the terms interact and the net direction needs more care."
    },
    {
      q: "Confounder, mediator, collider — which do you control for and why?",
      a: "Control for confounders, never for colliders, and for mediators only if you deliberately want a direct rather than total effect. A confounder causes both treatment and outcome — a backdoor path that conditioning closes; that's the good control. A mediator sits on the causal path from treatment to outcome — controlling for it soaks up part of the very effect you're estimating; if I control for savings behaviour when estimating a financial-education programme's effect on wealth, I remove the programme's main channel. A collider is caused by both — conditioning on it opens a spurious path that was closed, actively creating bias; sample-selection variables are the classic case. The moral is that control selection is a causal-structure decision: 'we controlled for everything available' is not rigour, it's roulette."
    },
    {
      q: "The confounder is unobserved and you cannot run an experiment. What are your options?",
      a: "Design-based strategies plus honesty about robustness. If the confounder is time-invariant and I have panel data, fixed effects difference it out. If a policy change hits some units and not others, difference-in-differences uses the untreated units to absorb common shocks. If treatment is assigned by a threshold, regression discontinuity gives local comparability. If I can find an instrument — something shifting treatment but not the outcome directly — IV recovers a causal effect for compliers. Each swaps 'no unobserved confounding' for a different, hopefully more defensible assumption: parallel trends, no manipulation, exclusion. If none is available, I'd run a sensitivity analysis — how strong would a hidden confounder have to be, relative to the observed ones, to explain away the result — and report that bound rather than pretending the problem is absent."
    },
    {
      q: "Doesn't a big enough dataset make this go away?",
      a: "No — sample size addresses variance, and confounding is bias. The omitted-variable formula has no \\(n\\) in it: the short regression converges to the true effect plus the bias term, so more data means a tighter confidence interval around the wrong number. Arguably big data makes the situation more dangerous, because tiny standard errors project false confidence and significance tests will happily reject at any conventional level for an effect that is entirely confounded. The dimensionality of modern data does help in one respect: more measured covariates can make selection-on-observables more plausible, and methods like double machine learning let flexible models do the adjusting with valid inference. But the identifying assumption is unchanged — the confounders must be in the data — and that is a claim about the world, not about the model."
    }
  ],
  mistakes: [
    "Offering 'correlation is not causation' without the mechanism — name the common cause and the backdoor path it opens.",
    "Recommending controlling for every available variable — mediators and colliders make the estimate worse, not better.",
    "Refusing to sign the bias — the OVB formula usually tells you the direction, and interviewers expect you to use it.",
    "Claiming a rich set of controls 'solves' confounding — selection on observables is an untestable assumption, and controls measured with error under-correct.",
    "Suggesting larger samples reduce confounding — the bias sits in the estimand and survives any sample size."
  ]
});

/* ------------------------------------------------------------------
   6. Instrumental variables
   ------------------------------------------------------------------ */
EFDS.interviewCards.push({
  id: "instrumental-variables",
  title: "Instrumental variables",
  subjects: ["econometrics"],
  required: [{ topic: "econometrics", level: 3 }],
  planTopic: "econometrics",
  tenSecond: "Instrumental variables recover a causal effect when treatment is endogenous, by using a variable that shifts the treatment but affects the outcome only through the treatment.",
  plain:
    "<p>Sometimes the treatment you care about is hopelessly entangled with unobservables — people choose it, markets set it, or it is measured with error. Regression on such a variable is biased no matter how many controls you add.</p>" +
    "<p>An instrument is a lever from outside the system: something that moves the treatment around but has no other route to the outcome. If nudging the lever moves the outcome, that movement can only have travelled through the treatment — so dividing the outcome response by the treatment response isolates the causal effect, at least for the units the lever actually moved.</p>" +
    "<p>The catch is that the crucial property — no other route to the outcome — is an assumption about the world, not something the data can confirm. The credibility of an IV study lives or dies on the story for that exclusion restriction, which is why good instruments come from institutional quirks, policy rules and genuine accidents rather than from statistical search.</p>",
  technical:
    "<p>In \\( y = \\beta_0 + \\beta_1 x + u \\) with \\(\\mathrm{Cov}(x, u) \\ne 0\\) (endogeneity from omitted variables, simultaneity or measurement error), OLS is inconsistent. An instrument \\(z\\) must satisfy <strong>relevance</strong>, \\(\\mathrm{Cov}(z, x) \\ne 0\\), and <strong>exogeneity/exclusion</strong>, \\(\\mathrm{Cov}(z, u) = 0\\): \\(z\\) is as good as randomly assigned and affects \\(y\\) only through \\(x\\). Then</p>" +
    "<p>$$ \\beta_1^{IV} = \\frac{\\mathrm{Cov}(z, y)}{\\mathrm{Cov}(z, x)}, $$</p>" +
    "<p>and with a binary instrument this is the <strong>Wald estimator</strong>, \\(\\big(\\mathbb{E}[y \\mid z{=}1] - \\mathbb{E}[y \\mid z{=}0]\\big) / \\big(\\mathbb{E}[x \\mid z{=}1] - \\mathbb{E}[x \\mid z{=}0]\\big)\\). With covariates and multiple instruments, two-stage least squares projects \\(x\\) on the instruments and exogenous controls, then regresses \\(y\\) on the fitted values — with standard errors computed for the two-step procedure, not by running the stages manually. Under heterogeneous treatment effects, adding <strong>monotonicity</strong> (the instrument never pushes anyone's treatment the wrong way) yields the local average treatment effect: the average effect among compliers, the units whose treatment status the instrument changes. Weak instruments — a small first-stage correlation — make 2SLS biased towards OLS and standard inference unreliable, so the first-stage strength must be reported and weak-instrument-robust methods used when in doubt.</p>",
  example:
    "<p>A firm wants the effect of a risk-management course (\\(x\\), taken or not) on a desk-level compliance score (\\(y\\)), but volunteers for the course differ from non-volunteers. It randomly sends an encouragement email (\\(z\\)) to half the staff.</p>" +
    "<p>Course take-up: \\(\\mathbb{E}[x \\mid z{=}1] = 0.8\\), \\(\\mathbb{E}[x \\mid z{=}0] = 0.4\\) — first stage \\(0.8 - 0.4 = 0.4\\).<br>" +
    "Compliance scores: \\(\\mathbb{E}[y \\mid z{=}1] = 12\\), \\(\\mathbb{E}[y \\mid z{=}0] = 10\\) — reduced form \\(12 - 10 = 2\\).</p>" +
    "<p>$$ \\hat{\\beta}_{Wald} = \\frac{2}{0.4} = 5. $$</p>" +
    "<p>The course raises compliance scores by 5 points for compliers — staff who took it because of the email. The intuition for the division: the email lifted average scores by 2 points, but it only changed treatment for 40% of staff, so the per-treated-person effect must be \\(2 / 0.4 = 5\\). This is valid only if the email itself has no direct effect on compliance behaviour — the exclusion restriction.</p>",
  assumptions: [
    "Relevance: the instrument genuinely moves the endogenous treatment, with a first stage strong enough for reliable inference.",
    "Independence: the instrument is as good as randomly assigned — unrelated to the unobserved determinants of the outcome.",
    "Exclusion restriction: the instrument affects the outcome through the treatment only, with no direct or third-channel path.",
    "Monotonicity (for the LATE interpretation): the instrument moves no one's treatment in the opposite direction — no defiers.",
    "SUTVA: one unit's instrument or treatment does not affect another unit's outcome."
  ],
  limitations: [
    "The exclusion restriction is untestable; the data cannot distinguish a valid instrument from an invalid one, so credibility rests entirely on design and institutional argument.",
    "Weak instruments bias 2SLS towards the OLS it was meant to fix and make conventional confidence intervals misleading.",
    "Under heterogeneous effects IV identifies a LATE — the effect for compliers with that particular instrument — which may differ from the ATE and from what policy needs; different valid instruments legitimately give different numbers.",
    "IV is much less precise than OLS: it uses only the variation in treatment induced by the instrument, so standard errors can be an order of magnitude larger.",
    "Even small violations of exclusion are amplified when the first stage is modest, since any direct effect of the instrument is scaled up by the reciprocal of the first stage."
  ],
  natural:
    "<p>Instrumental variables are what I reach for when the regressor I care about is endogenous — correlated with the error term because of omitted variables, reverse causality, or measurement error — and no amount of controlling will fix it. The idea is to find an instrument: a variable that shifts the treatment but has no other route to the outcome. If wiggling the instrument moves the outcome, that movement must have passed through the treatment, so the ratio of the two responses — the reduced form over the first stage — is a causal effect. With a binary instrument that ratio is the Wald estimator, and two-stage least squares generalises it to multiple instruments and controls.</p>" +
    "<p>The three things I'd immediately flag about any IV are these. First, the exclusion restriction is untestable — it's an economic argument, not a statistical one, so the whole design stands on the story for why the instrument has no direct path to the outcome. Second, weak instruments: if the first stage is feeble, 2SLS is biased back towards the OLS I was escaping and my confidence intervals lie to me, so I report first-stage strength and use robust inference when it's marginal. Third, interpretation: with heterogeneous effects, IV gives me the effect for compliers — the people the instrument actually moved — not the population average. That's not a flaw so much as a fact about what the variation can identify, but it means two valid instruments can honestly disagree.</p>" +
    "<p>My mental model for a good instrument is an accident with a paper trail — random assignment of an encouragement, a lottery, an arbitrary institutional rule — rather than anything discovered by searching for correlations.</p>",
  followUps: [
    {
      q: "The exclusion restriction is untestable — so how do you defend it?",
      a: "By design and by falsification, in that order. The best defence is architectural: if the instrument is randomised or set by an arbitrary rule, independence is guaranteed and only the no-direct-channel part needs an argument, which I'd make institutionally — who could the instrument plausibly affect, through what mechanism, and why is every channel other than treatment closed? Then falsification: check the instrument doesn't predict predetermined covariates; test it on placebo outcomes or subpopulations where the treatment channel is absent — an effect there is evidence of a direct path. With more instruments than endogenous variables, over-identification tests check the instruments tell a consistent story, but that only tests them against each other — if all share the same flaw, the test passes anyway. So the honest summary is: you argue exclusion, you don't prove it."
    },
    {
      q: "What actually goes wrong with a weak instrument?",
      a: "Two things. First, bias: in finite samples 2SLS is biased towards OLS, and the weaker the first stage the worse it gets — in the limit of an irrelevant instrument, 2SLS reproduces the very endogeneity problem you started with, and adding many weak instruments makes this worse, not better. Second, inference: the 2SLS estimator's distribution becomes badly non-normal, so conventional standard errors and the usual critical values understate uncertainty, sometimes wildly. Diagnostics start with the first-stage F-statistic, but I'd treat rules of thumb like F above ten as folklore rather than a guarantee — more recent work suggests reliable conventional inference needs a much stronger first stage. When strength is in doubt, I'd use identification-robust methods such as Anderson–Rubin confidence sets, which stay valid however weak the instrument is."
    },
    {
      q: "Your IV estimate is 5 but OLS gives 2. Which do you believe, and what explains the gap?",
      a: "I'd resist declaring a winner and instead decompose the gap into three candidate explanations. One: OLS is biased by the endogeneity IV was designed to remove — here, if reluctant course-takers are the more diligent staff, OLS could understate the effect. Two: the estimands differ — IV is a LATE for compliers, and if the email moved exactly the people who benefit most from training, their effect genuinely exceeds the average; neither number is wrong, they answer different questions. Three: the IV is contaminated — a slightly invalid exclusion gets amplified by dividing by a 0.4 first stage, so a small direct effect of the email inflates the estimate substantially. I'd also note IV's larger standard errors: the difference between 5 and 2 may not even be statistically meaningful. The decision then rests on which story survives scrutiny of the design."
    },
    {
      q: "Where do instruments show up in finance and market microstructure?",
      a: "Anywhere price and quantity are simultaneous, you need something that shifts one curve but not the other — that is the original IV problem. To estimate demand elasticity for a stock, you can use flows that are plausibly unrelated to fundamentals: index reconstitutions force tracking funds to trade for mechanical reasons, and mutual-fund fire sales driven by their own investors' redemptions shift supply of the underlying shares without news about the firm. Both serve as instruments for price changes or order flow. In corporate finance, arbitrary policy thresholds and rule changes play the same role. The discipline is identical to anywhere else: the flow must carry no information about the outcome except through the trading it forces — and that assumption deserves the same scepticism in finance as anywhere, since 'uninformed' flow has a habit of being less uninformed than claimed."
    }
  ],
  mistakes: [
    "Saying over-identification or any statistical test 'verifies' the exclusion restriction — it is untestable; tests only compare instruments against each other.",
    "Interpreting an IV estimate as the population average treatment effect — under heterogeneity it is the compliers' effect for that instrument.",
    "Running the two stages of 2SLS by hand and reporting the second-stage standard errors, which are wrong because they ignore the estimated first stage.",
    "Treating a first-stage F above ten as a safety certificate rather than a rough diagnostic.",
    "Forgetting that a weak first stage amplifies small exclusion violations — the direct effect of the instrument is divided by the first stage too."
  ]
});

/* ---- interview-2.js ---- */
/* interview-2.js — interview cards: panel data, OVB, Gini, Type I/II errors,
   calibration. Concatenated into data/interview.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.interviewCards = EFDS.interviewCards || [];

EFDS.interviewCards.push({
  id: "panel-data",
  title: "Panel data and fixed effects",
  subjects: ["econometrics"],
  required: [{ topic: "econometrics", level: 3 }],
  planTopic: "econometrics",
  tenSecond: "Panel data follows the same units over time, and fixed effects use only the within-unit variation, so anything constant about a unit — observed or not — is automatically controlled for.",
  plain: "<p>Panel data means you observe the same entities — firms, funds, countries, people — repeatedly over time. That repetition is valuable: instead of comparing firm A with firm B, you can compare firm A with <em>itself</em> at a different point in time.</p><p>Fixed effects is the estimator that makes that comparison. It gives every unit its own intercept, which is equivalent to subtracting each unit's own average from all its observations before running the regression. Anything about a unit that never changes over the sample — its industry, its culture, a manager's fixed skill — is swept out along with the intercept, whether you measured it or not.</p><p>The price is that you throw away all the between-unit variation. If your regressor barely moves within units, fixed effects has almost nothing left to work with, and the estimate becomes noisy.</p>",
  technical: "<p>The model is $$ y_{it} = \\beta x_{it} + \\alpha_i + \\varepsilon_{it}, $$ where \\(\\alpha_i\\) is an unobserved, time-invariant unit effect that may be correlated with \\(x_{it}\\). The within transformation subtracts unit means: $$ y_{it} - \\bar{y}_i = \\beta\\,(x_{it} - \\bar{x}_i) + (\\varepsilon_{it} - \\bar{\\varepsilon}_i), $$ which eliminates \\(\\alpha_i\\) because it is constant within each unit. OLS on the demeaned data is the fixed-effects (within) estimator; it is numerically identical to least squares with a dummy variable for every unit (LSDV).</p><p>Consistency requires <strong>strict exogeneity</strong>: \\( \\mathbb{E}[\\varepsilon_{it} \\mid x_{i1},\\dots,x_{iT}, \\alpha_i] = 0 \\) — the errors must be unrelated to the regressor in <em>every</em> period, not only the current one. Because demeaning induces serial correlation in the transformed errors, standard errors should be clustered at the unit level. Two-way fixed effects add time dummies \\(\\lambda_t\\) to absorb shocks common to all units in a period.</p>",
  example: "<p>Two firms, two years. Firm A: \\((x,y) = (2,5)\\) then \\((4,9)\\). Firm B: \\((6,3)\\) then \\((8,7)\\).</p><p><strong>Pooled OLS.</strong> Overall means are \\(\\bar{x}=5\\), \\(\\bar{y}=6\\). The cross-products \\((x_i-\\bar{x})(y_i-\\bar{y})\\) are \\(+3, -3, -3, +3\\), which sum to 0, so the pooled slope is exactly <strong>0</strong>: the data look like x has no effect at all.</p><p><strong>Fixed effects.</strong> Demean within each firm. Firm A (\\(\\bar{x}_A=3, \\bar{y}_A=7\\)) gives demeaned pairs \\((-1,-2), (1,2)\\); Firm B (\\(\\bar{x}_B=7, \\bar{y}_B=5\\)) gives \\((-1,-2), (1,2)\\). The within slope is \\( \\frac{\\sum \\tilde{x}\\tilde{y}}{\\sum \\tilde{x}^2} = \\frac{8}{4} = \\mathbf{2} \\). The implied firm intercepts are \\(\\alpha_A = 7 - 2\\times 3 = 1\\) and \\(\\alpha_B = 5 - 2\\times 7 = -9\\), and the model \\(y = 2x + \\alpha_i\\) fits all four observations exactly.</p><p>The pooled estimate was destroyed by a firm-level confounder: the high-x firm happens to have a much lower intercept. Within each firm, raising x by one unit raises y by two.</p>",
  assumptions: [
    "Strict exogeneity: errors are uncorrelated with the regressors in all periods, not only contemporaneously.",
    "The confounding you want to remove is time-invariant within the sample window; anything that varies over time survives the transformation.",
    "There is meaningful within-unit variation in the regressors — fixed effects estimate nothing from units whose x never moves.",
    "For valid inference, errors are allowed to be serially correlated within units but standard errors are clustered by unit."
  ],
  limitations: [
    "Coefficients on time-invariant regressors (industry, founding year, gender) cannot be estimated — they are absorbed into the unit effect.",
    "Demeaning amplifies attenuation bias from measurement error, because it strips out signal while keeping noise.",
    "With a lagged dependent variable and short panels, the within estimator suffers Nickell bias of order 1/T.",
    "Fixed effects do nothing about time-varying confounders or reverse causality — they are not a general identification strategy.",
    "If within variation is small, estimates are consistent but very imprecise."
  ],
  natural: "<p>Panel data is when I observe the same units — say the same firms — over several periods, and the big prize is that I can control for things I never measured. Suppose I regress firm performance on leverage across firms: any fixed firm trait that drives both, like management quality, contaminates the estimate. With a panel I can add a fixed effect, which amounts to giving each firm its own intercept, or equivalently demeaning every variable within firm. Anything constant about the firm — measured or not — drops out, and the slope is identified purely from how each firm's outcome moves when its own leverage moves. The cost is symmetric: I discard all cross-firm variation, so if leverage barely changes within firms my estimate gets noisy, and I can no longer estimate effects of anything time-invariant. The key assumption is strict exogeneity — shocks can't be correlated with the regressor in any period — and fixed effects don't rescue me from time-varying confounders or reverse causality. In practice I'd also cluster standard errors by firm, because within-firm errors are almost never independent over time.</p>",
  followUps: [
    { q: "Fixed effects versus random effects — how do you choose?",
      a: "Random effects treat the unit effect as uncorrelated with the regressors and use both within and between variation, so they are more efficient when that assumption holds. But in most economic applications the whole reason you worry about unit heterogeneity is that it is correlated with your regressor, which is exactly what random effects rule out. A Hausman test compares the two estimators — a large difference points to fixed effects — but many practitioners default to fixed effects because the random-effects orthogonality assumption is rarely credible. A middle path is the Mundlak / correlated-random-effects approach: include the unit means of the regressors, which reproduces the within slope while letting you keep time-invariant variables in the model." },
    { q: "What goes wrong if you put a lagged dependent variable in a fixed-effects regression?",
      a: "The demeaned lag is mechanically correlated with the demeaned error, because the unit mean of y contains every period's shock. That is Nickell bias — it is of order 1/T, so it is serious in short panels (with T around 5 it can be substantial) and fades in long ones. The standard fix is to first-difference the model and instrument the lagged difference with deeper lags of the level, as in Arellano–Bond GMM, though that brings its own weak-instrument and instrument-proliferation problems." },
    { q: "Why do you cluster standard errors by unit?",
      a: "Because the errors for a given unit are almost certainly correlated over time — a firm hit by a persistent shock has correlated residuals across years — and the within transformation itself induces correlation even if the original errors were independent. Treating the observations as independent overstates the effective sample size, so conventional standard errors are too small and t-statistics too large. Clustering at the unit level allows arbitrary correlation and heteroskedasticity within each unit; it needs a reasonably large number of clusters, roughly 40 or more, to be reliable." },
    { q: "Can fixed effects estimate the effect of a variable that never changes, like a fund's strategy category?",
      a: "No — it is perfectly collinear with the unit dummies, so it is absorbed into the intercept and its coefficient is not identified from within variation. If that coefficient is what you actually need, you have to lean on between variation: random effects or correlated random effects under stronger assumptions, an interaction of the fixed trait with something that varies over time (which identifies how the trait moderates a response), or a different design altogether." }
  ],
  mistakes: [
    "Claiming fixed effects control for everything — they only remove confounders that are constant within a unit over the sample.",
    "Presenting fixed effects as an identification strategy in themselves; time-varying confounding and reverse causality are untouched.",
    "Forgetting that the coefficient is driven entirely by within-unit variation, so a significant pooled result can vanish for lack of movement, not lack of effect.",
    "Quoting unclustered standard errors, which are usually far too small with panel data.",
    "Mixing up the panel meaning of 'fixed effects' with the mixed-models meaning (fixed versus random coefficients) — say which convention you are using."
  ]
});

EFDS.interviewCards.push({
  id: "omitted-variable-bias",
  title: "Omitted-variable bias",
  subjects: ["econometrics"],
  required: [{ topic: "econometrics", level: 2 }],
  planTopic: "econometrics",
  tenSecond: "If you leave out a variable that both affects the outcome and is correlated with your regressor, its influence gets loaded onto your coefficient — the bias is the omitted variable's effect times its regression relationship with the included one.",
  plain: "<p>Suppose you regress wages on education and leave out ability. Ability raises wages directly, and people with more ability tend to get more education. The regression cannot tell the two apart, so the education coefficient absorbs part of ability's effect and comes out too large.</p><p>The logic is completely general: omitting a variable biases your coefficient only when two things hold at once — the omitted variable genuinely affects the outcome, <em>and</em> it is correlated with the regressor you kept. If either link is absent, dropping it is harmless for that coefficient.</p><p>What makes this the workhorse interview topic is that the bias has a formula with a predictable sign, so you can reason about the direction of the error even when the variable is unobservable.</p>",
  technical: "<p>Let the long model be \\( y = \\beta_0 + \\beta_1 x + \\beta_2 z + u \\), and suppose you estimate the short regression of y on x alone. Let \\(\\hat{\\delta}_1\\) be the slope from the auxiliary regression \\( z = \\delta_0 + \\delta_1 x + v \\). Then the OLS algebra gives the exact in-sample identity $$ \\hat{\\beta}_1^{\\text{short}} = \\hat{\\beta}_1^{\\text{long}} + \\hat{\\beta}_2^{\\text{long}}\\,\\hat{\\delta}_1 . $$ In the population the same relationship holds in the limit: \\( \\operatorname{plim}\\hat{\\beta}_1^{\\text{short}} = \\beta_1 + \\beta_2 \\delta_1 \\), so the asymptotic bias is \\( \\beta_2 \\delta_1 \\).</p><p>Two consequences. First, the <strong>sign</strong> of the bias is the sign of the product \\(\\beta_2 \\times \\delta_1\\): both links positive or both negative means upward bias; opposite signs mean downward bias. Second, the bias does not shrink as \\(n\\) grows — the estimator is inconsistent, not merely noisy — so a huge sample with a tiny standard error can be confidently wrong.</p>",
  example: "<p>Four observations, built from the exact model \\( y = 2 + 1.5x + 3z \\) with no noise:</p><p>\\( x = (1,2,3,4) \\), \\( z = (1,1,2,2) \\), giving \\( y = (6.5,\\; 8,\\; 12.5,\\; 14) \\).</p><p>The long regression of y on x and z recovers \\(\\hat{\\beta}_1 = 1.5\\) and \\(\\hat{\\beta}_2 = 3\\) exactly. Now the auxiliary regression of z on x: with \\(\\bar{x} = 2.5\\), \\(\\bar{z} = 1.5\\), the cross-product sum is \\(2.0\\) and \\(\\sum (x-\\bar{x})^2 = 5\\), so \\( \\hat{\\delta}_1 = 2/5 = 0.4 \\).</p><p>The formula predicts a short-regression slope of \\( 1.5 + 3 \\times 0.4 = 2.7 \\). Direct computation confirms it: \\(\\bar{y} = 10.25\\), \\(\\sum(x-\\bar{x})(y-\\bar{y}) = 13.5\\), and \\( 13.5 / 5 = 2.7 \\). Dropping z inflates the estimated effect of x by 80% — from 1.5 to 2.7 — because z pushes y up (\\(\\beta_2 = 3 > 0\\)) and z rises with x (\\(\\hat{\\delta}_1 = 0.4 > 0\\)).</p>",
  assumptions: [
    "The long model is the correctly specified linear relationship; the bias formula is stated relative to it.",
    "The in-sample identity is pure OLS algebra and always holds; the population version needs the usual OLS assumptions for the long model.",
    "The textbook one-omitted-variable formula assumes a single included and a single omitted regressor — with more regressors the algebra involves partialled-out relationships."
  ],
  limitations: [
    "With several omitted variables the individual biases can offset or compound, so signing the net bias becomes speculative.",
    "Signing the bias in a multiple regression requires the partial correlation of the omitted variable with x after the other controls, which intuition often gets wrong.",
    "The formula describes bias, not variance — adding an irrelevant but correlated control can inflate standard errors.",
    "Adding controls is not monotonically good: conditioning on a collider or a mediator introduces new bias rather than removing it."
  ],
  natural: "<p>Omitted-variable bias is what happens when I leave out a variable that belongs in the model and is correlated with a regressor I kept — the coefficient I estimate picks up the missing variable's work. The classic case is regressing wages on education without ability: ability raises wages and is positively related to schooling, so the education coefficient absorbs some of the ability effect and overstates the return. What I like about this topic is that the bias is exactly characterised: the short-regression slope equals the true coefficient plus the omitted variable's effect on y times the slope from regressing the omitted variable on the included one. That product also gives me the direction — both links positive means I am biased upwards. Two things I always flag: the two conditions are both necessary, so an omitted variable that is uncorrelated with my regressor does no damage to that coefficient; and this is inconsistency, not noise — more data shrinks my standard error around the wrong number. That is why identification strategies exist: fixed effects if the omitted thing is time-invariant, instruments or experiments otherwise.</p>",
  followUps: [
    { q: "How do you work out the direction of the bias?",
      a: "Take the product of the two links: the omitted variable's effect on the outcome, and its regression slope on the included variable. Same signs give upward bias, opposite signs downward. In the wage–education example both are positive, so OLS overstates the return to schooling. A less obvious case: regressing firm returns on leverage while omitting distress risk — distress lowers returns and rises with leverage, a negative times a positive, so the leverage coefficient is biased downwards. The discipline is to state both links explicitly rather than gesture at 'confounding'." },
    { q: "Does adding more control variables always reduce the bias?",
      a: "No, and this is where people trip. Controlling for a collider — a variable caused by both the regressor and the outcome — creates a spurious association that was not there before. Controlling for a mediator blocks part of the causal effect you were trying to measure, so you estimate a different quantity, the direct effect. And controls measured with error remove only part of the confounding while sometimes making the remainder harder to sign. The right question is never 'have I controlled for enough?' but 'does my design close the specific back-door paths I can name?'" },
    { q: "The variable you are worried about is unobservable. What do you actually do?",
      a: "Pick the tool that matches the structure of the problem. If the confounder is fixed over time and I have panel data, fixed effects remove it. If I can find an instrument — something that shifts the regressor but affects the outcome only through it — instrumental variables work, with the usual worries about relevance and the exclusion restriction. A proxy variable soaks up part of the bias if it is a good stand-in. Failing all that, I would do sensitivity analysis: report how strong the omitted confounding would have to be, relative to the observed controls, to overturn the result, and let the reader judge." },
    { q: "If the R-squared is high, can there still be serious omitted-variable bias?",
      a: "Absolutely — the two are almost unrelated. R-squared measures how much variance the included regressors soak up, not whether the coefficients mean what you claim. A regression of ice-cream sales on drowning deaths has decent fit and a badly biased 'effect'. Conversely a well-identified experiment can have a tiny R-squared and an unbiased estimate, because most outcome variance is idiosyncratic. Bias lives in the correlation between regressors and the error term, which no fit statistic can see." }
  ],
  mistakes: [
    "Stating only one of the two conditions — the omitted variable must both affect the outcome and be correlated with the included regressor.",
    "Implying the bias fades with sample size; omitted-variable bias is inconsistency, and more data makes you precisely wrong.",
    "Casually signing the bias in a multiple regression, where the relevant relationship is a partial correlation, not a raw one.",
    "Suggesting that piling on controls is the cure, without mentioning colliders and mediators.",
    "Using R-squared as evidence that little has been omitted."
  ]
});

EFDS.interviewCards.push({
  id: "gini-coefficient",
  title: "The Gini coefficient",
  subjects: ["economics"],
  required: [{ topic: "definite-integration", level: 3 }],
  planTopic: "definite-integration",
  tenSecond: "The Gini coefficient measures inequality as twice the area between the Lorenz curve and the equality line — zero is perfect equality, one is one person holding everything.",
  plain: "<p>Line a population up from poorest to richest and plot, for each fraction p of the population, the share of total income the bottom p hold. That plot is the Lorenz curve. With perfect equality the bottom 40% hold 40% of income, so the curve is the 45° line; real economies sag below it, and the deeper the sag, the more unequal the distribution.</p><p>The Gini coefficient compresses that sag into one number: it is the area trapped between the equality line and the Lorenz curve, divided by the whole area under the equality line. It runs from 0 (everyone identical) to 1 (one person has it all), and computing it is a direct application of definite integration.</p><p>Its appeal is comparability — one number per country per year — and that is also its weakness, because very different distributions can share a Gini.</p>",
  technical: "<p>Let \\(L(p)\\) be the Lorenz curve: the share of total income held by the poorest fraction \\(p\\), with \\(L(0)=0\\), \\(L(1)=1\\), \\(L\\) increasing and convex, and \\(L(p) \\le p\\). The area between the equality line and the curve is \\( A = \\int_0^1 \\big(p - L(p)\\big)\\,dp \\), and the total area under the equality line is \\( \\tfrac{1}{2} \\), so $$ G = \\frac{A}{1/2} = 2\\int_0^1 \\big(p - L(p)\\big)\\,dp = 1 - 2\\int_0^1 L(p)\\,dp . $$</p><p>For discrete data with incomes \\(x_1,\\dots,x_n\\) and mean \\(\\mu\\), an equivalent form is the normalised mean absolute difference: $$ G = \\frac{\\sum_{i=1}^{n}\\sum_{j=1}^{n} |x_i - x_j|}{2n^2\\mu}, $$ half the expected absolute gap between two randomly drawn incomes, expressed relative to the mean. In practice statistical agencies compute a trapezoid approximation of the integral from grouped data.</p>",
  example: "<p>Take the Lorenz curve \\( L(p) = p^2 \\) — convex, with \\(L(0)=0\\) and \\(L(1)=1\\), so it is admissible. Then $$ \\int_0^1 p^2\\,dp = \\left[\\tfrac{p^3}{3}\\right]_0^1 = \\tfrac{1}{3}, \\qquad G = 1 - 2\\times\\tfrac{1}{3} = \\tfrac{1}{3} \\approx 0.333. $$ Cross-check via the area between the curves: \\( \\int_0^1 (p - p^2)\\,dp = \\tfrac{1}{2} - \\tfrac{1}{3} = \\tfrac{1}{6} \\), and \\( \\tfrac{1/6}{1/2} = \\tfrac{1}{3} \\). Under this curve the bottom half of the population holds \\( L(0.5) = 0.25 \\) — a quarter — of total income.</p><p>A steeper curve \\( L(p) = p^3 \\) gives \\( G = 1 - 2\\times\\tfrac{1}{4} = \\tfrac{1}{2} \\): more sag, more inequality. For scale, disposable-income Ginis in developed economies mostly sit between roughly 0.25 and 0.40, so \\(G = 1/3\\) is a realistic magnitude.</p>",
  assumptions: [
    "The Lorenz curve is well defined: incomes are non-negative, so L is increasing and convex from (0,0) to (1,1); negative incomes (business losses, debt) can push the curve below zero and break the 0–1 interpretation.",
    "The underlying income data are measured comparably across the units being compared — same income concept (market versus disposable), same unit (household versus individual), same equivalence scale.",
    "For the continuous formula, L is integrable on [0,1]; for grouped data, the trapezoid approximation understates G slightly because it chords a convex curve."
  ],
  limitations: [
    "It is one number: Lorenz curves that cross can produce the same Gini from very different distributions, so it cannot say where in the distribution inequality lives.",
    "It is most sensitive to transfers near the middle of the distribution and comparatively insensitive to changes at the extreme tails.",
    "Survey-based Ginis understate top incomes because the very rich are under-sampled and under-report; tax-data adjustments can move the figure materially.",
    "It measures relative dispersion only — a country where everyone's income doubles keeps the same Gini, and a poor equal country can out-score a rich unequal one on 'equality' while being worse for everyone.",
    "Income, consumption and wealth Ginis are different objects; wealth Ginis are typically far higher, and quoting them interchangeably is a category error."
  ],
  natural: "<p>The Gini coefficient is the standard one-number summary of inequality, and I find it easiest to explain through the Lorenz curve. Rank everyone from poorest to richest and plot the share of total income held by the bottom p of the population against p. Perfect equality is the 45° line; any real distribution sags below it. The Gini is the area between the line and the curve, scaled by the maximum possible area, which works out as one minus twice the integral of the Lorenz curve — so it runs from zero, everyone identical, to one, a single person holding everything. A concrete case: if the Lorenz curve were p squared, the integral is a third and the Gini is one third, which is in the range you actually see for disposable income in developed economies. What I would caution is that the compression loses information: two countries can share a Gini with inequality concentrated in different parts of the distribution, it is fairly blind to the extreme tails, and income and wealth Ginis are very different numbers — wealth is far more concentrated. So it is a useful headline, but I would always want the Lorenz curves or percentile shares behind it.</p>",
  followUps: [
    { q: "Can two countries have the same Gini but genuinely different inequality?",
      a: "Yes — whenever their Lorenz curves cross. One country might have a compressed bottom half but an extreme top tail, another a wide middle but a modest top; the areas can match exactly while the distributions differ in ways that matter for policy. The Gini imposes a complete ranking on something that is only partially ordered: Lorenz dominance — one curve lying entirely above another — is the unambiguous comparison, and when curves cross, any single index is making a value judgement about which part of the distribution counts more. That is why serious work reports percentile ratios and top shares alongside it." },
    { q: "How do you compute a Gini from raw data rather than a formula for L?",
      a: "Use the mean-absolute-difference form: sum the absolute gaps between every ordered pair of incomes and divide by two n squared times the mean. Small worked case: incomes 1, 2, 3, 6 have mean 3; the pairwise absolute gaps summed over ordered pairs come to 32, and 32 divided by (2 × 16 × 3) = 96 gives exactly one third. Equivalently you build the empirical Lorenz curve from cumulative income shares and apply the trapezoid rule — with the caveat that chording a convex curve biases the estimate down slightly, which matters for grouped published data." },
    { q: "Why is the wealth Gini so much higher than the income Gini?",
      a: "Wealth is a stock that compounds, so it accumulates inequality over time in a way a flow cannot: returns on capital scale with the amount held, inheritances transmit concentration across generations, and a large share of households hold roughly zero net wealth — some negative once debts are netted — which pins the bottom of the Lorenz curve to the floor. Negative net positions can technically push the raw coefficient above the usual bounds, which is one reason wealth Ginis need careful handling. Broadly, wealth Ginis in developed economies sit far above their income counterparts — often in the 0.6–0.9 region versus 0.25–0.40 for disposable income." },
    { q: "Is a rising Gini evidence that a country's poor are getting poorer?",
      a: "No — the Gini is purely relative. It rises whenever the distribution spreads out proportionally, which can happen while every single income grows: rapid-growth episodes often lift top incomes fastest, raising the Gini while absolute poverty falls sharply. Conversely a recession that destroys top incomes can lower the Gini while making most people worse off. To speak about the poor you need absolute measures — poverty headcounts, real income growth by percentile — alongside the relative one. Conflating the two is the most common misuse of the statistic."
    }
  ],
  mistakes: [
    "Forgetting the normalisation — the Gini is the area between the curves divided by one half, so it is twice the area, not the area itself.",
    "Drawing the Lorenz curve above the 45° line or with the axes swapped; it lies below the line by construction for non-negative incomes.",
    "Treating a higher Gini as meaning a poorer or worse-off population — it is a relative measure and says nothing about levels.",
    "Quoting income and wealth Ginis as if they were comparable magnitudes.",
    "Claiming the Gini uniquely characterises the distribution, when crossing Lorenz curves can share a value."
  ]
});

EFDS.interviewCards.push({
  id: "false-positives",
  title: "False positives (Type I errors)",
  subjects: ["statistics"],
  required: [{ topic: "statistics", level: 2 }, { topic: "probability", level: 3 }],
  planTopic: "statistics",
  tenSecond: "A false positive is rejecting a true null hypothesis — seeing an effect that is not there — and its rate is the significance level you chose, but it compounds rapidly once you test many things.",
  plain: "<p>A false positive, or Type I error, is a false alarm: the null hypothesis is true — the drug does nothing, the trading strategy has no edge — but your test rejects it anyway. Because test statistics are random, some fraction of true nulls will always land in the rejection region, and that fraction is exactly the significance level α you picked. Test at 5% and, in a world where nothing works, you will still 'discover' something about one time in twenty.</p><p>The danger is rarely a single test. It is that people run many tests — many strategies, many specifications, many subgroups — and report the winners. Each test keeps its 5% rate, but the chance that <em>at least one</em> comes up falsely positive grows fast with the number of attempts, and the reported result is then selected precisely for being extreme.</p><p>In quantitative finance this has a name and a price: backtest overfitting. A strategy that exists because it survived a search across thousands of variants is, more often than not, a false positive you are about to fund.</p>",
  technical: "<p>Formally, \\( \\alpha = P(\\text{reject } H_0 \\mid H_0 \\text{ true}) \\), fixed in advance by the choice of rejection region. The p-value is the probability, computed under \\(H_0\\), of a test statistic at least as extreme as the one observed; the test rejects when \\(p \\le \\alpha\\), and under a true null the p-value is uniformly distributed on \\([0,1]\\).</p><p>With \\(m\\) independent tests of true nulls, the family-wise error rate is $$ P(\\text{at least one rejection}) = 1 - (1-\\alpha)^m , $$ which rises quickly in m. Controls include Bonferroni (test each at \\(\\alpha/m\\), valid under any dependence, conservative), Holm's step-down refinement, and — when some discoveries are expected to be real — controlling the false discovery rate with Benjamini–Hochberg, which bounds the expected fraction of rejections that are false rather than the chance of any false rejection.</p><p>Crucially, \\(\\alpha\\) is <em>not</em> the probability that a given rejection is wrong. That quantity, \\( P(H_0 \\mid \\text{reject}) \\), depends on the base rate of true effects and on power, via Bayes' rule.</p>",
  example: "<p>A desk tests 20 candidate strategies, all of which are in truth pure noise, each with an independent test at \\(\\alpha = 5\\%\\).</p><p>Probability that a given strategy falsely shows an edge: 0.05. Probability that <em>none</em> of the 20 does: \\( 0.95^{20} \\approx 0.3585 \\). So $$ P(\\text{at least one false discovery}) = 1 - 0.95^{20} \\approx 0.642 . $$ A 64.2% chance the desk ends the week convinced it has found something, in a world where nothing works. Scale up to 100 null strategies and the <em>expected number</em> of false positives is \\( 100 \\times 0.05 = 5 \\): the search process manufactures 'edges' at a predictable rate.</p><p>A Bonferroni correction would test each strategy at \\( 0.05/20 = 0.25\\% \\), holding the family-wise rate at about 5% — at the cost of making genuine edges harder to detect.</p>",
  assumptions: [
    "α is chosen before seeing the data; picking the threshold after peeking at results invalidates the guarantee.",
    "The null distribution of the test statistic is correct — independence, distributional shape and variance assumptions all feed into it, and violations (autocorrelated returns, fat tails) distort the true Type I rate.",
    "The 1 − (1−α)^m formula assumes the m tests are independent; under positive dependence the family-wise rate is lower, under complex dependence it needs resampling methods.",
    "The hypotheses tested were fixed in advance — the arithmetic does not cover hypotheses invented after seeing patterns in the data."
  ],
  limitations: [
    "α says nothing about the probability that a particular rejection is wrong; that requires the base rate of true effects and the test's power.",
    "Family-wise control (Bonferroni) becomes brutally conservative for large m, destroying power; FDR control trades a weaker guarantee for much better power.",
    "The nominal α is a fiction once there is selective reporting, optional stopping, or specification search — the effective false-positive rate can be many times larger.",
    "A statistically significant result can be economically meaningless: with enough data, tiny and untradeable effects reject the null."
  ],
  natural: "<p>A false positive is rejecting a null that is actually true — flagging an edge that does not exist — and by construction its rate is the significance level: test at 5% and one pure-noise strategy in twenty will look real. On its own that is a controlled, priced risk. What makes it dangerous in practice is multiplicity. If I test twenty independent junk strategies at 5%, the chance at least one shows up significant is one minus 0.95 to the twentieth, which is about 64% — so a strategy search over noise will usually 'succeed'. And the one that survives was selected for being extreme, which is the mechanism behind backtest overfitting. The other point I would stress is that alpha is not the probability my discovery is false. That posterior depends on base rates and power: if only one candidate in twenty is genuinely good and my test has 50% power, then among significant results the genuine ones occur at rate 0.05 × 0.5 against false ones at 0.95 × 0.05 — roughly a third of my 'discoveries' are real. So in a research setting I would pre-register the hypothesis, correct for the number of trials or control the false discovery rate, and insist on genuine out-of-sample validation before any capital moves.</p>",
  followUps: [
    { q: "Your backtest is significant at 5%. What is the probability the strategy is actually good?",
      a: "Not 95% — that inverts the conditional. It depends on the prior fraction of genuinely good candidates and on power. Say 5% of the ideas we test are real and the test detects a real edge with 50% power. Then significant results arrive at rate 0.05 × 0.5 = 0.025 from real edges and 0.95 × 0.05 = 0.0475 from noise, so the probability a given significant strategy is real is 0.025 / 0.0725 ≈ 34%. Two thirds of our 'discoveries' would be false. The p-value conditions on the null; the question you actually care about conditions on the data, and connecting them requires Bayes and a base rate people rarely want to state out loud." },
    { q: "How do you keep false positives under control when testing hundreds of strategies?",
      a: "First decide which guarantee you need. If a single false discovery is intolerable, control the family-wise error rate — Bonferroni or Holm — but at hundreds of tests that crushes power. In research settings the false discovery rate is usually the right target: Benjamini–Hochberg bounds the expected fraction of your discoveries that are false, which is what a portfolio of research bets actually cares about. Beyond formal corrections: log every trial so the denominator is honest, penalise the reported Sharpe for the breadth of the search, and hold out data that the search never touched — an out-of-sample period only works if it was used exactly once." },
    { q: "What is the difference between the significance level and the p-value?",
      a: "The significance level is a property of the procedure, chosen before the data: the long-run false-alarm rate you are willing to tolerate. The p-value is a property of the realised sample: the probability, computed under the null, of data at least as extreme as what you saw. The decision rule connects them — reject when p ≤ α. What the p-value is not: the probability the null is true, the probability the result is a fluke, or the probability of replication. Under a true null the p-value is uniform on [0,1], which is exactly why thresholding it at α delivers a Type I rate of α." },
    { q: "Which is worse, a false positive or a false negative?",
      a: "There is no universal answer — it is a loss-function question. Deploying a false-positive strategy burns capital, incurs transaction costs and damages credibility, and the loss compounds while you hold the position; missing a real edge is a foregone profit, which for a firm with a rich pipeline of candidate ideas may be the cheaper mistake — another idea will come along. In medical screening the asymmetry usually runs the other way. The honest interview answer is to name the two costs explicitly, note that α and β trade off against each other at fixed sample size, and say you would set the operating point by expected loss rather than convention." }
  ],
  mistakes: [
    "Saying the p-value is the probability the null hypothesis is true — it is computed assuming the null.",
    "Claiming that at α = 5% roughly 5% of your discoveries are false; that confuses the Type I rate with the false discovery rate, which depends on base rates and power.",
    "Ignoring multiplicity — quoting a nominal 5% while dozens of variants were tried.",
    "Treating statistical significance as economic significance; with large n, negligible effects reject the null.",
    "Forgetting that the guarantee assumes the hypothesis and threshold were fixed before the data were examined."
  ]
});

EFDS.interviewCards.push({
  id: "false-negatives",
  title: "False negatives (Type II errors) and power",
  subjects: ["statistics"],
  required: [{ topic: "statistics", level: 2 }, { topic: "probability", level: 3 }],
  planTopic: "statistics",
  tenSecond: "A false negative is failing to detect an effect that is real; its probability is beta, power is one minus beta, and with noisy financial data power is usually far lower than intuition suggests.",
  plain: "<p>A false negative, or Type II error, is the miss: the effect is real — the strategy genuinely earns money, the treatment genuinely works — but the test fails to reject the null. Its probability is written β, and the complement, 1 − β, is the test's <em>power</em>: the chance of detecting the effect given that it exists.</p><p>Power is not something you read off the data; it is a property of the design, and it depends on four levers — the true effect size, the noise level, the sample size, and the significance threshold. Small effects buried in high noise with modest samples produce feeble power, and financial returns are close to the worst case: tiny daily means swamped by volatility.</p><p>The practical consequence cuts both ways. Low power means real edges routinely fail significance tests. Worse, when a low-powered test <em>does</em> reject, the estimated effect is selected for being large, so it systematically overstates the truth — the winner's curse.</p>",
  technical: "<p>For \\( H_0: \\mu = 0 \\) against \\( H_1: \\mu > 0 \\) with known σ and sample mean \\(\\bar{x}\\) of n observations, the one-sided level-α test rejects when \\( \\bar{x} > z_{1-\\alpha}\\,\\sigma/\\sqrt{n} \\). Under a true mean μ, $$ \\text{power} = P\\!\\left(\\bar{x} > z_{1-\\alpha}\\tfrac{\\sigma}{\\sqrt{n}} \\,\\middle|\\, \\mu\\right) = \\Phi\\!\\left(\\frac{\\mu\\sqrt{n}}{\\sigma} - z_{1-\\alpha}\\right), $$ and \\( \\beta = 1 - \\text{power} \\). The driver is the standardised quantity \\( \\mu\\sqrt{n}/\\sigma \\): power rises with effect size and sample size, falls with noise, and tightening α (raising \\(z_{1-\\alpha}\\)) lowers it — the Type I/Type II trade-off at fixed n.</p><p>Solving for the sample size that achieves power \\(1-\\beta\\): $$ n = \\left(\\frac{(z_{1-\\alpha} + z_{1-\\beta})\\,\\sigma}{\\mu}\\right)^{2}, $$ which scales with the <em>square</em> of the noise-to-signal ratio — halving the effect size quadruples the data requirement.</p>",
  example: "<p>A strategy has true daily mean return 0.1% with daily volatility 1% — an annualised Sharpe of \\( 0.1 \\times \\sqrt{252} \\approx 1.59 \\), a genuinely strong strategy. You test \\(H_0: \\mu = 0\\) one-sided at 5% on one year of daily data (n = 252).</p><p>Standard error: \\( 1\\%/\\sqrt{252} \\approx 0.0630\\% \\). Rejection threshold: \\( 1.645 \\times 0.0630\\% \\approx 0.1036\\% \\) — <em>above</em> the true mean. Power: $$ P(\\bar{x} > 0.1036\\% \\mid \\mu = 0.1\\%) = \\Phi\\!\\left(\\tfrac{0.1 - 0.1036}{0.0630}\\right) = \\Phi(-0.057) \\approx 0.477 . $$ So β ≈ 0.523: a Sharpe-1.59 strategy fails the significance test <strong>more often than not</strong> on a year of data. For 80% power you would need \\( n = \\big((1.645 + 0.842) \\times 1 / 0.1\\big)^2 \\approx 619 \\) trading days — about two and a half years.</p>",
  assumptions: [
    "The sampling distribution of the mean is approximately normal (CLT) and σ is known or well estimated; with estimated σ the t-distribution version applies.",
    "Returns are treated as independent and identically distributed; autocorrelation shrinks the effective sample size and overstates computed power.",
    "The power calculation is performed at a hypothesised true effect size — power is a function, not a single number, and the chosen μ must be defended.",
    "The test is one-sided at level α with the direction fixed in advance."
  ],
  limitations: [
    "Fat tails and volatility clustering in real returns make the nominal normal-theory power optimistic.",
    "The true effect size is precisely what you do not know; power analysis is only as honest as that input.",
    "Post-hoc power computed from the observed estimate is a monotone transformation of the p-value and adds no information.",
    "Conditional on rejecting, a low-powered test exaggerates the effect (Type M error), so the surviving estimates are biased upward even though the estimator is unbiased unconditionally.",
    "Failing to reject is not evidence the effect is zero — absence of evidence versus evidence of absence; equivalence testing is the tool for demonstrating near-zero effects."
  ],
  natural: "<p>A false negative is the miss — the effect is real but the test does not reject — and its probability is beta, with power defined as one minus beta. What I emphasise is how brutally low power is in finance, because signal-to-noise in returns is tiny. My favourite illustration: a strategy with a true daily mean of ten basis points against 1% daily vol — that is an annualised Sharpe of about 1.6, a strategy any desk would want. Test it against zero at 5% one-sided on a year of daily data and the rejection threshold sits at about 10.4 basis points, slightly above the true mean, so power is roughly 48%. A genuinely excellent strategy fails the test more than half the time. To reach 80% power you need about two and a half years of data. Two corollaries matter. First, a non-significant backtest is weak evidence of no edge — the test could barely detect a real one. Second, among low-powered tests that do reject, the estimates are selected for being large — the winner's curse — so significant backtests systematically overstate Sharpe. That is why I care about power before looking at results, and why I distrust effect sizes that only cleared the bar in short samples.</p>",
  followUps: [
    { q: "What are the levers that determine power?",
      a: "Four, all visible in the formula: the true effect size, the noise level, the sample size, and the significance threshold. Power is driven by mu root-n over sigma compared against the critical z, so it improves with bigger effects, more data and lower noise, and worsens as you tighten alpha — that is the direct trade-off between Type I and Type II error at a fixed design. There is a fifth, subtler lever: the efficiency of the test itself — a one-sided test in the right direction, better estimators, paired designs or variance-reduction techniques all buy power without new data. The costly lesson is the square law: sample size requirements scale with the square of noise-to-signal, so halving the effect you want to detect quadruples the data you need." },
    { q: "Why do underpowered tests exaggerate the effects they detect?",
      a: "Because rejection truncates the sampling distribution. In my Sharpe example the true mean is 0.1% but only sample means above the 0.1036% threshold reject; the expected value of the estimate conditional on rejecting is the mean of that truncated distribution, which works out at about 0.153% — an overstatement of more than 50%, making a true Sharpe of 1.59 look like roughly 2.4. The estimator is unbiased unconditionally, but publication and deployment condition on significance, so the estimates that reach the investment committee are the lucky draws. This is Gelman's Type M error, and it is a large part of why live performance so often disappoints relative to the backtest — expect shrinkage." },
    { q: "Your backtest fails the significance test. Do you conclude the strategy has no edge?",
      a: "No — failing to reject is not accepting the null, and with power around 50% the test misses real edges half the time, so the non-result carries little information. What I would actually do: look at the confidence interval rather than the binary verdict — if it spans zero but also spans economically large Sharpes, the data are consistent with both stories and the honest conclusion is 'insufficient evidence', not 'no edge'. If I genuinely need to demonstrate the effect is negligible, that calls for an equivalence test — showing the interval sits inside a band of economic irrelevance — which is a different procedure with the burden of proof reversed. And practically, I would ask whether more or cleaner data, or a lower-frequency test of the same idea, could raise power before the idea is binned." },
    { q: "Is post-hoc power analysis useful once you have the result?",
      a: "Computing 'observed power' by plugging the estimated effect back into the power formula is circular — it is a deterministic function of the p-value, so it restates the result while appearing to add rigour; a non-significant result always yields low observed power by construction. What is legitimate after the fact: power computed at effect sizes chosen on external grounds — the minimum economically viable Sharpe, an effect established in prior literature — which answers 'could this design have detected an effect I would care about?'. That is a design audit, not inference. Best practice remains fixing the power analysis before running the test, because that is when it can still change the design." }
  ],
  mistakes: [
    "Confusing β with α, or defining power as the probability the alternative is true — it is the probability of rejecting given the effect is real.",
    "Treating a non-significant result as evidence of no effect without asking what the test could have detected.",
    "Quoting post-hoc power computed from the observed estimate as if it validated the study.",
    "Ignoring that significant results from low-powered tests systematically overstate effect sizes.",
    "Presenting power as a single number rather than a curve that depends on the assumed effect size."
  ]
});

EFDS.interviewCards.push({
  id: "calibration",
  title: "Model calibration",
  subjects: ["machine-learning"],
  required: [{ topic: "probability", level: 3 }, { topic: "statistics", level: 3 }],
  planTopic: "probability",
  tenSecond: "A model is calibrated if events it predicts with probability p actually happen about p of the time — which is a separate property from how well it ranks cases.",
  plain: "<p>When a model says '80% probability of default', calibration asks a blunt question: among all the loans it scored at 80%, did about 80% actually default? If yes across the whole range of predicted probabilities, the model is calibrated — its probabilities mean what they say.</p><p>This is a different property from discrimination, which is about ranking: putting the defaulters above the non-defaulters. A model can rank flawlessly while its probabilities are systematically too extreme or too timid, and many strong classifiers — boosted trees, modern neural networks — ship exactly that way out of the box.</p><p>Whenever the probability itself feeds a decision — pricing a loan against expected loss, sizing a position, setting a risk limit — calibration is the property that carries the money. A well-ranked but overconfident model prices risk wrongly on every trade.</p>",
  technical: "<p>Perfect calibration means \\( P(Y = 1 \\mid \\hat{p} = p) = p \\) for all p in the model's output range. It is assessed with a reliability diagram — bin predictions, plot observed frequency against mean predicted probability per bin — and summarised by the expected calibration error, $$ \\mathrm{ECE} = \\sum_{b=1}^{B} \\frac{n_b}{N}\\,\\bigl|\\,\\mathrm{obs}_b - \\mathrm{pred}_b\\,\\bigr| , $$ the bin-weighted average gap between observed and predicted rates.</p><p>Proper scoring rules connect the two properties: the Brier score \\( \\frac{1}{N}\\sum (\\hat{p}_i - y_i)^2 \\) decomposes into reliability (calibration error) minus resolution (how much predictions vary with the outcome) plus irreducible uncertainty, so a model can trade one term against the other. Recalibration learns a monotone map from scores to probabilities on held-out data: <strong>Platt scaling</strong> fits a logistic function (low variance, assumes a sigmoid shape; for neural networks the one-parameter variant is temperature scaling), while <strong>isotonic regression</strong> fits a free-form monotone step function (more flexible, needs more data). Both preserve the ranking, so AUC is unchanged while probabilities improve.</p>",
  example: "<p>A default-probability model is validated on 200 loans, grouped into two bins.</p><p>Bin A: 50 loans with mean predicted PD 0.80; observed defaults 30, so the observed rate is \\( 30/50 = 0.60 \\). Gap: \\( |0.80 - 0.60| = 0.20 \\).</p><p>Bin B: 150 loans with mean predicted PD 0.20; observed defaults 36, so the observed rate is \\( 36/150 = 0.24 \\). Gap: \\( |0.20 - 0.24| = 0.04 \\).</p><p>$$ \\mathrm{ECE} = \\frac{50 \\times 0.20 + 150 \\times 0.04}{200} = \\frac{10 + 6}{200} = 0.08 . $$</p><p>The model is overconfident where it matters most: in the high-risk bin it predicted 80% but delivered 60%, while in the low-risk bin it slightly <em>under</em>-predicted (20% versus 24%). If loans were priced off these PDs, the high-risk book would be overpriced and the low-risk book underpriced — a miscalibration pattern a competitor with honest probabilities would select against.</p>",
  assumptions: [
    "Each bin contains enough observations for the observed frequency to estimate the true conditional rate; sparse bins make reliability diagrams noisy.",
    "The validation data are exchangeable with the deployment population — calibration measured on history transfers to the future only under stability.",
    "Recalibration is fitted on data disjoint from training; reusing training data produces optimistic calibration.",
    "Binned metrics assume the binning is fine enough to expose curvature in the miscalibration but coarse enough to estimate each bin."
  ],
  limitations: [
    "ECE depends on the binning scheme — number and placement of bins change the number, so it is not a binning-free quantity.",
    "Calibration alone is cheap: a model that always predicts the base rate is perfectly calibrated and completely uninformative — zero resolution — so calibration must be assessed together with discrimination.",
    "Calibration decays under distribution shift; a model calibrated pre-crisis can be badly overconfident in a stressed regime, exactly when the probabilities matter most.",
    "With rare events (low default rates), even large samples leave high-probability bins nearly empty, making tail calibration hard to verify.",
    "Group-level calibration does not imply calibration within subpopulations, which is a fairness as well as a pricing concern."
  ],
  natural: "<p>Calibration is the property that a model's probabilities mean what they say: among cases where it predicts 80%, the event happens about 80% of the time. I always contrast it with discrimination, which is ranking — AUC-type quality. They are genuinely separate: a boosted-trees default model can rank borrowers superbly while its probabilities are too extreme, because AUC is invariant to any monotone squashing of the scores. In finance the distinction is not academic — whenever the probability itself enters the decision, pricing against expected loss, sizing a position, setting a limit, a miscalibrated model loses money even if its ranking is perfect. I would check it with a reliability diagram: bin the predictions, compare observed frequency with mean predicted probability per bin, and summarise with expected calibration error. Concretely, if the 0.8 bin defaults at 0.6, that overconfidence flows straight into mispriced risk. To fix it, I would fit a monotone recalibration map on held-out data — Platt or temperature scaling if I want something rigid and low-variance, isotonic regression with more data — which repairs the probabilities without touching the ranking. And I would keep monitoring it live, because calibration is the first casualty of regime change.</p>",
  followUps: [
    { q: "Can a model have excellent AUC and terrible calibration?",
      a: "Yes, and it is the norm rather than the exception. AUC measures ranking and is invariant to any strictly monotone transformation of the scores, so you can push every probability towards 0 or 1 — grossly overconfident — without changing AUC at all. Boosted trees and modern deep networks typically ship overconfident; heavily regularised logistic models often come out under-confident, pulled towards the base rate. The reverse also holds: predicting the base rate for everyone is perfectly calibrated with an AUC of 0.5. That is precisely why the two properties are reported separately, and why proper scoring rules like the Brier score or log loss are attractive — they penalise failures of both in one number." },
    { q: "How would you fix a miscalibrated model, and how do you choose between Platt scaling and isotonic regression?",
      a: "Fit a monotone map from raw score to probability on a calibration set that the model never trained on. Platt scaling fits a two-parameter logistic curve: low variance, works with small calibration sets, but it imposes a sigmoid shape, so it fails when the miscalibration is not sigmoid-shaped; temperature scaling is its one-parameter cousin for neural networks. Isotonic regression fits an arbitrary monotone step function: it can correct any monotone distortion but will overfit small samples — the usual guidance is to prefer it only with a reasonably large calibration set, on the order of thousands. Both preserve ranking, so AUC is untouched. Two disciplines: never recalibrate on training data, and re-check calibration on a schedule in production, because it drifts." },
    { q: "Why do quants care about calibration specifically, beyond generic model quality?",
      a: "Because in most financial applications the probability is the input to an economic calculation, not a means of sorting. Expected-loss pricing multiplies PD by exposure and loss-given-default — a PD off by a third misprices every loan even if the ranking of borrowers is perfect. Position sizing of the Kelly type consumes the probability directly, and overconfident probabilities produce systematic over-betting, which is ruinous rather than merely suboptimal. And risk models are calibration statements by construction: a 99% VaR is the claim that exceptions arrive 1% of the time, and regulatory backtesting — counting exceptions against that frequency — is literally a calibration test. In all three cases miscalibration converts to money at a predictable rate." },
    { q: "Is a model that always predicts the base rate calibrated? What does that tell you?",
      a: "Perfectly calibrated — if 4% of loans default and it says 4% for everyone, its predictions match observed frequency exactly — and completely worthless, because it cannot distinguish any borrower from any other. That is the cautionary example showing calibration is necessary but nowhere near sufficient. The Brier decomposition makes it precise: the score splits into reliability, which that model aces, minus resolution, where it scores zero because its predictions never vary with the outcome. A useful model needs both — probabilities that are honest and that move. This is why I would never report ECE alone: pair it with a resolution-sensitive measure, log loss or Brier, plus discrimination, and read the reliability diagram rather than one summary number." }
  ],
  mistakes: [
    "Conflating calibration with accuracy or AUC — a model can rank perfectly with dishonest probabilities, and vice versa.",
    "Declaring miscalibration from a reliability diagram with a handful of observations per bin.",
    "Recalibrating on the training data, which manufactures optimistic calibration.",
    "Forgetting the degenerate case: always predicting the base rate is perfectly calibrated but has zero resolution, so calibration alone proves little.",
    "Treating calibration as static — it decays under distribution shift, so it needs live monitoring, especially across regime changes."
  ]
});

/* ---- interview-3.js ---- */
/* interview-3.js — interview cards: cross-validation, stress testing,
   Value at Risk, expected shortfall, tail risk, spatial correlation.
   Concatenated into data/interview.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.interviewCards = EFDS.interviewCards || [];

EFDS.interviewCards.push({
  id: "cross-validation",
  title: "Cross-validation",
  subjects: ["machine-learning"],
  required: [{ topic: "statistics", level: 3 }, { topic: "data-analysis", level: 2 }],
  planTopic: "data-analysis",
  tenSecond: "Cross-validation estimates how well a model will perform on data it has never seen, by repeatedly training on part of the sample and scoring on the held-out remainder.",
  plain: "<p>If you score a model on the same data you trained it on, the score flatters the model: it has already seen the answers. Cross-validation fixes this by rotation. Split the data into, say, five equal folds. Train on four folds, score on the fifth, and repeat until every fold has served once as the test set. The average of the five held-out scores is your estimate of out-of-sample performance.</p><p>The rotation matters because a single train/test split gives one noisy number that depends on which rows happened to land in the test set. Averaging over folds uses every observation for both training and testing, at the price of fitting the model several times.</p><p>Its main working use is choosing between models or tuning settings — regularisation strength, tree depth — by picking whichever choice minimises the cross-validated error, then refitting that choice on all of the data.</p>",
  technical: "<p>Partition the \\(n\\) observations into \\(K\\) folds. For each \\(k\\), fit the model on the other \\(K-1\\) folds and compute the loss \\(L_k\\) on fold \\(k\\). The cross-validation estimate is</p><p>$$ \\mathrm{CV}_K = \\frac{1}{K}\\sum_{k=1}^{K} L_k. $$</p><p>Setting \\(K=n\\) gives leave-one-out cross-validation: nearly unbiased for the error of a model trained on \\(n-1\\) points, but expensive and typically higher variance than \\(K=5\\) or \\(10\\). Any \\(K\\)-fold estimate targets the error of a model trained on \\(\\tfrac{K-1}{K}\\,n\\) observations, so it is mildly pessimistic about the final model refitted on all \\(n\\).</p><p>For hyperparameter selection, choose \\(\\hat{\\lambda} = \\arg\\min_{\\lambda} \\mathrm{CV}_K(\\lambda)\\). If you also want an honest estimate of the selected model's error, you need nested cross-validation: an outer loop for evaluation, an inner loop for selection. Every data-dependent preprocessing step — standardisation, feature selection, imputation — must be fitted inside each training fold only; fitting it on the full sample before splitting leaks test-fold information into training. For time series, contiguous forward-chaining splits (train on the past, test on the following block) replace random folds, because random folds let the model train on the future.</p>",
  example: "<p>A dataset has 1,000 observations. With \\(K=5\\), each fold holds \\(1000/5 = 200\\) observations. Suppose the five held-out mean-squared errors are</p><p>$$ 4.1,\\quad 3.8,\\quad 4.5,\\quad 4.0,\\quad 4.6. $$</p><p>The cross-validation estimate is the mean: \\((4.1+3.8+4.5+4.0+4.6)/5 = 21.0/5 = 4.2\\). The sample standard deviation across folds is \\(0.339\\) (squared deviations \\(0.01+0.16+0.09+0.04+0.16=0.46\\), divided by \\(4\\) gives \\(0.115\\), square root \\(0.339\\)), so the standard error of the mean is \\(0.339/\\sqrt{5} \\approx 0.152\\). Reported honestly: estimated out-of-sample MSE \\(4.2 \\pm 0.15\\), with the caveat that the folds share training data, so this standard error is an understatement.</p>",
  assumptions: [
    "Observations are exchangeable across folds — effectively i.i.d. sampling — so a random held-out fold mimics genuinely new data.",
    "The data available now are drawn from the same distribution the model will face in deployment.",
    "All preprocessing and feature engineering are fitted inside each training fold, never on the pooled sample.",
    "The loss function scored in cross-validation is the loss that matters for the application."
  ],
  limitations: [
    "Fold scores share most of their training data, so they are positively correlated and the naive standard error across folds understates the true uncertainty.",
    "It estimates the error of a model trained on a fraction (K−1)/K of the data, not the final refitted model.",
    "Random folds are invalid for dependent data — time series, panels, spatial data — without purging or block-wise splitting.",
    "Minimising cross-validated error over many candidate models overfits the validation procedure itself; the winning score is biased downwards."
  ],
  natural: "<p>The problem cross-validation solves is that training error is a rigged exam — the model has seen the answers, so it always looks better than it is. What I actually care about is performance on data the model has never met. So I split the sample into, say, five folds, train on four, score on the fifth, and rotate until every fold has been the test set once. The average held-out score is my estimate of out-of-sample error, and the spread across folds tells me how stable that estimate is.</p><p>Where I use it most is model selection — picking a regularisation strength or a tree depth — because comparing candidates on training error would always favour the most flexible model. Two things I'm careful about: first, anything fitted to the data, even standardisation, has to happen inside each training fold, otherwise the test fold leaks into training. Second, with time series I never use random folds — I train on the past and test on the block that follows, because shuffling lets the model peek at the future, and in finance that produces backtests that look wonderful and mean nothing.</p>",
  followUps: [
    {
      q: "How would you cross-validate a time-series model?",
      a: "Random folds are invalid because observations are serially dependent: training on both sides of a test block means the model has effectively seen the future. I would use forward-chaining: train on an expanding or rolling window, test on the next contiguous block, and roll forward. If features or labels are built from overlapping windows — say a 20-day forward return — I would also purge observations within that overlap of the test block, and add an embargo after it, so no training observation shares information with any test observation. The cost is fewer effective evaluations and a pessimistic early-sample fit, but the estimate is honest."
    },
    {
      q: "You standardise your features on the full dataset before splitting into folds. What is wrong with that?",
      a: "The scaler's mean and standard deviation now contain information from the test folds, so every training fold has been contaminated by the data it will be scored on. For standardisation alone the damage is usually small, but the same habit applied to supervised feature selection or target encoding is catastrophic — selecting features on the full sample and then cross-validating can make pure noise look predictive. The rule is that every fitted transformation belongs inside the training fold, ideally enforced with a pipeline so the split happens before anything is estimated."
    },
    {
      q: "How do you choose K, and what is the trade-off?",
      a: "It is a bias–variance-cost trade-off for the estimator itself. Large K, up to leave-one-out, trains on almost all the data, so the estimate has little pessimistic bias, but the fitted models are nearly identical, the fold scores are highly correlated, and the estimate can be high-variance — and it costs K fits. Small K is cheaper and the folds are less correlated, but each model is trained on noticeably less data, so the error estimate is biased upwards. K of 5 or 10 is the standard compromise, and empirically 10-fold behaves well across a wide range of problems."
    },
    {
      q: "Your cross-validated error says model A beats model B by a small margin. Do you switch to A?",
      a: "Not on that evidence alone. The fold scores are correlated, so the naive standard error is too small, and there is no exact test for the difference. I would look at the paired fold-by-fold differences — if A wins on every fold the case is stronger than the average alone — and weigh the margin against the costs of A: complexity, interpretability, fragility. A one-standard-error rule is a reasonable heuristic: prefer the more parsimonious model unless the improvement exceeds one standard error. And if I have searched many models, the winner's score is optimistically biased, which argues for even more caution."
    }
  ],
  mistakes: [
    "Saying cross-validation prevents overfitting — it measures generalisation error; it prevents nothing by itself.",
    "Presenting the cross-validated score of the selected model as an unbiased estimate of its test error after using the same scores for selection.",
    "Forgetting to say that the final model is refitted on all the data after selection.",
    "Describing random K-fold as universally applicable, without flagging that dependent data (time series, panels) need block or forward-chaining schemes.",
    "Quoting a standard error across folds as if the folds were independent samples."
  ]
});

EFDS.interviewCards.push({
  id: "stress-testing",
  title: "Stress testing",
  subjects: ["quant-finance"],
  required: [{ topic: "probability", level: 3 }, { topic: "quant-finance-applications", level: 2 }],
  planTopic: "quant-finance-applications",
  tenSecond: "Stress testing revalues a portfolio under a specified severe scenario — a crash, a rate shock, a crisis replay — to ask how bad things get, without attaching a probability.",
  plain: "<p>Statistical risk measures such as VaR summarise the distribution of routine outcomes. Stress testing asks a different question: if a particular severe event happens — equities fall 30%, credit spreads blow out, a repeat of 2008 — what does my portfolio lose? You specify the scenario directly rather than letting a model decide how likely it is.</p><p>Scenarios come in two families. Historical scenarios replay actual crises by applying the market moves that occurred then to today's positions. Hypothetical scenarios are constructed: plausible but unprecedented combinations of shocks, ideally designed around the portfolio's specific vulnerabilities. Reverse stress testing works backwards — it searches for the scenario that would cause a given unacceptable loss.</p><p>Regulators lean on stress tests heavily because the events that destroy institutions are exactly the ones that sit outside the range where statistical models are trustworthy.</p>",
  technical: "<p>Let the portfolio value be \\(V(f)\\), a function of a vector of risk factors \\(f\\) (prices, rates, spreads, volatilities). A scenario is a shock vector \\(\\Delta f\\), and the stress loss is</p><p>$$ L = V(f) - V(f + \\Delta f), $$</p><p>computed either by full revaluation of every position under the shocked factors, or approximately through sensitivities:</p><p>$$ L \\approx -\\sum_i \\frac{\\partial V}{\\partial f_i}\\,\\Delta f_i \\;-\\; \\tfrac{1}{2}\\sum_{i,j} \\frac{\\partial^2 V}{\\partial f_i \\, \\partial f_j}\\,\\Delta f_i\\,\\Delta f_j, $$</p><p>the delta–gamma approximation. For bond positions the first-order sensitivity is expressed through duration: \\(\\Delta P / P \\approx -D \\, \\Delta y\\), with spread duration playing the same role for credit-spread shocks. First-order terms can be badly wrong for large shocks when the portfolio has convexity or optionality, which is why serious stress frameworks use full revaluation for non-linear books. Scenario design must respect co-movement: shocking equities down 30% while holding implied volatility and credit spreads fixed describes a world that does not occur.</p>",
  example: "<p>A £10m portfolio holds £6m equities, £3m corporate bonds (modified duration 5, spread duration 4) and £1m cash. Scenario: equities −30%, credit spreads +150bp, government yields −100bp (a flight to quality).</p><ul><li>Equity loss: \\(6{,}000{,}000 \\times 0.30 = £1{,}800{,}000\\).</li><li>Spread widening: \\(3{,}000{,}000 \\times 4 \\times 0.0150 = £180{,}000\\) loss.</li><li>Rates rally: \\(3{,}000{,}000 \\times 5 \\times 0.0100 = £150{,}000\\) gain.</li><li>Cash: unchanged.</li></ul><p>Net stress loss \\(= 1{,}800{,}000 + 180{,}000 - 150{,}000 = £1{,}830{,}000\\), which is \\(18.3\\%\\) of the portfolio. Note the scenario's internal consistency: spreads widen while risk-free yields fall, the pattern actually observed in crisis flights to quality.</p>",
  assumptions: [
    "The scenario is internally consistent: the joint shock to all factors describes a world that could occur, respecting how factors co-move in crises.",
    "Sensitivity-based P&L (duration, delta) is accurate enough over shocks of this size, or full revaluation is used where it is not.",
    "Positions are held fixed through the scenario — no rebalancing, hedging or forced selling during the move.",
    "The factor set is complete: everything that would drive P&L in the scenario is included and shocked."
  ],
  limitations: [
    "No probability is attached, so stress results cannot be aggregated into an expected loss or compared on likelihood.",
    "Scenario selection is subjective: the scenario that ruins you is often the one nobody imagined, and reverse stress testing only partly mitigates this.",
    "Linear sensitivities miss convexity and optionality precisely when shocks are large — the regime stress tests are designed for.",
    "Second-round effects — margin calls, liquidity spirals, fire sales, counterparty failures — are usually outside the model.",
    "Passing a stress test bounds losses only within the scenarios examined; it is not a statement of general safety."
  ],
  natural: "<p>Stress testing is the complement to statistical risk measures. VaR tells me about the ordinary run of outcomes under a fitted model; a stress test asks a blunter question — if equities drop 30% and spreads gap out 150 basis points, what do I actually lose? I specify the scenario myself, so I'm not trusting a model's opinion about tail probabilities, which is exactly where models are least trustworthy.</p><p>In practice I'd run two kinds. Historical replays — apply the moves from 2008 or the Covid shock to today's book — which have the virtue of being co-movements that genuinely happened. And hypothetical scenarios built around the portfolio's specific weak points, which is where reverse stress testing helps: start from the loss that would kill you and search for scenarios that produce it.</p><p>The craft is in scenario coherence. Shocking one factor while freezing everything else describes a world that doesn't exist — if equities crash, volatility spikes and spreads widen with them. And for anything non-linear I'd insist on full revaluation, because duration and delta approximations break down at exactly the shock sizes stress tests care about. The output has no probability attached — that's a feature and the main limitation at once.</p>",
  followUps: [
    {
      q: "How do you build a coherent hypothetical scenario rather than an arbitrary set of shocks?",
      a: "Anchor a small number of core shocks to the narrative — say, an inflation surprise forcing rapid hikes — and then propagate to the remaining factors using their crisis-conditional relationships, not calm-period correlations, because correlations strengthen markedly in stress. Crisis episodes provide the empirical guide: in a flight to quality, spreads widen while government yields fall, and implied volatility rises with the equity fall. A useful discipline is to have economists sign off the macro story and risk managers check the factor moves against past crisis co-movements. The failure mode is a scenario that shocks each factor at its individual 99th percentile independently — that combination can be wildly more extreme than any plausible joint event, or can miss the dangerous direction entirely."
    },
    {
      q: "Your book is long options. Would a duration-and-delta stress framework be adequate?",
      a: "No. First-order sensitivities are local: they describe P&L for small moves around the current point. A long-options book has large gamma, so a delta-based stress can even get the sign of the P&L wrong — long a straddle, delta near zero, a delta stress reports roughly nothing while the true P&L in a 30% crash is strongly positive. The reverse holds for short-gamma books, which is far more dangerous. For non-linear positions I would use full revaluation under the shocked factors, including the volatility surface shock, since a crash scenario with unchanged implied volatility is incoherent."
    },
    {
      q: "What is reverse stress testing and what is it for?",
      a: "Ordinary stress testing goes from scenario to loss; reverse stress testing goes from loss to scenario. You fix an outcome — losses that breach capital, or that would make the business non-viable — and search for scenarios producing it, typically by optimising over factor shocks subject to some plausibility constraint. Its value is in countering the imagination failure of scenario design: it finds the portfolio's specific vulnerability rather than the crises everyone already knows, and it can surface concentrated exposures — a short-volatility position, a crowded basis trade — that standard scenarios happen to miss. Regulators require it for exactly that reason."
    },
    {
      q: "Stress tests have no probabilities. Doesn't that make them useless for decisions?",
      a: "It changes the decision framework rather than voiding it. You cannot compute an expected loss from stress results, but you can impose limits on them — cap the loss under a defined severe scenario at a level the capital base survives — which is how banks and clearing houses actually use them. The logic is closer to engineering safety margins than to expectation-maximising: the bridge must survive the specified load regardless of its probability. The honest weakness is scenario coverage, not the missing probability — a stress limit protects you only against the scenarios you thought to write down, which is why reverse stress testing and regular scenario refresh matter."
    }
  ],
  mistakes: [
    "Attaching an informal probability to a stress result ('this is a one-in-fifty-year scenario') when the whole point is that no probability was estimated.",
    "Describing single-factor shocks in isolation without mentioning that coherent scenarios must shock correlated factors together.",
    "Using duration or delta approximations for large shocks on convex or optional positions without flagging the error this introduces.",
    "Presenting a passed stress test as evidence the portfolio is safe, rather than safe against the scenarios examined.",
    "Forgetting second-round effects — funding, liquidity, forced deleveraging — which historically caused much of the damage in real crises."
  ]
});

EFDS.interviewCards.push({
  id: "value-at-risk",
  title: "Value at Risk",
  subjects: ["quant-finance"],
  required: [{ topic: "probability", level: 3 }],
  planTopic: "probability",
  tenSecond: "Value at Risk is a quantile of the loss distribution: the loss level that will only be exceeded with a chosen small probability, over a stated horizon.",
  plain: "<p>VaR compresses a portfolio's risk into one number: over the next day, we are 99% confident losses will not exceed £X. Formally it is a quantile — the 99% one-day VaR is the loss level that daily losses exceed only 1% of the time. It is a threshold where the bad tail begins, not a worst case and not an average.</p><p>Three standard ways to compute it. Parametric: assume a distribution for returns (usually normal), estimate the volatility, and read off the quantile. Historical simulation: revalue today's portfolio under each of the last few hundred days' actual moves and take the empirical quantile. Monte Carlo: simulate factor moves from a fitted model and take the quantile of simulated P&L.</p><p>Its virtues are comparability and aggregation — one unit, money, across desks and asset classes. Its central flaw is silence about what happens beyond the threshold: two portfolios with identical VaR can have wildly different losses on the days VaR is exceeded.</p>",
  technical: "<p>With losses \\(L\\) positive, the VaR at confidence level \\(\\alpha\\) is the \\(\\alpha\\)-quantile:</p><p>$$ \\mathrm{VaR}_{\\alpha}(L) = \\inf\\{\\, l \\in \\mathbb{R} : P(L \\le l) \\ge \\alpha \\,\\}. $$</p><p>Parametric normal case: if portfolio returns are \\(N(\\mu, \\sigma^2)\\) over the horizon and \\(V\\) is portfolio value,</p><p>$$ \\mathrm{VaR}_{\\alpha} = V\\,(z_{\\alpha}\\sigma - \\mu), \\qquad z_{0.99} \\approx 2.3263, $$</p><p>and \\(\\mu\\) is often set to zero at short horizons. Scaling by \\(\\sqrt{t}\\) to longer horizons is valid only under i.i.d. returns with zero drift. Historical simulation replaces the model with the empirical distribution of the last \\(n\\) days' P&L on today's positions.</p><p>VaR is not a coherent risk measure: it fails subadditivity, so \\(\\mathrm{VaR}(A+B) > \\mathrm{VaR}(A) + \\mathrm{VaR}(B)\\) is possible, meaning a merger of portfolios can appear to create risk and, worse, splitting a portfolio can hide it. Backtesting counts exceedances: at 99% daily, expect about \\(250 \\times 0.01 = 2.5\\) breaches per year, and tests such as Kupiec's check whether the observed count, and Christoffersen's whether breach clustering, are consistent with the model.</p>",
  example: "<p>A £5m portfolio has estimated daily return volatility \\(\\sigma = 1.2\\%\\) and mean approximated as zero. Under normality, the 99% one-day VaR is</p><p>$$ 2.32635 \\times 0.012 \\times 5{,}000{,}000 \\approx £139{,}581, $$</p><p>about \\(2.79\\%\\) of portfolio value. Interpretation: under the model, on 99 days in 100 the daily loss stays below £139,581; on the worst 1 of 100 it exceeds it — by an amount VaR does not specify. Scaling to ten days by \\(\\sqrt{10} \\approx 3.1623\\) gives \\(139{,}581 \\times \\sqrt{10} \\approx £441{,}394\\), valid only if daily returns are i.i.d. with zero drift — volatility clustering makes this a rough approximation at best.</p>",
  assumptions: [
    "The loss distribution over the horizon is correctly modelled (parametric) or well represented by the chosen historical window (historical simulation).",
    "The portfolio is held fixed over the horizon: no intraday rebalancing or forced liquidation.",
    "For parametric normal VaR: returns are normal with correctly estimated, stable volatility over the horizon.",
    "Square-root-of-time scaling additionally assumes i.i.d. returns with zero drift."
  ],
  limitations: [
    "Says nothing about the size of losses beyond the threshold — the property expected shortfall was introduced to repair.",
    "Not subadditive, so desk-level VaRs cannot be safely summed and concentration can be disguised by splitting portfolios.",
    "Estimates are model- and window-sensitive; volatility estimated in calm periods understates risk entering a crisis, making VaR procyclical.",
    "A 99% one-day VaR is silent about liquidity: exiting the position may take far longer than the measurement horizon."
  ],
  natural: "<p>Value at Risk is a quantile of the loss distribution. If I say the one-day 99% VaR is £140,000, I mean that under my model, on 99 days out of 100 losses stay below that level, and on roughly one day in 100 they exceed it. It is where the tail begins — explicitly not the maximum loss, and explicitly silent about how bad the exceedance days are.</p><p>Computing it, I'd reach for one of three approaches: parametric, where I assume a distribution and read off the quantile from an estimated volatility; historical simulation, where I apply the last 250 days of market moves to today's book and take the empirical quantile; or Monte Carlo when the book is non-linear. Each inherits its own model risk — normality understates fat tails, historical simulation is hostage to its window.</p><p>Two caveats I'd volunteer before being asked. First, VaR isn't subadditive — combining two portfolios can produce a VaR above the sum of the parts, which undermines adding desk VaRs into a firm number and is why regulators moved towards expected shortfall. Second, a VaR model must be backtested: at 99% daily I expect about two to three breaches a year, and I care whether they cluster, because clustered breaches mean the model is slow to catch regime changes — which is when risk numbers matter most.</p>",
  followUps: [
    {
      q: "Can you give a concrete example of VaR failing subadditivity?",
      a: "Take two independent loans, each defaulting with probability 4% for a loss of 100, zero otherwise. At the 95% level, each loan alone has VaR of zero, because the loss is zero with probability 96%, and 96% exceeds 95%. Hold both: the probability of at least one default is one minus 0.96 squared, which is 7.84%. So the portfolio loses at least 100 with probability above 5%, and its 95% VaR is 100. The combined VaR, 100, exceeds the sum of the individual VaRs, zero. Diversification looks like it created risk — the real lesson being that VaR ignored the tail entirely for each loan alone. Expected shortfall, being subadditive, handles this correctly."
    },
    {
      q: "How would you backtest a VaR model, and what would worry you?",
      a: "Compare each day's realised P&L against the previous day's VaR and record breaches. At 99% on roughly 250 trading days I expect about 2.5 breaches a year; Kupiec's proportion-of-failures test formalises whether the observed count is consistent with 1%. Two findings would worry me beyond the raw count. Clustering — several breaches in the same fortnight — which Christoffersen's independence test picks up, and which signals the model reacts too slowly to volatility regime changes. And the size of breaches: five small exceedances are a different problem from one that is eight times VaR. Too few breaches is also a finding — it means the model overstates risk and the desk is paying for capital it does not need."
    },
    {
      q: "Parametric, historical simulation, or Monte Carlo — how do you choose?",
      a: "It depends on the book and what I can estimate credibly. Parametric is fast and transparent but inherits the distributional assumption — normal VaR understates tail risk for fat-tailed returns, though one can substitute a t-distribution or a volatility-updating model. Historical simulation is assumption-light on the distribution shape and captures observed co-movements automatically, but it is limited to the window: a calm 250 days produces a complacent VaR, and it cannot generate a shock worse than any in the sample. Monte Carlo handles non-linear positions properly and lets me impose fat tails, at the cost of model risk in the simulated dynamics and computational expense. For a linear book and a defensible volatility model, filtered historical simulation — historical shocks rescaled by current volatility — is a strong middle path."
    },
    {
      q: "Why can square-root-of-time scaling of VaR be misleading?",
      a: "The rule multiplies one-day VaR by the square root of the horizon, which is only valid if returns are i.i.d. with zero drift, so that variances add linearly. Real returns violate this in ways that matter over ten days: volatility clusters, so scaling from a calm day understates a stressed fortnight; serial correlation, including that induced by stale pricing of illiquid assets, changes how variance accumulates; and for non-linear books the P&L distribution changes shape with horizon, not only scale. There is also a conceptual mismatch — a ten-day measure with the portfolio frozen ignores both the ability to cut risk and the possibility of being unable to exit in a stressed market. Regulators used it as a convention; I would not defend it as a model."
    }
  ],
  mistakes: [
    "Calling VaR the 'maximum loss' — it is a quantile, and losses beyond it are unbounded as far as VaR is concerned.",
    "Stating 'we lose exactly VaR with probability 1%' instead of 'losses exceed VaR with probability at most 1%'.",
    "Omitting the horizon or the confidence level — a VaR number without both is meaningless.",
    "Claiming VaRs across desks can be added; VaR is not subadditive, so aggregation needs the joint distribution.",
    "Presenting square-root-of-time scaling as exact rather than an i.i.d.-based convention."
  ]
});

EFDS.interviewCards.push({
  id: "expected-shortfall",
  title: "Expected shortfall",
  subjects: ["quant-finance"],
  required: [{ topic: "probability", level: 3 }, { topic: "improper-integrals", level: 2 }],
  planTopic: "probability",
  tenSecond: "Expected shortfall is the average loss on the worst days — the mean of all losses at or beyond the VaR threshold — so it measures how bad the tail is, not merely where it starts.",
  plain: "<p>VaR tells you where the bad tail begins; expected shortfall (ES) tells you what it is like inside. The 97.5% ES is the average loss across the worst 2.5% of outcomes. Two portfolios can share a VaR while one loses a little beyond the threshold and the other loses catastrophically — ES separates them, VaR cannot.</p><p>ES also repairs VaR's structural defect: it is subadditive, so the ES of a combined portfolio never exceeds the sum of the parts' ES. Diversification is always recognised, and desk-level numbers aggregate conservatively. That coherence is a principal reason the Basel market-risk framework (FRTB) replaced 99% VaR with 97.5% ES for capital.</p><p>The price of looking deeper into the tail is statistical: ES depends on the average of the rarest outcomes, exactly where data are scarcest and models are least reliable, and it is intrinsically harder to backtest than VaR.</p>",
  technical: "<p>With losses \\(L\\) positive and a continuous loss distribution,</p><p>$$ \\mathrm{ES}_{\\alpha} = \\mathbb{E}\\left[\\,L \\mid L \\ge \\mathrm{VaR}_{\\alpha}\\,\\right] = \\frac{1}{1-\\alpha}\\int_{\\alpha}^{1} \\mathrm{VaR}_{u}(L)\\,du, $$</p><p>the average of all VaRs deeper in the tail. As a conditional expectation it is an improper integral over the tail: \\(\\mathbb{E}[L \\mid L \\ge q] = \\frac{1}{P(L \\ge q)} \\int_{q}^{\\infty} l\\, f(l)\\,dl\\), which requires the tail integral to converge — a distribution with tail index \\(\\le 1\\) has infinite ES.</p><p>For normal losses with mean \\(\\mu_L\\) and standard deviation \\(\\sigma_L\\):</p><p>$$ \\mathrm{ES}_{\\alpha} = \\mu_L + \\sigma_L\\,\\frac{\\varphi(z_{\\alpha})}{1-\\alpha}, $$</p><p>where \\(\\varphi\\) is the standard normal density. At \\(\\alpha = 0.975\\): \\(z_{0.975} \\approx 1.9600\\), \\(\\varphi(z_{0.975}) \\approx 0.058445\\), so the multiplier is \\(0.058445/0.025 = 2.3378\\) — almost identical to the 99% VaR multiplier \\(2.3263\\), which is precisely why Basel calibrated 97.5% ES to correspond to the old 99% VaR under normality. ES is coherent (monotone, subadditive, positively homogeneous, translation invariant); VaR fails subadditivity.</p>",
  example: "<p>Same portfolio as the VaR card: £5m, daily volatility \\(1.2\\%\\), mean zero, normal returns.</p><ul><li>97.5% ES: \\(2.3378 \\times 0.012 \\times 5{,}000{,}000 \\approx £140{,}268\\).</li><li>99% VaR: \\(2.32635 \\times 0.012 \\times 5{,}000{,}000 \\approx £139{,}581\\).</li><li>99% ES: multiplier \\(\\varphi(z_{0.99})/0.01 \\approx 2.6652\\), giving \\(\\approx £159{,}913\\).</li></ul><p>Under normality, 97.5% ES and 99% VaR nearly coincide (£140,268 vs £139,581) — the Basel calibration. But 99% ES exceeds 99% VaR by about 15% (\\(2.6652/2.3263 \\approx 1.146\\)): even for the thin-tailed normal, the average exceedance is well beyond the threshold. For genuinely fat-tailed losses the gap widens sharply, which is the point of the measure.</p>",
  assumptions: [
    "The tail of the loss distribution is modelled or estimated well enough for a conditional tail mean to be credible.",
    "The tail integral converges: the loss distribution has a finite mean in the tail (tail index above 1).",
    "For the closed-form normal expression: losses are normal with known mean and volatility.",
    "The identity ES equals the conditional tail expectation as stated assumes a continuous loss distribution; discrete distributions need the averaged-quantile definition."
  ],
  limitations: [
    "Depends on the average of the rarest observations, so estimates are noisier than VaR at the same confidence level and more sensitive to the tail model.",
    "Not elicitable on its own, which makes direct backtesting harder than VaR's exceedance counting; practical backtests are joint with VaR.",
    "Model risk is concentrated exactly where data are scarcest; two defensible tail models can produce materially different ES.",
    "Infinite for sufficiently heavy tails (tail index at or below 1), so it cannot summarise every loss distribution."
  ],
  natural: "<p>Expected shortfall answers the question VaR leaves open. VaR tells me where the worst 1% or 2.5% of days begins; expected shortfall tells me the average loss once I'm inside that region. That distinction has teeth: a portfolio that sells deep out-of-the-money options can have a modest VaR and a horrifying ES, because the threshold is low but the exceedances are enormous. VaR literally cannot see that; ES is built to.</p><p>Mathematically it's the conditional mean of losses beyond the VaR — an integral over the tail of the loss distribution — or equivalently the average of all the deeper quantiles. It's also a coherent risk measure: subadditive, so combining portfolios never increases it beyond the sum of the parts, which fixes the aggregation problem VaR has and is a large part of why the Basel market-risk rules moved from 99% VaR to 97.5% ES. Under normal returns those two numbers are nearly identical by design — the difference appears exactly when tails are fat, which is when you want it to appear.</p><p>The honest trade-off: I'm averaging over the rarest events, so the estimate is noisier and leans harder on my tail model, and it's intrinsically harder to backtest than counting VaR breaches. I'd rather have the harder estimation problem for the right quantity than a precise answer to the wrong question.</p>",
  followUps: [
    {
      q: "Why is expected shortfall harder to backtest than VaR?",
      a: "VaR backtesting is a clean counting exercise: a breach either happens or it doesn't, and the breach count has a known binomial distribution under the null. ES is a conditional mean, so there is no single event to count, and there is a deeper issue: ES is not elicitable — there is no scoring function minimised by the true ES alone — whereas quantiles are elicitable, which is what makes VaR's backtest so direct. The practical resolution is that the pair (VaR, ES) is jointly elicitable, so backtests assess both together: examine the sizes of losses on VaR-breach days against the model's predicted ES, as in the Acerbi–Székely approach. It is harder, not impossible, and Basel retained a VaR-based backtest alongside the ES capital measure partly for this reason."
    },
    {
      q: "When do VaR and ES tell materially different stories?",
      a: "Whenever the tail is fat or lumpy. Under a normal distribution the two move in lockstep — at 97.5%, ES is only about 1.19 times VaR (2.3378 against 1.9600). For a Pareto tail with tail index 3, the conditional mean beyond any threshold u is 1.5u, so ES sits 50% above VaR at every level, and the ratio grows as the tail index falls. The starkest case is a short deep-out-of-the-money option book: losses are near zero with high probability, so VaR can be tiny, while the conditional loss given a breach is enormous. Any book with jump risk, default risk or short optionality is a book where reporting VaR without ES is close to misleading."
    },
    {
      q: "Does expected shortfall always exist?",
      a: "No — it requires the tail integral to converge. ES is the integral of l times the density from the VaR threshold to infinity, divided by the tail probability, and that improper integral is finite only if the loss distribution has a finite tail mean. For power-law tails with survival function proportional to x to the minus alpha, the integrand behaves like x to the minus alpha, so the integral converges only for alpha above 1. Operational-risk and catastrophe-loss data are sometimes fitted with alpha near or below 1, and there ES is infinite or explodes with the sample — a warning that the fitted model, the measure, or both are inappropriate. It is a genuine practical check, not a mathematical curiosity: estimate the tail index before trusting an ES number."
    },
    {
      q: "If ES is noisier to estimate than VaR, why did regulators still prefer it?",
      a: "Because the two flaws are of different kinds. VaR's flaw is structural: it cannot see beyond the quantile and it fails subadditivity, so it can be gamed — a desk can load up on deep tail risk that VaR reports as nothing, and splitting positions can lower measured risk without lowering real risk. ES's flaw is statistical: the right quantity, estimated with more noise. Regulators judged that a coherent measure of the correct object, estimated imperfectly, beats a precise measure of the wrong object — and the calibration to 97.5% rather than 99% deliberately pulls the estimate towards a less extreme, better-populated part of the tail to manage the noise. The residual estimation risk is then addressed through backtesting multipliers and non-modellable risk-factor add-ons rather than by abandoning the measure."
    }
  ],
  mistakes: [
    "Calling ES the 'expected loss' — it is the expected loss conditional on being in the tail, an entirely different magnitude from the unconditional mean.",
    "Saying ES and VaR at the same confidence level are comparable numbers; ES at level α always weakly exceeds VaR at α, and Basel's comparison pairs 97.5% ES with 99% VaR.",
    "Presenting ES as assumption-free; it inherits full model risk in the tail, where data are thinnest.",
    "Forgetting the existence condition — quoting ES for a fitted heavy-tail model whose tail index makes the conditional mean infinite.",
    "Claiming ES cannot be backtested at all, rather than explaining it is harder and done jointly with VaR."
  ]
});

EFDS.interviewCards.push({
  id: "tail-risk",
  title: "Tail risk",
  subjects: ["quant-finance"],
  required: [{ topic: "probability", level: 3 }, { topic: "improper-integrals", level: 2 }],
  planTopic: "improper-integrals",
  tenSecond: "Tail risk is the risk of rare, extreme losses far out in the distribution, where real markets produce events orders of magnitude more often than the normal distribution predicts.",
  plain: "<p>Most of a return distribution describes routine days. Tail risk lives in the extremes — crashes, blow-ups, defaults — and the central empirical fact is that financial returns are fat-tailed: extreme moves happen vastly more often than a normal distribution fitted to the same volatility would predict. A model that is excellent for the middle of the distribution can be wrong by factors of thousands in the tail.</p><p>Fat tails are described by how fast the tail probability decays. Normal tails decay extremely fast (like \\(e^{-x^2/2}\\)); power-law tails decay slowly (like \\(x^{-\\alpha}\\)), and the exponent \\(\\alpha\\) — the tail index — measures heaviness. Smaller \\(\\alpha\\) means heavier tails, and below certain thresholds, familiar quantities stop existing: an infinite-variance distribution has no meaningful volatility.</p><p>Whether those tail quantities exist is a question about improper integrals: moments are integrals out to infinity, and they are finite only when the density decays fast enough to make the integral converge.</p>",
  technical: "<p>A distribution has a power-law (heavy) right tail if \\(P(X > x) \\sim c\\,x^{-\\alpha}\\) as \\(x \\to \\infty\\), with tail index \\(\\alpha > 0\\). Moments are improper integrals, and convergence at infinity is governed by the decay rate: for a density behaving like \\(x^{-(\\alpha+1)}\\),</p><p>$$ \\mathbb{E}[X^{k}] = \\int x^{k} f(x)\\,dx \\quad \\text{converges iff } k < \\alpha. $$</p><p>So \\(\\alpha \\le 1\\) means no finite mean; \\(\\alpha \\le 2\\) means infinite variance; \\(\\alpha \\le 4\\) means kurtosis does not exist. A Student-\\(t\\) with \\(\\nu\\) degrees of freedom has tail index \\(\\nu\\): for \\(\\nu = 3\\), mean and variance exist but the third absolute moment already diverges. Equity-return tail indices are commonly estimated around 3 to 4, so normal-based extrapolation deep into the tail is structurally wrong, and even sample kurtosis is a fragile statistic.</p><p>Extreme value theory formalises tail estimation: exceedances over a high threshold converge to the generalised Pareto distribution (Pickands–Balkema–de Haan), and the Hill estimator estimates \\(\\alpha\\) from the largest order statistics. Multivariate tails add tail dependence — the probability of joint extremes — which the Gaussian copula sets to zero for any correlation below one, an assumption that failed conspicuously in 2008.</p>",
  example: "<p>Part 1 — a tail computation via an improper integral. Let losses beyond a threshold follow a Pareto density \\(f(x) = 3x^{-4}\\) for \\(x \\ge 1\\) (tail index \\(\\alpha = 3\\)). Then \\(P(X > 2) = \\int_{2}^{\\infty} 3x^{-4}dx = \\left[-x^{-3}\\right]_{2}^{\\infty} = 2^{-3} = 0.125\\). The conditional tail mean:</p><p>$$ \\mathbb{E}[X \\mid X > 2] = \\frac{\\int_{2}^{\\infty} x \\cdot 3x^{-4}\\,dx}{0.125} = \\frac{\\left[-\\tfrac{3}{2}x^{-2}\\right]_{2}^{\\infty}}{0.125} = \\frac{0.375}{0.125} = 3, $$</p><p>matching the Pareto rule \\(\\frac{\\alpha}{\\alpha-1}u = 1.5 \\times 2\\): the average exceedance sits 50% beyond the threshold at every level.</p><p>Part 2 — why the tail model matters. Compare distributions with the same variance. Normal: \\(P(Z < -5) \\approx 2.87 \\times 10^{-7}\\) — one trading day in roughly 3.5 million, about once in 13,800 years of 252-day years. A Student-\\(t_3\\) scaled to unit variance: \\(P(X < -5) \\approx 0.00162\\) — about one day in 617, roughly once every two and a half years. Same variance, same threshold, a factor of about 5,650 in frequency. Daily equity history — 1987's −20% day above all — is the t-like world, not the normal one.</p>",
  assumptions: [
    "The tail is approximately power-law beyond some threshold, and the data used to estimate the tail index come from beyond it.",
    "Tail behaviour is stable enough over time for historical extremes to inform future ones.",
    "The chosen threshold for extreme-value fitting balances bias (too low) against variance (too high, few exceedances).",
    "For univariate statements to describe portfolio risk, the aggregation of positions must not create joint-tail effects the marginal analysis misses."
  ],
  limitations: [
    "Tail-index estimates rest on the few largest observations, so they carry large sampling error and are sensitive to threshold choice.",
    "Regime changes — leverage cycles, market structure, policy — can alter tails faster than data accumulate to detect it.",
    "Sample kurtosis is an unreliable summary of tail heaviness: for tail index at or below 4 it fails to converge and is dominated by single observations.",
    "Univariate tail analysis misses tail dependence: assets that look diversified in normal times can crash together, and Gaussian-copula thinking understates that systematically."
  ],
  natural: "<p>Tail risk is what lives in the extremes of the return distribution, and the central fact about it is that markets are fat-tailed. A normal distribution fitted to daily equity volatility says a five-standard-deviation day happens about once in 14,000 years. A Student-t with three degrees of freedom, scaled to the same variance, says once every two and a half years or so — and history sides with the t. Same variance, same threshold, a difference of a factor of several thousand. That's not a rounding error in the model; it's the model being structurally wrong exactly where risk lives.</p><p>The language for this is the tail index: how fast tail probability decays as a power of x. It also decides which quantities exist at all, because moments are integrals out to infinity — with tail index 3, variance exists but kurtosis doesn't, so even quoting sample kurtosis is quoting a number that never converges. That's the same convergence question as any improper integral: does the density decay fast enough to beat the power of x you're integrating.</p><p>Practically, I'd estimate tails with extreme value theory — fit a generalised Pareto to exceedances over a high threshold rather than trusting a global fit — and I'd worry as much about joint tails as marginal ones, because correlations rise in crashes and diversification is weakest precisely when it's needed.</p>",
  followUps: [
    {
      q: "How would you actually estimate a tail index from data?",
      a: "The workhorse is peaks-over-threshold: pick a high threshold, keep the exceedances, and fit a generalised Pareto distribution to them by maximum likelihood — the Pickands–Balkema–de Haan theorem says exceedances over a high enough threshold converge to GPD regardless of the underlying distribution. Alternatively the Hill estimator averages log-ratios of the largest order statistics to estimate the tail index directly. The genuinely hard part is the threshold: too low and you contaminate the fit with the non-tail body of the distribution, biasing the estimate; too high and you have a handful of points and enormous variance. Standard practice is to plot the estimate against the threshold and look for a stable region, and to be honest that this step involves judgement. I would also report confidence intervals — with daily data, tail-index intervals are wide, and pretending otherwise is false precision."
    },
    {
      q: "Which moments exist for a Student-t with 3 degrees of freedom, and why should a practitioner care?",
      a: "The tail index equals the degrees of freedom, and the k-th absolute moment exists only for k strictly below it. So for t3: the mean exists, the variance exists, and the third absolute moment already diverges — no skewness, no kurtosis. The practical consequence is that if returns really are t3-like, sample kurtosis is a statistic without a population counterpart: it will not converge as the sample grows, and its value is dominated by whether your window happens to contain a crash. So a risk report saying 'kurtosis is 8' is measuring the window, not the distribution. It also warns you about simulation: an infinite-fourth-moment world makes variance estimates themselves heavy-tailed across samples, so volatility estimated on short windows is much less stable than normal-theory intuition suggests."
    },
    {
      q: "Isn't high volatility the same thing as tail risk?",
      a: "No, and conflating them is a category error with portfolio consequences. Volatility measures the typical dispersion of returns — the body of the distribution; tail risk concerns the frequency and size of extremes relative to that dispersion. My matched-variance comparison makes the point: the normal and the scaled t3 have identical volatility, yet the t3 produces a given extreme move thousands of times more often. Strategies can exploit the gap in both directions — short-volatility strategies suppress measured volatility while loading up on tail risk, showing smooth returns punctuated by occasional devastation. Sharpe ratios inherit the blindness, since they are built on volatility. That is why tail-aware measures — expected shortfall, tail-index estimates, drawdown analysis, stress tests — belong alongside volatility rather than being substituted by it."
    },
    {
      q: "What is tail dependence, and why did the Gaussian copula become infamous?",
      a: "Tail dependence is the probability that one variable is extreme given another is extreme, in the limit — loosely, do they crash together? The Gaussian copula has tail dependence of exactly zero for any correlation short of one: joint extremes become negligibly likely relative to marginal extremes, however correlated the middle of the distribution is. Pre-2008 CDO pricing leaned on Gaussian copulas to model joint mortgage defaults, so the models treated a nationwide simultaneous default wave as effectively impossible even while fitting ordinary co-movement well. When house prices fell everywhere at once, the joint tail arrived and senior tranches priced as near-riskless were impaired. The lesson I take is that dependence in the body and dependence in the tail are different objects, and a t copula or empirical crisis co-movements should inform the latter."
    }
  ],
  mistakes: [
    "Describing extreme events in normal-distribution language — calling a crash a 'six-sigma event' presumes the normal tail you are arguing against.",
    "Equating tail risk with high volatility; matched-variance distributions can differ by factors of thousands in tail frequency.",
    "Quoting sample kurtosis as a reliable tail measure when, for tail index at or below 4, it does not converge.",
    "Assuming diversification tames tails; tail dependence rises in crises, and zero-tail-dependence models (Gaussian copula) understate joint crashes.",
    "Stating moment-existence conditions vaguely — the k-th moment needs k strictly below the tail index, and mixing up the inequality changes which quantities exist."
  ]
});

EFDS.interviewCards.push({
  id: "spatial-correlation",
  title: "Spatial correlation",
  subjects: ["econometrics"],
  required: [{ topic: "statistics", level: 3 }],
  planTopic: "statistics",
  tenSecond: "Spatial correlation means observations near each other in space are more alike than distant ones, which violates the independence behind standard errors in regressions on geographic data.",
  plain: "<p>House prices in adjacent postcodes move together; unemployment in neighbouring regions co-moves; rainfall shocks hit whole districts at once. Spatial correlation is this tendency for nearby observations to resemble each other — the geographic analogue of serial correlation in time series, with the extra complication that space has no natural ordering.</p><p>Why it matters for inference: standard errors assume each observation contributes independent information. If 50 neighbouring municipalities are all hit by the same regional shock, you have far fewer independent observations than the row count suggests, so naive standard errors are too small and effects look more significant than they are.</p><p>The standard diagnostic is Moran's I, a spatial analogue of a correlation coefficient built on a matrix that encodes which observations count as neighbours. Remedies range from correcting the standard errors (spatial clustering, Conley errors) to modelling the spatial process itself (spatial lag and spatial error models).</p>",
  technical: "<p>Structure is encoded in an \\(n \\times n\\) spatial weight matrix \\(W\\), with \\(w_{ij} > 0\\) if \\(i\\) and \\(j\\) are neighbours (contiguity, inverse distance, k-nearest) and \\(w_{ii} = 0\\). Moran's I for a variable \\(x\\):</p><p>$$ I = \\frac{n}{S_0}\\,\\frac{\\sum_{i}\\sum_{j} w_{ij}\\,(x_i-\\bar{x})(x_j-\\bar{x})}{\\sum_{i}(x_i-\\bar{x})^2}, \\qquad S_0 = \\sum_{i}\\sum_{j} w_{ij}, $$</p><p>with \\(\\mathbb{E}[I] = -\\tfrac{1}{n-1}\\) under the null of no spatial autocorrelation; inference uses normal approximation or permutation of locations. Note \\(I\\) is not confined to \\([-1,1]\\).</p><p>Two canonical models. Spatial lag: \\(y = \\rho W y + X\\beta + \\varepsilon\\) — the outcome depends on neighbours' outcomes, making \\(Wy\\) endogenous, so OLS is biased and estimation needs maximum likelihood or IV (using \\(WX\\) as instruments). Spatial error: \\(y = X\\beta + u\\), \\(u = \\lambda W u + \\varepsilon\\) — OLS remains unbiased for \\(\\beta\\) if regressors are exogenous, but conventional standard errors are wrong. Design-based alternatives correct inference without modelling the process: cluster standard errors on spatial units, or use Conley (spatial HAC) errors that allow correlation to decline with distance up to a cutoff.</p>",
  example: "<p>Four regions on a line, values \\(x = (1, 2, 4, 5)\\), neighbours defined by adjacency: pairs (1,2), (2,3), (3,4), with \\(w_{ij} = 1\\) for each adjacent ordered pair, so \\(S_0 = 6\\). Mean \\(\\bar{x} = 3\\); deviations \\((-2, -1, 1, 2)\\).</p><p>Numerator cross-products (both directions): \\(2[(-2)(-1) + (-1)(1) + (1)(2)] = 2(2 - 1 + 2) = 6\\). Denominator: \\(4 + 1 + 1 + 4 = 10\\). Therefore</p><p>$$ I = \\frac{4}{6} \\times \\frac{6}{10} = 0.4, $$</p><p>against a null expectation of \\(-\\tfrac{1}{n-1} = -\\tfrac{1}{3} \\approx -0.333\\). Values well above the null benchmark: similar values sit next to each other — positive spatial autocorrelation, as the ascending arrangement suggests. Rearranged as \\((4, 1, 5, 2)\\), the same numbers give \\(I \\approx -1.07\\): neighbours alternate high–low, and note the value below \\(-1\\), which Moran's I permits.</p>",
  assumptions: [
    "The weight matrix W correctly encodes the channel of spatial dependence (contiguity, distance decay, economic linkages); results are conditional on this choice.",
    "The spatial process is stationary across the map — one correlation structure, not different regimes by area.",
    "For spatial-error models: regressors are exogenous, so spatial correlation lives in the disturbance only.",
    "For Conley-type inference: dependence declines with distance and is negligible beyond the chosen cutoff."
  ],
  limitations: [
    "Conclusions can flip with the weight matrix, and W is chosen by the researcher — robustness across plausible W specifications is essential.",
    "Moran's I is a global statistic: a map can average to near zero while containing strong local clusters (local indicators, LISA, address this).",
    "Spatial correlation in outcomes cannot by itself distinguish true spillovers from spatially correlated omitted variables — an identification problem, not a mechanical one.",
    "Standard-error corrections rest on their own tuning choices (cluster definitions, distance cutoffs), and too few effective clusters makes the corrected inference unreliable too."
  ],
  natural: "<p>Spatial correlation is the geographic version of serial correlation: observations close together are more alike than distant ones. House prices in adjacent postcodes, unemployment in neighbouring regions — nearby units share shocks, institutions, and spillovers. The inference consequence is the one I'd stress: if a regional shock hits fifty municipalities at once, my regression has far fewer independent observations than rows, so conventional standard errors are too small and I'll find significance that isn't there.</p><p>My first diagnostic would be Moran's I — essentially a correlation between each unit's value and its neighbours' values, defined through a weight matrix that says who counts as a neighbour. Then the response depends on where the dependence lives. If it's in the errors, OLS coefficients are still unbiased and I mainly need honest standard errors — spatial clustering or Conley errors that let correlation decay with distance. If neighbours' outcomes genuinely affect each other — a spatial lag — then OLS is biased, because the neighbouring outcome is endogenous, and I'd need maximum likelihood or instruments.</p><p>The caveat I'd volunteer: spatial correlation in the data can't tell me on its own whether I'm seeing real spillovers or an omitted variable with its own geography — soil quality, local policy, industry mix. Distinguishing those is an identification problem, and the weight matrix is a modelling choice I'd want to stress-test, not a fact.</p>",
  followUps: [
    {
      q: "You find strong spatial correlation in regression residuals. Is OLS biased?",
      a: "It depends on where the dependence enters, and the distinction is the heart of spatial econometrics. If the truth is a spatial-error model — correlated shocks, but regressors exogenous — OLS coefficient estimates remain unbiased and consistent; what breaks is inference, since the usual standard errors assume independence, so I'd correct them with spatial clustering or Conley errors. But if the truth is a spatial-lag model — my outcome depends on neighbours' outcomes — then a relevant regressor, the spatially lagged outcome, is both omitted and endogenous: each unit's outcome feeds back into its neighbours'. OLS is then biased whether I include the lag naively or exclude it. Estimation needs maximum likelihood or instrumenting the spatial lag, typically with spatial lags of the exogenous covariates. Residual correlation alone does not tell me which world I'm in; that requires thinking about mechanisms, plus specification tests such as the robust LM tests for lag against error."
    },
    {
      q: "How do you distinguish genuine spatial spillovers from spatially correlated omitted variables?",
      a: "This is the identification threat, and no statistic solves it mechanically: neighbours resembling each other is equally consistent with my neighbour's outcome affecting mine and with both of us sitting on the same unobserved fundamental — soil quality, a regional institution, an industry cluster. It's the spatial cousin of Manski's reflection problem. Credible answers need research design rather than more spatial machinery: a natural experiment that shocks some units and not their neighbours, so I can trace whether the shock propagates — for instance, a policy applied on one side of an administrative boundary; boundary-discontinuity comparisons where fundamentals vary smoothly but treatment jumps; or granular fixed effects that absorb shared geography, identifying from within-area variation. If none of that is available, I would report the spatial correlation as descriptive and be explicit that a spillover interpretation is one of several observationally equivalent stories."
    },
    {
      q: "How should you choose the spatial weight matrix, and how much does it matter?",
      a: "It can matter a great deal — significance and even signs can change across specifications — and it is a researcher choice, so it deserves the same scrutiny as instrument choice. I'd ground it in the mechanism: contiguity or distance decay for physical spillovers like commuting or pollution; k-nearest neighbours where density varies so that every unit has neighbours; and sometimes economic rather than geographic distance — trade linkages, migration flows, input-output connections — when the transmission channel is economic. Then three disciplines: fix W before estimating, on theoretical grounds, because searching over weight matrices for significance is specification mining; report results across several plausible W choices as a robustness table; and remember row-standardisation changes interpretation — with row-standardised W the spatial lag is the neighbour average rather than the neighbour sum. If conclusions survive only under one carefully tuned W, that is a finding about fragility."
    },
    {
      q: "What is the connection between spatial methods and the clustered standard errors people use everywhere?",
      a: "Clustering is a special case of the same idea: allow arbitrary correlation within groups, none across them. Clustering on region assumes the dependence stops dead at the regional boundary — fine when shocks genuinely operate at that level, but spatial correlation typically decays with distance rather than respecting administrative lines, so shocks that straddle boundaries leak across clusters and clustered errors under-correct. Conley standard errors generalise this: they allow correlation between any pair of observations, with weights declining in distance up to a cutoff — a spatial HAC estimator, the analogue of Newey–West in time. The trade-offs: Conley needs locations and a cutoff choice, and inference should be checked for sensitivity to that cutoff, while clustering needs enough clusters — with few, both approaches need small-sample corrections. My practice would be to report both, and to worry if they disagree materially, since that indicates dependence at a spatial scale the clustering misses."
    }
  ],
  mistakes: [
    "Claiming spatial correlation always biases OLS coefficients — spatial error affects inference only; bias requires an endogenous spatial lag (or spatially correlated omitted variables).",
    "Interpreting a significant Moran's I as evidence of causal spillovers rather than of dependence from any source, including omitted geography.",
    "Stating that Moran's I lies in [−1, 1] — it is not so bounded, and its null expectation is −1/(n−1), not zero.",
    "Presenting results under a single weight matrix without robustness checks, or choosing W after seeing which one delivers significance.",
    "Forgetting the practical inference point: positive spatial correlation with naive standard errors overstates precision, the direction that manufactures false positives."
  ]
});

/* ---- interview-4.js ---- */
/* interview-4.js — interview cards: portfolio optimisation, CAPM,
   option pricing, overfitting, stationarity, regularisation.
   Appended to EFDS.interviewCards (see data/interview.js). */
window.EFDS = window.EFDS || {};
EFDS.interviewCards = EFDS.interviewCards || [];

EFDS.interviewCards.push({
  id: "portfolio-optimisation",
  title: "Portfolio optimisation",
  subjects: ["quant-finance"],
  required: [{ topic: "constrained-optimisation", level: 3 }, { topic: "linear-algebra", level: 3 }],
  planTopic: "constrained-optimisation",
  tenSecond: "Portfolio optimisation chooses asset weights to get the best trade-off between expected return and risk — classically by minimising variance subject to a return target, which makes correlations, not just volatilities, the heart of the problem.",
  plain: "<p>The question portfolio optimisation answers is: given a set of assets, how much of each should I hold? Markowitz's insight was that what matters is not each asset's risk on its own but how the assets move together. Two risky assets that do not move in lockstep partially cancel each other's swings, so a mixture can be less risky than either ingredient looks in isolation. Diversification is not a vague virtue — it is arithmetic about covariances.</p><p>Formally you write down what you want (say, the lowest possible variance for a given expected return, with the weights summing to one) and solve it as a constrained optimisation. Tracing out the solution for every return target gives the efficient frontier: the menu of best-possible portfolios.</p><p>The catch, and the part interviewers care about most, is that the optimiser is only as good as its inputs. Expected returns and covariances must be estimated from noisy data, and the optimiser has an unfortunate talent for betting hardest on exactly the estimates that are most wrong.</p>",
  technical: "<p>The classical mean–variance problem: choose weights \\(w\\) to minimise \\(w^{\\top}\\Sigma w\\) subject to \\(w^{\\top}\\mu = \\mu^{*}\\) and \\(w^{\\top}\\mathbf{1} = 1\\), where \\(\\Sigma\\) is the covariance matrix of returns and \\(\\mu\\) the vector of expected returns. Form the Lagrangian $$\\mathcal{L} = w^{\\top}\\Sigma w - \\lambda_1\\,(w^{\\top}\\mu - \\mu^{*}) - \\lambda_2\\,(w^{\\top}\\mathbf{1} - 1),$$ set \\(\\nabla_w \\mathcal{L} = 2\\Sigma w - \\lambda_1 \\mu - \\lambda_2 \\mathbf{1} = 0\\), and the solution is a linear combination of \\(\\Sigma^{-1}\\mu\\) and \\(\\Sigma^{-1}\\mathbf{1}\\) — every efficient portfolio is a blend of two funds (two-fund separation).</p><p>With a risk-free asset, the optimal risky portfolio is the tangency portfolio \\(w \\propto \\Sigma^{-1}(\\mu - r_f\\mathbf{1})\\), which maximises the Sharpe ratio. For two assets the global minimum-variance weight on asset A has the closed form $$w_A = \\frac{\\sigma_B^2 - \\rho\\,\\sigma_A\\sigma_B}{\\sigma_A^2 + \\sigma_B^2 - 2\\rho\\,\\sigma_A\\sigma_B}.$$ The appearance of \\(\\Sigma^{-1}\\) everywhere is why linear algebra matters here: when \\(\\Sigma\\) is nearly singular (highly correlated assets, or more assets than observations), the inverse is unstable and the weights explode.</p>",
  example: "<p>Two assets. A: volatility \\(\\sigma_A = 20\\%\\). B: volatility \\(\\sigma_B = 10\\%\\). Correlation \\(\\rho = 0.3\\), so the covariance is \\(0.3 \\times 0.20 \\times 0.10 = 0.006\\).</p><p>Minimum-variance weight on A: $$w_A = \\frac{0.10^2 - 0.006}{0.20^2 + 0.10^2 - 2(0.006)} = \\frac{0.010 - 0.006}{0.040 + 0.010 - 0.012} = \\frac{0.004}{0.038} \\approx 0.105.$$ So hold about 10.5% in A and 89.5% in B.</p><p>Portfolio variance: \\(0.105^2(0.04) + 0.895^2(0.01) + 2(0.105)(0.895)(0.006) \\approx 0.00958\\), giving a volatility of about <strong>9.79%</strong> — below the 10% you would have holding only the safer asset B. Adding a small slice of an asset twice as volatile <em>reduced</em> total risk, because the correlation is low. That is the whole point of the covariance term.</p>",
  assumptions: [
    "Investors care only about the mean and variance of returns — exact if returns are elliptically distributed (e.g. multivariate normal) or utility is quadratic.",
    "Expected returns and the covariance matrix are known, not estimated.",
    "A single investment period, with no rebalancing or intermediate consumption.",
    "Frictionless markets: no transaction costs or taxes, and short-selling allowed unless explicitly constrained.",
    "The covariance matrix is invertible (positive definite)."
  ],
  limitations: [
    "Estimation error dominates in practice, especially in expected returns — the optimiser acts as an 'error maximiser', loading on assets whose returns are overestimated.",
    "The inverse covariance matrix is unstable when assets are highly correlated or when the number of assets is large relative to the sample, producing extreme long–short weights.",
    "Variance treats upside and downside symmetrically and ignores tail risk and higher moments.",
    "The one-period framing ignores transaction costs of rebalancing and time-varying opportunity sets.",
    "Unconstrained solutions are often uninvestable; practitioners need constraints, shrinkage or Black–Litterman-style blending to get sensible weights."
  ],
  natural: "<p>Portfolio optimisation is about choosing how much of each asset to hold, and the founding insight — Markowitz's — is that risk lives in the covariances, not just in each asset's own volatility. If two assets don't move together, a blend of them is calmer than either one alone, so diversification is something you can actually compute rather than a slogan.</p><p>Mechanically, you minimise portfolio variance subject to hitting a target return and your weights summing to one. It's a Lagrangian problem, and the solution always involves the inverse of the covariance matrix — every efficient portfolio turns out to be a mix of two basic funds, and with a risk-free asset the best risky bundle is the tangency portfolio that maximises the Sharpe ratio.</p><p>The honest caveat is that the elegant closed form hides the real difficulty: you have to estimate the inputs. Expected returns are extremely noisy, and the optimiser systematically over-bets on whatever you've overestimated. So in practice people constrain the weights, shrink the covariance matrix, or drop expected returns entirely and run minimum variance. I'd say the maths is the entry ticket; knowing why the raw answer fails out of sample is the actual skill.</p>",
  followUps: [
    { q: "Why do optimised portfolios so often disappoint out of sample?",
      a: "Because the optimiser treats estimated inputs as truth. Sample means of returns are extremely noisy — a few decades of data still gives wide standard errors — and the optimiser tilts hardest towards assets whose returns happen to be overestimated and whose risks happen to be underestimated. So the in-sample frontier is biased upwards almost by construction. Standard fixes: shrink the covariance matrix (Ledoit–Wolf style), impose weight constraints, blend statistical estimates with equilibrium views (Black–Litterman), or abandon expected returns and hold the minimum-variance or equal-weight portfolio, which are embarrassingly hard to beat out of sample." },
    { q: "What goes wrong when two assets are almost perfectly correlated?",
      a: "The covariance matrix becomes nearly singular, so its inverse — which sits inside every mean–variance formula — has enormous entries. The optimiser sees an apparent near-arbitrage: go massively long the one with the slightly better estimated return and massively short the other. Those offsetting positions are exquisitely sensitive to the inputs; a tiny re-estimate flips them. It is exactly the ill-conditioning problem from linear algebra, and the cure is the same: regularise, for instance by adding a ridge term to the covariance matrix or capping the weights." },
    { q: "When would you prefer minimum variance over full mean–variance?",
      a: "When I don't trust my return forecasts, which is most of the time. Covariances are much easier to estimate than means — risk estimates improve as you sample more frequently, while the precision of a mean estimate depends essentially on the total time span, which is fixed. Minimum variance only needs the covariance matrix, so it discards the noisiest input. Empirically, minimum-variance portfolios have been very competitive with optimised ones, which tells you how little reliable information sample means carry." },
    { q: "What do real-world constraints like no-short-selling actually do to the solution?",
      a: "They turn the closed-form problem into a quadratic programme, but the more interesting effect is statistical: constraints act like implicit shrinkage. Jagannathan and Ma showed that imposing no-short-sale constraints is equivalent to shrinking the extreme entries of the estimated covariance matrix — you're capping exactly the positions most likely to be driven by estimation error. That's why constrained portfolios often beat unconstrained ones out of sample even though they're 'worse' in sample by construction." }
  ],
  mistakes: [
    "Presenting the closed-form solution as the finished story — interviewers usually want you to volunteer that estimation error is the real problem.",
    "Saying diversification eliminates risk; it eliminates only the idiosyncratic part, and only to the extent correlations are below one.",
    "Confusing the global minimum-variance portfolio with the tangency (maximum-Sharpe) portfolio.",
    "Claiming mean–variance analysis requires normal returns — normality is sufficient, not necessary; quadratic utility or elliptical distributions also justify it.",
    "Dropping the budget constraint \\(w^{\\top}\\mathbf{1}=1\\) when setting up the Lagrangian, which makes the first-order conditions unsolvable for the multipliers."
  ]
});

EFDS.interviewCards.push({
  id: "capm",
  title: "The CAPM",
  subjects: ["finance"],
  required: [{ topic: "statistics", level: 3 }, { topic: "probability", level: 3 }],
  planTopic: "statistics",
  tenSecond: "The CAPM says an asset's expected excess return is proportional to its beta — the market only pays you for risk you cannot diversify away.",
  plain: "<p>The Capital Asset Pricing Model starts from a fairness argument: if a risk can be diversified away for free, nobody should be paid for bearing it. When every investor holds a well-diversified portfolio, the only risk that survives is comovement with the market as a whole. So the reward for holding an asset should depend on one number: how much that asset moves when the market moves. That number is beta.</p><p>The model's prediction is a straight line — the security market line: expected return equals the risk-free rate plus beta times the market risk premium. An asset with beta 2 amplifies market moves and should earn twice the premium; an asset with beta 0 carries no market risk and should earn only the risk-free rate, however wildly it swings on its own.</p><p>Even though the CAPM fits the data poorly, it gave finance its most durable vocabulary: beta for the risk you are paid for, alpha for return beyond it. Every factor model since is an elaboration of this one idea.</p>",
  technical: "<p>The pricing equation: $$\\mathbb{E}[r_i] = r_f + \\beta_i\\,(\\mathbb{E}[r_m] - r_f), \\qquad \\beta_i = \\frac{\\operatorname{Cov}(r_i, r_m)}{\\operatorname{Var}(r_m)}.$$ Beta is exactly the slope coefficient from regressing the asset's excess returns on the market's excess returns — which is why estimating it is a statistics problem, with all the usual issues of sampling error and parameter drift.</p><p>Derivation sketch: if all investors are mean–variance optimisers with identical beliefs and can borrow and lend at \\(r_f\\), each holds the same tangency portfolio of risky assets. Market clearing forces that tangency portfolio to be the market portfolio itself. The first-order conditions of the tangency problem then deliver the linear relation between each asset's expected excess return and its covariance with the market. Deviations from the line, \\(\\alpha_i = \\mathbb{E}[r_i] - r_f - \\beta_i(\\mathbb{E}[r_m] - r_f)\\), should all be zero under the model — which is what empirical tests examine.</p>",
  example: "<p>Suppose monthly data give \\(\\operatorname{Cov}(r_i, r_m) = 0.0036\\) and \\(\\operatorname{Var}(r_m) = 0.0025\\) (market volatility 5% per month). Then $$\\beta_i = \\frac{0.0036}{0.0025} = 1.44.$$</p><p>With an annual risk-free rate of 2% and an expected market return of 7%, the market risk premium is 5%, and the CAPM's required return is $$\\mathbb{E}[r_i] = 2\\% + 1.44 \\times 5\\% = 2\\% + 7.2\\% = 9.2\\%.$$</p><p>If the asset actually returned 11% over the year, its CAPM alpha is \\(11\\% - 9.2\\% = 1.8\\) percentage points: return the model cannot attribute to market exposure. Whether that is skill or noise is a statistical question about the standard error of alpha, not an arithmetic one.</p>",
  assumptions: [
    "All investors are single-period mean–variance optimisers with identical (homogeneous) expectations about returns and covariances.",
    "Everyone can borrow and lend unlimited amounts at the same risk-free rate.",
    "Frictionless markets: no transaction costs or taxes, all assets tradable and perfectly divisible.",
    "The market portfolio — the value-weighted portfolio of all risky assets — is observable and investable.",
    "Return distributions are fully described by means and covariances (e.g. jointly normal returns)."
  ],
  limitations: [
    "Empirically the security market line is too flat: low-beta assets earn more, and high-beta assets less, than the model predicts.",
    "The Roll critique: the true market portfolio (including human capital, property, private assets) is unobservable, so any test using an index proxy is really a test of that proxy's efficiency.",
    "Anomalies — size, value, momentum, profitability — earn returns beta cannot explain, which motivated multi-factor models.",
    "Beta is not stable: it drifts over time and depends on the estimation window and data frequency.",
    "A single-period model, silent on how risk premia vary over the business cycle."
  ],
  natural: "<p>The CAPM answers the question: what return should an asset earn in equilibrium? Its logic is that diversifiable risk shouldn't be rewarded — if I can wash a risk out by holding fifty stocks instead of one, no one needs to pay me for it. What can't be washed out is comovement with the whole market, and beta measures exactly that: it's literally the regression slope of the asset's excess returns on the market's.</p><p>So the model says expected return is the risk-free rate plus beta times the market risk premium. An asset that's volatile but uncorrelated with the market should, under the CAPM, earn only the risk-free rate — all that noise is diversifiable.</p><p>Now, I'd want to be upfront that it fails empirically: the risk–return line is too flat, and things like value and momentum earn returns beta can't explain. There's also the Roll critique — we can't observe the true market portfolio, so the model isn't cleanly testable. But it survives because it gave us the alpha–beta decomposition, which is still how the industry talks: beta is exposure you can buy cheaply; alpha is what you're actually paid to find. Every factor model since is really the CAPM with more betas.</p>",
  followUps: [
    { q: "How would you estimate beta, and what can go wrong?",
      a: "Regress the asset's excess returns on the market's excess returns — typically something like five years of monthly data or two years of weekly. The slope is beta. Things that go wrong: beta drifts, so a long window averages over regimes while a short one is noisy; illiquid stocks trade stale prices, which biases beta towards zero because today's index move shows up in tomorrow's stock price — Dimson's adjustment adds lagged market terms to fix that; and single extreme observations can move the estimate a lot. Practitioners often shrink estimated betas towards one — Vasicek or Blume adjustments — because extreme sample betas are usually partly estimation error, and shrinkage predicts future betas better." },
    { q: "If the CAPM is rejected empirically, why does anyone still use it?",
      a: "Because its vocabulary and structure are more useful than its point predictions. The alpha–beta decomposition is how performance is evaluated everywhere: beta is cheap, replicable exposure, alpha is the scarce thing you pay managers for. Corporate finance still uses CAPM-style costs of capital because it's transparent and hard to game. And the multi-factor models that fit better — Fama–French and successors — are structurally the same idea, expected return as a sum of exposures times premia; they extend the CAPM rather than replace its logic. It's the wrong model that taught everyone the right language." },
    { q: "Can you explain the Roll critique?",
      a: "The CAPM's market portfolio is the value-weighted bundle of all risky wealth — equities, bonds, property, human capital, private businesses. What we test with is an equity index, which is a small slice. Roll's point is that the CAPM equation is mathematically equivalent to the statement that the market portfolio is mean–variance efficient. So when we test the CAPM against, say, the S&P 500, we're actually testing whether the S&P 500 is efficient — rejection could mean the model is wrong or that our proxy is bad, and we can't tell which. In that strict sense the CAPM has never been tested and can't be." },
    { q: "What is the low-beta anomaly, and why might it exist?",
      a: "Empirically, low-beta stocks earn higher risk-adjusted returns than the CAPM says and high-beta stocks lower — the security market line is too flat. The leading explanation is leverage constraints: the CAPM assumes I can lever the tangency portfolio freely, but many investors can't or won't use leverage, so if they want higher returns they buy high-beta stocks instead, overpricing them. Frazzini and Pedersen's betting-against-beta strategy — long low-beta levered up, short high-beta — is the tradable expression of this, and its historical profitability is direct evidence against the frictionless-borrowing assumption rather than against investor rationality." }
  ],
  mistakes: [
    "Saying beta measures an asset's risk — it measures only systematic comovement; a high-volatility asset can have a beta near zero.",
    "Writing the SML with the market's total return instead of its excess return: the premium multiplies \\((\\mathbb{E}[r_m]-r_f)\\), not \\(\\mathbb{E}[r_m]\\).",
    "Confusing the security market line (expected return vs beta, all assets) with the capital market line (expected return vs total volatility, efficient portfolios only).",
    "Stating flatly that the CAPM has been 'proven false' without mentioning the Roll critique's caveat about what tests can actually reject.",
    "Treating an estimated beta as a known constant rather than a noisy, time-varying regression coefficient."
  ]
});

EFDS.interviewCards.push({
  id: "option-pricing",
  title: "Option pricing (binomial to Black–Scholes)",
  subjects: ["quant-finance"],
  required: [{ topic: "probability", level: 4 }],
  planTopic: "probability",
  tenSecond: "Option pricing works by replication: if a portfolio of stock and cash can be made to match the option's payoff in every state, no-arbitrage forces the option's price to equal the cost of that portfolio — the real-world odds never enter.",
  plain: "<p>The deep idea in option pricing is that you never need to forecast the stock. If you can build a portfolio of shares and borrowing that pays exactly what the option pays in every possible outcome, then the option must cost what that portfolio costs — otherwise you could sell the dear one, buy the cheap one, and lock in free money. The price comes from hedging, not from prediction.</p><p>The binomial model makes this concrete in the smallest possible world: one period, the stock either rises or falls. Two outcomes, two instruments (stock and cash), so you can solve exactly for the replicating mix. The bookkeeping trick that emerges is risk-neutral pricing: there is an artificial probability under which the price is a discounted expected payoff. It is a computational device, not a belief about the world.</p><p>Chop time into more and more binomial steps and the price converges to the Black–Scholes formula — the continuous-time limit where you rebalance the hedge constantly. Same replication logic, taken to its limit.</p>",
  technical: "<p>One-period binomial: stock \\(S_0\\) moves to \\(uS_0\\) or \\(dS_0\\); gross risk-free rate \\(1+r\\) with \\(d < 1+r < u\\) (else there is an arbitrage before we start). The replicating portfolio for a claim paying \\(C_u, C_d\\) holds \\(\\Delta = \\frac{C_u - C_d}{S_0(u-d)}\\) shares. Matching payoffs and discounting gives $$C = \\frac{q\\,C_u + (1-q)\\,C_d}{1+r}, \\qquad q = \\frac{(1+r) - d}{u - d},$$ where \\(q\\) is the risk-neutral probability — the unique weight that makes the stock earn the risk-free rate on average. The real-world probability \\(p\\) appears nowhere.</p><p>Black–Scholes is the limit of \\(n\\) such steps (with \\(u = e^{\\sigma\\sqrt{\\Delta t}}\\)) as \\(n \\to \\infty\\), assuming the stock follows geometric Brownian motion with constant volatility \\(\\sigma\\) and continuous frictionless rebalancing. For a European call: $$C = S_0 N(d_1) - K e^{-rT} N(d_2), \\qquad d_1 = \\frac{\\ln(S_0/K) + (r + \\sigma^2/2)T}{\\sigma\\sqrt{T}}, \\quad d_2 = d_1 - \\sigma\\sqrt{T}.$$ \\(N(d_1)\\) is the hedge ratio (delta); \\(N(d_2)\\) is the risk-neutral probability of finishing in the money.</p>",
  example: "<p>One period. \\(S_0 = 100\\), up factor \\(u = 1.2\\), down factor \\(d = 0.8\\), risk-free rate 2%, strike \\(K = 100\\). Call payoffs: \\(C_u = 120 - 100 = 20\\), \\(C_d = 0\\).</p><p>Risk-neutral probability: $$q = \\frac{1.02 - 0.8}{1.2 - 0.8} = \\frac{0.22}{0.40} = 0.55.$$ Price: $$C = \\frac{0.55 \\times 20 + 0.45 \\times 0}{1.02} = \\frac{11}{1.02} \\approx 10.78.$$</p><p>Check by replication: \\(\\Delta = \\frac{20 - 0}{120 - 80} = 0.5\\) shares. Borrow \\(B\\) so the down-state payoff is zero: \\(0.5 \\times 80 - 1.02B = 0 \\Rightarrow B \\approx 39.22\\). Up state: \\(0.5 \\times 120 - 40 = 20\\). Both payoffs match the call, and the portfolio costs \\(0.5 \\times 100 - 39.22 = 10.78\\) — identical to the risk-neutral answer, as it must be. Notice no real-world probability of the up-move was ever used.</p>",
  assumptions: [
    "No arbitrage, and in the binomial setting \\(d < 1+r < u\\).",
    "Frictionless trading: no transaction costs, no bid–ask spread, unlimited short-selling, borrowing and lending at one rate.",
    "For Black–Scholes: the stock follows geometric Brownian motion with constant volatility and no jumps, and the hedge is rebalanced continuously.",
    "Constant risk-free rate; no dividends (or dividends handled by a known adjustment).",
    "European exercise for the closed-form formula."
  ],
  limitations: [
    "Volatility is not constant: implied volatility varies with strike and maturity (the smile/skew), which is the market telling you the model is misspecified.",
    "Jumps break the replication argument — a discrete gap cannot be hedged by continuous trading in the stock alone, so the market is incomplete.",
    "Real hedging is discrete and costly, so replication is approximate and hedging error accumulates.",
    "Volatility is the one unobservable input, so in practice Black–Scholes is used in reverse — as a quoting convention mapping prices to implied vols.",
    "The closed form covers European options; American early exercise and path-dependent payoffs need lattice or numerical methods."
  ],
  natural: "<p>The way I'd explain option pricing is that it's built on replication, not forecasting. Take the simplest case: a stock at 100 that can go to 120 or 80, and a call struck at 100. I can combine half a share with some borrowing so that my little portfolio pays exactly 20 if the stock rises and exactly 0 if it falls — the same as the call in both states. Since they agree in every state of the world, no-arbitrage says the call must cost what the portfolio costs, about 10.78 in that example.</p><p>The striking thing is that the actual probability of the stock going up never appeared. Whether the up-move has a 90% chance or a 10% chance, the hedge works either way, so the price is pinned down regardless. What does appear is a synthetic 'risk-neutral' probability — a bookkeeping weight under which every asset earns the risk-free rate. It's a device for computing, not a claim that anyone is risk-neutral.</p><p>Black–Scholes is this same argument taken to the limit: slice time infinitely finely, rebalance the hedge continuously, and the binomial price converges to the closed-form formula. In practice the model is imperfect — the volatility smile tells you that — so traders mostly use it backwards, as a language for quoting prices in implied vol.</p>",
  followUps: [
    { q: "Why doesn't the real-world probability of the stock rising affect the option price?",
      a: "Because the replication argument works state by state: the hedge portfolio matches the option's payoff whether the stock goes up or down, so the probabilities of those states are irrelevant to the no-arbitrage comparison. The subtler point is that the real-world probabilities aren't ignored — they're already impounded in today's stock price, which is an input. If investors became more optimistic, the stock price would rise and the option price would move with it through the formula. Preferences and beliefs enter through \\(S_0\\); given \\(S_0\\), the option is priced relative to the stock, and relative pricing needs no probabilities." },
    { q: "What is implied volatility, and why is there a smile?",
      a: "Implied volatility is the value of sigma that makes the Black–Scholes formula reproduce the observed market price — you invert the formula. If Black–Scholes were literally true, every strike and maturity on the same underlying would give the same implied vol. Instead you see a smile or skew: out-of-the-money puts on equity indices trade at higher implied vols than at-the-money options. That's the market pricing what the model omits — fat tails, jump risk, and the demand for crash protection — into the only free parameter available. Since the 1987 crash the equity skew has been a permanent feature. Traders respond by treating Black–Scholes as a quoting convention: they trade the smile itself rather than believing constant vol." },
    { q: "How does pricing change for American options?",
      a: "You need to allow early exercise, which the binomial lattice handles naturally: work backwards from expiry, and at each node take the maximum of continuation value and immediate exercise value. There's no closed form in general. One classic result worth knowing: an American call on a non-dividend-paying stock is never optimally exercised early — before expiry the call is always worth more alive than its intrinsic value, because exercising forfeits the time value and pays the strike sooner than necessary — so it's priced as European. That logic fails for puts, and for calls when a dividend makes holding the stock attractive, so those genuinely carry an early-exercise premium." },
    { q: "What happens to your delta hedge if the stock jumps?",
      a: "Delta hedging is a local, first-order hedge — it's built for infinitesimal moves. A jump takes the stock a finite distance, and if I'm short options (short gamma), the option's convex payoff moves against me faster than my linear stock position can compensate; the loss is roughly one half of gamma times the jump size squared. Crucially, I can't fix this by rebalancing faster, because the jump crosses that distance instantly. With jumps the market is incomplete: the option is no longer perfectly replicable with stock and cash, and you need other options to hedge the gap risk. That's a large part of why option desks manage gamma and vega, not just delta." }
  ],
  mistakes: [
    "Pricing the option as the real-world expected payoff discounted at a 'risky' rate — the entire point of the replication argument is that this is unnecessary and wrong.",
    "Saying 'risk-neutral pricing assumes investors are risk-neutral' — it is a change of measure for computation; risk aversion lives in the observed stock price.",
    "Forgetting the no-arbitrage condition \\(d < 1+r < u\\), without which the risk-neutral 'probability' falls outside \\([0,1]\\).",
    "Sign slips in the formula: \\(d_2 = d_1 - \\sigma\\sqrt{T}\\), not plus.",
    "Claiming Black–Scholes assumes normally distributed prices — it assumes normal log-returns, hence lognormal prices, which cannot go negative."
  ]
});

EFDS.interviewCards.push({
  id: "overfitting",
  title: "Overfitting",
  subjects: ["machine-learning"],
  required: [{ topic: "statistics", level: 3 }, { topic: "data-analysis", level: 2 }],
  planTopic: "data-analysis",
  tenSecond: "Overfitting is when a model learns the noise in its training data rather than the signal, so it looks brilliant in-sample and fails on data it has not seen.",
  plain: "<p>Every dataset is signal plus noise. A model that is flexible enough will happily fit both — and the noise part, by definition, will not repeat. The result is a model that scores superbly on the data it was trained on and disappoints on anything new. It is the difference between memorising past exam papers and understanding the subject: perfect recall of old questions, helpless on a fresh one.</p><p>The standard defence is to judge models only on data they have never seen: hold out a test set, or rotate held-out folds through the data with cross-validation. The training error always improves as you add flexibility; the held-out error falls and then turns back up, and that turning point is where fitting becomes overfitting.</p><p>Finance is the worst environment for this, because the signal-to-noise ratio in returns is tiny and the temptation to keep trying ideas until one 'works' is enormous. A backtest that was selected as the best of many attempts is itself an overfit — the selection did the overfitting even if each individual model was honest.</p>",
  technical: "<p>For squared loss, the expected prediction error at a point decomposes as $$\\mathbb{E}\\big[(y - \\hat{f}(x))^2\\big] = \\underbrace{\\big(\\mathbb{E}[\\hat{f}(x)] - f(x)\\big)^2}_{\\text{bias}^2} + \\underbrace{\\operatorname{Var}\\big(\\hat{f}(x)\\big)}_{\\text{variance}} + \\sigma^2_{\\varepsilon}.$$ Raising model complexity lowers bias but raises variance — the model's output swings with the particular noise draw it was trained on. Overfitting is the regime where the variance term dominates.</p><p>Detection and control: train/validation/test splits (fit on train, tune on validation, report once on test), \\(k\\)-fold cross-validation for smaller samples, and complexity penalties — regularisation, early stopping, pruning. For strategy research the equivalent pathology is multiple testing: run \\(n\\) independent tests of true nulls at size \\(\\alpha\\) and the probability of at least one false discovery is \\(1 - (1-\\alpha)^n\\), which grows towards certainty. Corrections include Bonferroni-type adjustments and the deflated Sharpe ratio, which benchmarks an observed Sharpe against the distribution of the best of \\(n\\) tries.</p>",
  example: "<p>Suppose a researcher backtests 20 strategy variants, all of which are genuinely worthless — each has a 5% chance of clearing the usual significance bar (\\(|t| > 2\\)) by luck alone. The probability that at least one variant looks 'significant' is $$1 - (1 - 0.05)^{20} = 1 - 0.95^{20} = 1 - 0.3585 \\approx 0.642.$$</p><p>So there is roughly a <strong>64%</strong> chance the research process produces a 'discovery' from pure noise. With 100 variants the probability is \\(1 - 0.95^{100} \\approx 0.994\\) — a false discovery is near-certain. The individual test was never broken; the search across tests was. This is why the honest unit of evaluation is the whole research process, including everything that was tried and discarded, not the single best backtest that survived.</p>",
  assumptions: [
    "Held-out evaluation assumes the test data are genuinely unseen — untouched by any modelling, tuning or feature-selection decision.",
    "Standard cross-validation assumes observations are independent and identically distributed, so folds do not leak information into each other.",
    "The train and test data are drawn from the same distribution as deployment — model selection targets the environment the model will face.",
    "The multiple-testing arithmetic above assumes independent tests; correlated strategy variants change the exact numbers though not the qualitative conclusion."
  ],
  limitations: [
    "With time series, i.i.d.-based cross-validation is invalid: serial correlation and overlapping observations leak future information across folds, so walk-forward or purged cross-validation is needed.",
    "A test set is spent the first time it influences a decision — repeated peeking turns it into a validation set and its error estimate becomes optimistic.",
    "No statistical correction can account for trials that were run and never recorded — researcher degrees of freedom are partly unobservable.",
    "Regularisation and validation reduce overfitting but cannot certify a model as not overfit; the guarantee is probabilistic at best.",
    "In non-stationary environments a model can validate cleanly and still fail because the world changed — that failure is distinct from overfitting but often confused with it."
  ],
  natural: "<p>Overfitting is what happens when a model fits the noise in its training data instead of the underlying pattern. Any dataset is signal plus noise, and a sufficiently flexible model can't tell them apart — it will drive training error to zero fitting quirks that will never recur. So you get a model that looks superb in-sample and falls over on new data. The clean way to think about it is the bias–variance trade-off: complexity buys lower bias at the price of higher variance, and overfitting is when variance wins.</p><p>The defences are standard — hold out data the model never touches, cross-validate, regularise, and stop tuning before the validation error turns back up.</p><p>But the version I think matters most in finance is subtler: you can overfit through selection without any single model being overfit. If I test twenty worthless strategies at the 5% level, there's about a 64% chance at least one looks significant by luck. The best backtest of many attempts is biased upwards by construction. So my rule is that the unit of honesty is the research process, not the model — count your trials, keep a genuinely untouched out-of-sample period, and be suspicious of anything discovered without an economic reason to exist.</p>",
  followUps: [
    { q: "How does overfitting show up specifically in backtesting?",
      a: "Mostly through selection rather than through any single model. A researcher tries many signals, parameter sets and universes, and reports the best backtest — but the maximum of many noisy Sharpe ratios is biased upwards even when every strategy is worthless, so the reported number is inflated by the search itself. Defences: fix an economic hypothesis before touching data; count every trial honestly, including abandoned ones; use something like the deflated Sharpe ratio, which asks whether the best result beats what the luckiest of \\(n\\) tries would produce; keep a final out-of-sample period that is used exactly once; and treat sensitivity to small parameter changes as a red flag, because real effects tend to be robust to them." },
    { q: "Why is ordinary k-fold cross-validation dangerous with financial time series?",
      a: "Because it assumes the folds are independent, and financial data are serially dependent. Random folds put observations from the future into the training set of models tested on the past, and autocorrelation plus overlapping label windows leak information across the fold boundary — a return labelled over the next month shares days with its neighbours. Both effects make validation scores optimistic, sometimes wildly so. The fixes are walk-forward validation, which only ever trains on data preceding the test window, and purged cross-validation, which deletes training observations whose label windows overlap the test set, plus an embargo period after it. The honest score is usually lower — that's the point." },
    { q: "Does more flexibility always mean more overfitting?",
      a: "Not automatically — what matters is effective complexity relative to the information in the data, not raw parameter count. A heavily regularised large model can generalise better than a small unregularised one, and modern deep learning shows regimes — double descent — where enormous models generalise well past the classical turning point. So I'd phrase the classical U-curve as the default intuition, with regularisation shifting where the turn happens. That said, in financial prediction the signal-to-noise ratio is so low that the data rarely support much effective complexity: simple, heavily regularised models usually win, and a complex model outperforming in-sample is more often a warning than an achievement." },
    { q: "Your strategy backtests well. How would you convince me it isn't overfit?",
      a: "I'd argue on several fronts, none individually decisive. First, economic rationale: the effect should have a reason to exist — a risk premium, a behavioural bias, a structural flow — stated before the data mining, because a mechanism constrains the hypothesis space. Second, an honest accounting of trials: how many variants were run, with performance adjusted for that multiplicity. Third, robustness: results should survive perturbing parameters, subperiods, and related universes; fragility to any of these suggests a fitted artefact. Fourth, a truly untouched holdout evaluated once, ideally followed by paper trading, which is the only test data can't contaminate. And I'd volunteer the failure cases myself — a researcher who only shows the good news is running a selection process, which is the disease we're testing for." }
  ],
  mistakes: [
    "Defining overfitting as 'too many parameters' — it is about complexity relative to the information in the data; a two-parameter model can overfit ten points.",
    "Treating a good test-set score as proof against overfitting when the test set was consulted repeatedly during development.",
    "Applying vanilla cross-validation to time series and presenting the score as out-of-sample.",
    "Quoting an in-sample or best-of-many Sharpe ratio without disclosing how many variants were tried.",
    "Saying regularisation 'fixes' overfitting — it trades bias for variance and shifts the problem to choosing the penalty honestly."
  ]
});

EFDS.interviewCards.push({
  id: "stationarity",
  title: "Stationarity",
  subjects: ["econometrics"],
  required: [{ topic: "statistics", level: 3 }],
  planTopic: "statistics",
  tenSecond: "A time series is stationary when its statistical properties do not drift over time — and without that, averaging over history tells you nothing reliable about the future.",
  plain: "<p>Almost everything we do with a time series involves averaging over its past: estimating a mean return, a volatility, a correlation. Those averages only mean something if the quantity being averaged is stable — if the process that generated 2010's data is statistically the same one generating today's. That stability is stationarity. Without it, a sample average is a summary of a moving target.</p><p>The workhorse version is weak stationarity: the mean and variance are constant, and the covariance between two observations depends only on how far apart they are, not on the calendar date. The canonical contrast is prices versus returns: a price series wanders with no fixed level — where it is today depends on its whole accumulated history — while returns fluctuate around a stable level. That is why nearly all modelling is done on returns.</p><p>The danger of ignoring this is concrete: regress one trending series on another, unrelated, trending series and you will get a large R-squared and a huge t-statistic — the spurious regression problem. Stationarity checks are what stand between you and confidently discovering patterns that do not exist.</p>",
  technical: "<p>Weak (covariance) stationarity: \\(\\mathbb{E}[y_t] = \\mu\\) and \\(\\operatorname{Var}(y_t) = \\sigma_y^2\\) are finite and constant, and \\(\\operatorname{Cov}(y_t, y_{t-k})\\) depends only on the lag \\(k\\). Strict stationarity requires the entire joint distribution to be time-invariant.</p><p>The AR(1) process \\(y_t = \\phi\\,y_{t-1} + \\varepsilon_t\\) with \\(\\operatorname{Var}(\\varepsilon_t)=\\sigma^2\\) is stationary iff \\(|\\phi| < 1\\), with unconditional variance \\(\\sigma^2/(1-\\phi^2)\\); shocks decay geometrically, with half-life \\(\\ln 0.5 / \\ln \\phi\\). At \\(\\phi = 1\\) it becomes the random walk \\(y_t = y_0 + \\sum_{s\\le t}\\varepsilon_s\\): a unit root. Then \\(\\operatorname{Var}(y_t) = t\\sigma^2\\) grows without bound and shocks are permanent. The Dickey–Fuller idea tests \\(H_0: \\phi = 1\\) by regressing \\(\\Delta y_t\\) on \\(y_{t-1}\\) (plus lagged differences, in the augmented version) — under the null the t-statistic follows a non-standard distribution, so special critical values apply. An integrated series is made stationary by differencing; if several integrated series share a stationary linear combination they are cointegrated, and that combination — not the levels regression — is the valid object to model.</p>",
  example: "<p>Take an AR(1) with \\(\\phi = 0.8\\) and shock variance \\(\\sigma^2 = 1\\).</p><p>Unconditional variance: $$\\frac{\\sigma^2}{1 - \\phi^2} = \\frac{1}{1 - 0.64} = \\frac{1}{0.36} \\approx 2.78,$$ so the process fluctuates around zero with standard deviation \\(\\sqrt{2.78} \\approx 1.67\\), forever. A shock's influence decays as \\(0.8^k\\): after 3 periods \\(0.8^3 = 0.512\\) of it survives, after 4 periods \\(0.4096\\) — the half-life is \\(\\ln 0.5/\\ln 0.8 \\approx 3.1\\) periods.</p><p>Now set \\(\\phi = 1\\) (random walk) with the same shocks. The variance after \\(t\\) steps is \\(t\\sigma^2\\): by \\(t = 100\\) it is 100, a standard deviation of 10, and still growing — there is no level to revert to and no unconditional distribution at all. A sample mean of this series converges to nothing. The two processes differ by 0.2 in one parameter; statistically they live in different worlds.</p>",
  assumptions: [
    "Unit-root tests assume the deterministic part (constant, trend) is correctly specified — including or omitting a trend changes both the test and its critical values.",
    "The augmented Dickey–Fuller regression assumes enough lags to whiten the residuals, but not so many that power collapses.",
    "No structural breaks in the sample — a stationary process with a one-off break in mean imitates a unit root.",
    "The linear AR framework itself: threshold effects or other nonlinear dynamics can masquerade as unit roots in linear tests."
  ],
  limitations: [
    "Unit-root tests have low power against near-integrated alternatives: distinguishing \\(\\phi = 0.98\\) from \\(\\phi = 1\\) needs far more data than we usually have, yet the two imply very different long-run behaviour.",
    "Failing to reject a unit root is not evidence of a unit root — it may reflect a short sample.",
    "Stationarity is a property of a model, not something a finite sample can prove about the world; regimes shift and relationships decay, especially in markets.",
    "Differencing achieves stationarity at the cost of discarding all information about long-run levels — cointegration analysis exists precisely to recover it.",
    "Weak stationarity permits conditional heteroskedasticity, so 'stationary' does not license treating returns as i.i.d."
  ],
  natural: "<p>Stationarity is the assumption that the statistical character of a series — its mean, its variance, how it correlates with its own past — doesn't change over time. It matters because essentially everything in time-series work is an average over history, and averaging is only informative if you're averaging draws from the same distribution. If the process drifts, your sample mean is a summary of a moving target.</p><p>The textbook contrast is prices versus returns. A price is close to a random walk: shocks are permanent, the variance grows without bound, there's no level it returns to. Returns, by contrast, fluctuate around a stable level, which is why we model returns and not prices. And the classic trap is spurious regression — regress one trending series on another and you'll get an impressive R-squared and t-statistics that mean nothing, because the standard theory assumed stationarity you don't have.</p><p>In practice I'd check with a Dickey–Fuller-type test, but hold it lightly: those tests have low power near the unit root, so 'can't reject' isn't 'proved'. And I'd flag that in finance the deeper issue is that stationarity is always an approximation — regimes change, relationships decay — so the real question is whether the series is stable enough, over your horizon, for your estimates to transfer.</p>",
  followUps: [
    { q: "Prices or returns — which do you model, and why?",
      a: "Returns, almost always. Prices are integrated — close to a random walk — so they have no stable mean or variance for an estimator to converge to, and regressions in price levels produce the spurious-regression pathology: two unrelated trending series will show high R-squared and enormous t-statistics, as Granger and Newbold demonstrated, because the usual distribution theory assumed stationarity. Returns are approximately weakly stationary, so standard inference has a chance. The one important exception is when price levels are cointegrated — sharing a common stochastic trend — in which case the levels relationship is exactly the interesting object, and you model the stationary spread or an error-correction model rather than differencing everything away." },
    { q: "What is cointegration, and why do quants care about it?",
      a: "Cointegration is when two or more individually non-stationary series have a linear combination that is stationary — they each wander, but they wander together, tied by some economic linkage: two share classes of one company, a stock and its index future, related commodities. The stationary spread mean-reverts, which is directly tradable: that's the statistical foundation of pairs trading — short the spread when wide, long when narrow. Engle and Granger's two-step method estimates the levels relationship, then tests the residual for stationarity, and the error-correction representation tells you how fast deviations close. The practical risk is that cointegration estimated from history is a hypothesis about a mechanism, and if the mechanism breaks the spread stops reverting while your position assumes it will." },
    { q: "How does the augmented Dickey–Fuller test work, and what are its weaknesses?",
      a: "You regress the differenced series on its own lagged level, plus lagged differences to soak up serial correlation, and test whether the coefficient on the lagged level is negative — under the unit-root null it's zero, and crucially the t-statistic doesn't follow the usual distribution, so you use Dickey–Fuller critical values. Weaknesses: power is poor against near-integrated alternatives, so with realistic samples you frequently can't distinguish slow mean reversion from a true unit root — and non-rejection gets misread as proof of a unit root, which it isn't; the null is merely unrejected. Results are also sensitive to lag choice and to the trend specification, and a structural break in an otherwise stationary series biases the test towards finding a unit root, which is Perron's classic point." },
    { q: "Is weak stationarity enough for practical work in finance?",
      a: "For anything built on second moments — linear regression, ARMA models, standard inference — weak stationarity is the operative requirement, so mostly yes. But it's important not to over-read it: weak stationarity constrains unconditional moments, and returns can satisfy it while being far from i.i.d. The obvious case is volatility clustering — calm and turbulent periods alternate, so the conditional variance moves around even though the unconditional variance is constant. A GARCH process is exactly that: weakly stationary with time-varying conditional volatility. So 'returns are stationary' and 'returns are independent draws' are different claims, and risk management lives in the gap between them — which is why we model conditional volatility at all." }
  ],
  mistakes: [
    "Saying a stationary series is 'constant' or 'flat' — it varies freely; what is constant is its statistical behaviour.",
    "Reading a failure to reject the ADF null as proof of a unit root, rather than as possible low power.",
    "Conflating trend-stationary and difference-stationary processes — one needs detrending, the other differencing, and applying the wrong fix creates artefacts.",
    "Treating weakly stationary returns as i.i.d. — volatility clustering violates independence while leaving weak stationarity intact.",
    "Regressing one price level on another and quoting the R-squared without mentioning spurious regression or cointegration."
  ]
});

EFDS.interviewCards.push({
  id: "regularisation",
  title: "Regularisation",
  subjects: ["machine-learning"],
  required: [{ topic: "linear-algebra", level: 3 }, { topic: "statistics", level: 3 }],
  planTopic: "linear-algebra",
  tenSecond: "Regularisation deliberately biases a model towards smaller coefficients by adding a penalty to the loss — accepting a little bias to buy a large reduction in variance.",
  plain: "<p>An unregularised model has one goal: fit the training data as closely as possible. With noisy data and flexible models, that goal is a trap — the model contorts itself, growing large coefficients to chase fluctuations that will never repeat. Regularisation changes the objective: fit the data well <em>and</em> keep the coefficients small. The strength of the penalty is a dial between the two.</p><p>The two classic penalties behave differently. Ridge (penalising squared coefficients) shrinks everything smoothly towards zero but never exactly to zero — every feature keeps a small say. Lasso (penalising absolute values) can push coefficients exactly to zero, performing variable selection as a by-product. Both trade a little systematic error (bias) for stability (lower variance), and when data are noisy — finance being the extreme case — that trade is usually a bargain.</p><p>There is also a tidy Bayesian reading: regularisation is a prior belief that coefficients are probably small, and the penalty strength says how strongly you believe it before seeing the data.</p>",
  technical: "<p>Ridge regression solves $$\\hat{\\beta}_{\\text{ridge}} = \\arg\\min_{\\beta}\\; \\lVert y - X\\beta \\rVert^2 + \\lambda \\lVert \\beta \\rVert_2^2, \\qquad \\hat{\\beta}_{\\text{ridge}} = (X^{\\top}X + \\lambda I)^{-1} X^{\\top} y.$$ The linear-algebra content is in the closed form: adding \\(\\lambda I\\) raises every eigenvalue of \\(X^{\\top}X\\) by \\(\\lambda\\), which guarantees invertibility even with collinear features and shrinks most aggressively along the directions of smallest eigenvalue — exactly the directions the data pin down least. Lasso replaces the penalty with \\(\\lambda \\lVert \\beta \\rVert_1\\); no closed form, but the corners of the \\(\\ell_1\\) ball produce exact zeros, hence sparsity.</p><p>Bayesian view: ridge is the posterior mode under a Gaussian prior \\(\\beta \\sim \\mathcal{N}(0, \\tau^2 I)\\) with \\(\\lambda = \\sigma^2/\\tau^2\\); lasso corresponds to a Laplace prior. Practicalities: standardise features first, since the penalty compares coefficient magnitudes across features; leave the intercept unpenalised; choose \\(\\lambda\\) by cross-validation, never on the test set. The same mathematics stabilises portfolio optimisation — shrinking a covariance matrix towards a diagonal target before inverting it is ridge logic applied to \\(\\Sigma\\).</p>",
  example: "<p>Single feature, no intercept: \\(x = (1, 2, 3)\\), \\(y = (2, 4, 5)\\). Then \\(\\sum x_i y_i = 2 + 8 + 15 = 25\\) and \\(\\sum x_i^2 = 1 + 4 + 9 = 14\\).</p><p>OLS slope: \\(\\hat{\\beta} = 25/14 \\approx 1.786\\). The ridge estimator is $$\\hat{\\beta}_{\\lambda} = \\frac{\\sum x_i y_i}{\\sum x_i^2 + \\lambda},$$ so \\(\\lambda\\) enters only the denominator: with \\(\\lambda = 2\\), \\(\\hat{\\beta} = 25/16 = 1.5625\\); with \\(\\lambda = 14\\) (equal to \\(\\sum x_i^2\\)), \\(\\hat{\\beta} = 25/28 \\approx 0.893\\) — exactly half the OLS value.</p><p>The training fit worsens by design: the residual sum of squares rises from about 0.357 (OLS) to about 1.055 at \\(\\lambda = 2\\). That is the trade in miniature — sacrificing in-sample fit for an estimator whose value jumps around far less across noisy samples.</p>",
  assumptions: [
    "Features are standardised to comparable scales — otherwise the penalty punishes coefficients according to the arbitrary units of their features.",
    "The penalty strength is tuned on validation data (or by cross-validation), with the test set kept out of the choice.",
    "The intercept is excluded from the penalty, so the model is free to match the mean of the response.",
    "The Bayesian interpretation assumes the corresponding prior (Gaussian for ridge, Laplace for lasso) is an acceptable description of belief about coefficient sizes."
  ],
  limitations: [
    "Regularised coefficients are deliberately biased, so they cannot be read as unbiased estimates of effects — inference on shrunk coefficients needs special care.",
    "With strongly correlated features, lasso's choice of which one to keep is close to arbitrary and unstable across samples; ridge spreads weight instead but zeroes nothing.",
    "A single global penalty treats all coefficients alike, which misfits problems where a few effects are genuinely large and many are tiny.",
    "Regularisation controls model complexity only — it does nothing about leakage, survivorship bias or bad features, and can lend a spuriously stable look to a flawed pipeline.",
    "Performance depends on the penalty strength, which shifts the honesty burden onto the tuning procedure."
  ],
  natural: "<p>Regularisation is how you stop a model from taking its training data too literally. Ordinary least squares has one objective — minimise in-sample error — and with noisy or correlated features it achieves that by growing large, unstable coefficients that fit noise. Regularisation adds a second term to the objective, a penalty on coefficient size, so the model has to justify every unit of complexity with genuine fit. You're accepting a bit of bias to get a big cut in variance, and with noisy data that trade is usually excellent.</p><p>The two standard penalties are ridge, which penalises squared coefficients and shrinks everything smoothly, and lasso, which penalises absolute values and can set coefficients exactly to zero — so it selects variables as it fits. Ridge has a lovely closed form: you add lambda times the identity to X-transpose-X before inverting, which also fixes collinearity, because you're lifting all the eigenvalues away from zero.</p><p>Two things I'd add. There's a Bayesian reading — the penalty is literally a prior that coefficients are small. And the same idea runs through quant finance: shrinking a covariance matrix before inverting it in portfolio optimisation is ridge regression in different clothes. Wherever an inverse of a noisy matrix appears, regularisation is usually the difference between a usable answer and garbage.</p>",
  followUps: [
    { q: "Ridge or lasso — how do you decide?",
      a: "It comes down to what I believe about the true coefficient structure and what the model is for. If I expect many small effects — dense signal, like the drivers of returns — ridge is right, because it keeps everyone in with shrunk weights. If I expect a few genuine drivers among many irrelevant candidates, lasso's sparsity matches the prior and gives an interpretable model. Correlated features are the deciding wrinkle: ridge splits weight across a correlated group, which is stable; lasso picks one member nearly arbitrarily, and the choice can flip between samples. Elastic net mixes both penalties to get sparsity with group stability. If I need to tell a stakeholder which variables matter, that pushes towards lasso — with the caveat that its selection is not a reliable statement about 'true' variables." },
    { q: "Why does the L1 penalty produce exact zeros when L2 doesn't?",
      a: "It's geometric. The penalised problem is equivalent to minimising the loss subject to the coefficients lying inside a constraint region: a sphere for L2, a diamond — a cross-polytope — for L1. The solution sits where the elliptical contours of the loss first touch the region. A sphere is smooth, so that touching point is almost never on a coordinate axis — nothing is exactly zero, everything shrinks. The diamond has corners, and its corners sit exactly on the axes, where some coefficients are zero; because corners protrude, the contours tend to hit them first. Equivalently, the L1 penalty's derivative doesn't vanish near zero — there's a constant force pulling coefficients in, and any coefficient whose marginal usefulness is below that force gets pinned at exactly zero." },
    { q: "What's the Bayesian interpretation of regularisation?",
      a: "Penalised estimation is maximum a posteriori estimation in disguise: the log posterior is log likelihood plus log prior, so maximising it means minimising loss plus a penalty, where the penalty is the negative log prior. A Gaussian prior on the coefficients gives the squared L2 penalty — ridge — with lambda equal to the noise variance over the prior variance; a Laplace prior, sharply peaked at zero with heavier tails, gives the L1 penalty — lasso. I find this reading clarifies two practices: standardising features is asserting that the same prior scale is appropriate for every coefficient, and tuning lambda is estimating how strong your prior should be — which is exactly why it must be done on validation data rather than assumed." },
    { q: "Where does regularisation appear in portfolio construction?",
      a: "Everywhere an inverse of an estimated matrix appears. Mean–variance weights involve the inverse sample covariance matrix, which is noisy and ill-conditioned when assets are correlated or the universe is large relative to history — inverting it amplifies estimation error into extreme long–short weights. Shrinking the sample covariance towards a structured target, as in Ledoit–Wolf, is ridge logic applied to the covariance: it pulls the extreme eigenvalues towards the centre, which are precisely the directions estimated worst. There's also a neat converse result from Jagannathan and Ma: imposing no-short-sale constraints on the optimiser is mathematically equivalent to shrinking certain covariances — so practitioner rules of thumb were performing implicit regularisation before anyone called it that. Same mathematics, different variable names." }
  ],
  mistakes: [
    "Forgetting to standardise features first, which makes the penalty depend on arbitrary units — a coefficient measured per pound is punished differently from one per basis point.",
    "Tuning the penalty strength on the test set, which quietly converts the final evaluation into training.",
    "Saying regularisation 'reduces error' unconditionally — it adds bias to reduce variance, and too much of it underfits.",
    "Penalising the intercept, which forces the model to distort slopes to compensate for a mismatched mean.",
    "Presenting lasso's selected variables as the true drivers — with correlated features the selection is unstable and partly arbitrary."
  ]
});
