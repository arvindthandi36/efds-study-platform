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
