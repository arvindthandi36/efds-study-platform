/* assessments-y2-corporate-finance-and-capital-markets.js — problem set and timed
   assessment for the "Corporate Finance and Capital Markets" reference module.
   Concatenated into data/assessments aggregate by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.problemSets.push({
  id: "y2-corporate-finance-and-capital-markets-ps1",
  title: "Corporate Finance and Capital Markets — problem set 1",
  moduleId: "y2-corporate-finance-and-capital-markets",
  subject: "finance",
  level: "intermediate",
  required: [
    { topic: "probability", level: 3 },
    { topic: "statistics", level: 2 }
  ],
  estMinutes: 90,
  marks: 40,
  difficulty: "intermediate",
  brief: "<p>Six questions, 40 marks, 90 minutes. The set walks the full arc of the module: rate conventions and annuities, bond pricing and duration, portfolio moments and the minimum-variance portfolio, the CAPM and the security market line, an efficiency test, and a returns-pipeline calculation from Lesson 8. Attempt every part before opening the solutions — partial credit follows the mark scheme, so written working matters. A calculator is allowed; no computer is needed, though checking Question 6 in Python afterwards is a worthwhile exercise.</p>",
  questionsHtml: "<ol>" +
    "<li><strong>Rates and streams (6 marks).</strong><br>(a) A deposit quotes a nominal 8% per year compounded quarterly. Compute the effective annual rate. <em>[2]</em><br>(b) Compute the present value of £5,000 at the end of each year for 8 years at a 6% effective annual rate. <em>[2]</em><br>(c) A share's next dividend (in one year) is £2.00, growing at 2% a year forever; shareholders require 7%. Price the share, stating the condition your formula needs. <em>[2]</em></li>" +
    "<li><strong>Bond pricing and duration (7 marks).</strong> A bond pays a 5% annual coupon on a face value of 100 for 3 years (final coupon plus face at \\(t=3\\)); the yield to maturity is 4%.<br>(a) Compute the price. <em>[2]</em><br>(b) Compute the Macaulay duration. <em>[2]</em><br>(c) Compute the modified duration and the duration-approximated percentage price change for a yield rise of 0.5 percentage points. <em>[2]</em><br>(d) The exact new price at a 4.5% yield is 101.3745. Compare the approximation with the exact change and name the effect responsible for the gap. <em>[1]</em></li>" +
    "<li><strong>Portfolio choice (7 marks).</strong> Fund A: \\(\\mu_A = 6\\%\\), \\(\\sigma_A = 9\\%\\). Fund B: \\(\\mu_B = 10\\%\\), \\(\\sigma_B = 18\\%\\). Correlation \\(\\rho = 1/3\\).<br>(a) Compute the covariance, and the mean and volatility of the 50/50 portfolio. <em>[3]</em><br>(b) Compute the minimum-variance weight on A and the minimised volatility. <em>[3]</em><br>(c) Compute the minimum-variance portfolio's expected return, and state whether holding A alone is efficient. <em>[1]</em></li>" +
    "<li><strong>The CAPM and the SML (7 marks).</strong> The market's monthly excess-return variance is 0.0025 (decimal²); a stock's monthly covariance with the market is 0.00375. Annual figures: \\(r_f = 2\\%\\), \\(E[R_m] = 8\\%\\).<br>(a) Compute the stock's beta. <em>[1]</em><br>(b) Compute its CAPM required return. <em>[2]</em><br>(c) An analyst forecasts 12.2% for the stock. Compute the implied alpha and give the trading verdict under the model. <em>[2]</em><br>(d) A portfolio holds 60% in this stock and 40% in a stock with \\(\\beta = 0.5\\). Compute the portfolio beta. <em>[2]</em></li>" +
    "<li><strong>Market efficiency (6 marks).</strong> Daily index returns over \\(n = 400\\) days give first-order autocorrelation \\(\\hat\\rho_1 = 0.09\\).<br>(a) Using \\(\\operatorname{SE}(\\hat\\rho_1) \\approx 1/\\sqrt{n}\\), test \\(H_0: \\rho_1 = 0\\) at the 5% level. <em>[3]</em><br>(b) Compute the share of next-day return variance explained by yesterday's return. <em>[1]</em><br>(c) A colleague says: 'if the test HAD rejected, the market would be proven inefficient.' Correct this in two sentences. <em>[2]</em></li>" +
    "<li><strong>Portfolio analytics by hand (7 marks).</strong> Month-end prices: 100, 105, 99.75, 103.74. The monthly risk-free rate is 0.2%.<br>(a) Compute the three simple returns and the total return over the quarter, and show the naive sum of returns overstates it. <em>[2]</em><br>(b) Compute the sample mean and sample standard deviation (divisor \\(n-1\\)) of the three returns. <em>[2]</em><br>(c) Compute the annualised Sharpe ratio. <em>[2]</em><br>(d) Compute the maximum drawdown of the price path. <em>[1]</em></li>" +
    "</ol>",
  markScheme: "<h3>Mark scheme (40 marks)</h3><ol>" +
    "<li><strong>(6)</strong> (a) M1 for quarterly rate 2% and \\((1.02)^4\\); A1 for \\(8.2432\\%\\). (b) M1 for annuity factor \\(A_{8,0.06} = (1-1.06^{-8})/0.06 = 6.2098\\); A1 for \\(PV = £31{,}048.97\\). (c) B1 for checking \\(g = 2\\% < r = 7\\%\\); A1 for \\(PV = 2.00/0.05 = £40\\).</li>" +
    "<li><strong>(7)</strong> (a) M1 for discounting 5, 5, 105 at 4%; A1 for \\(P = 4.8077 + 4.6228 + 93.3446 = 102.7751\\). (b) M1 for weights \\(PV_t/P\\) and \\(D = (1\\times4.8077 + 2\\times4.6228 + 3\\times93.3446)/102.7751\\); A1 for \\(D = 2.8615\\) years. (c) A1 for \\(D^{*} = 2.8615/1.04 = 2.7514\\); A1 for \\(\\Delta P/P \\approx -2.7514\\times0.5 = -1.3757\\%\\). (d) B1 for exact change \\(101.3745/102.7751 - 1 = -1.3628\\%\\): the linear rule overstates the loss; convexity explains the gap.</li>" +
    "<li><strong>(7)</strong> (a) B1 for \\(\\sigma_{AB} = (1/3)(9)(18) = 54\\ \\%^2\\); M1 for \\(\\sigma_p^2 = 0.25(81) + 0.25(324) + 2(0.25)(54) = 128.25\\); A1 for mean 8%, sd \\(11.3248\\%\\). (b) M1 for \\(w^{*} = (324-54)/(81+324-108) = 270/297 = 10/11 = 0.9091\\); M1 for \\(\\sigma^2_{\\min} = (81\\times324 - 54^2)/297 = 78.5455\\); A1 for sd \\(8.8626\\%\\). (c) B1 for mean \\(6.3636\\%\\) and: all-A (9% risk, 6% mean) is dominated by the GMV portfolio (8.86% risk, 6.36% mean) — inefficient.</li>" +
    "<li><strong>(7)</strong> (a) A1 for \\(\\beta = 0.00375/0.0025 = 1.5\\). (b) M1 for premium \\(8-2 = 6\\%\\); A1 for \\(E[R] = 2 + 1.5\\times6 = 11\\%\\). (c) A1 for \\(\\alpha = 12.2 - 11 = +1.2\\%\\); B1 for: above the SML — cheap under the model, buy (conditional on the forecast and the CAPM being right). (d) M1 for weighting betas; A1 for \\(\\beta_p = 0.6(1.5) + 0.4(0.5) = 1.1\\).</li>" +
    "<li><strong>(6)</strong> (a) M1 for \\(\\operatorname{SE} = 1/\\sqrt{400} = 0.05\\); M1 for \\(t = 0.09/0.05 = 1.8\\); A1 for \\(1.8 < 1.96\\), fail to reject. (b) B1 for \\(R^2 = \\hat\\rho_1^2 = 0.0081\\), i.e. 0.81%. (c) B1 for: a rejection indicts the joint package of efficiency AND the assumed model of expected returns; B1 for: it could equally reflect a misspecified benchmark (or, with many tests, data-snooping) — inefficiency alone is never proven.</li>" +
    "<li><strong>(7)</strong> (a) A1 for returns \\(5\\%, -5\\%, 4\\%\\) and total \\(103.74/100 - 1 = 3.74\\%\\); B1 for naive sum \\(4\\% > 3.74\\%\\) — simple returns compound, not add. (b) M1 for mean \\(1.3333\\%\\); A1 for \\(s = 5.5076\\%\\) (divisor 2). (c) M1 for monthly excess \\(1.3333 - 0.2 = 1.1333\\); A1 for \\(\\text{SR}_{\\text{ann}} = (1.1333/5.5076)\\sqrt{12} = 0.7128\\). (d) B1 for MDD \\(= 1 - 99.75/105 = 5.00\\%\\).</li>" +
    "</ol>",
  solutionsHtml: "<h3>Model solutions</h3><ol>" +
    "<li><p><strong>(a)</strong> Quarterly rate \\(8\\%/4 = 2\\%\\). Four compoundings: \\(r_{\\text{EAR}} = (1.02)^4 - 1 = 1.082432 - 1 = 8.2432\\%\\) — above the 8% headline, as any \\(m > 1\\) compounding must be.</p><p><strong>(b)</strong> \\((1.06)^8 = 1.5938481\\), so \\((1.06)^{-8} = 0.6274124\\). Annuity factor: \\((1 - 0.6274124)/0.06 = 0.3725876/0.06 = 6.2097938\\). \\(PV = 5000 \\times 6.2097938 = £31{,}048.97\\).</p><p><strong>(c)</strong> Condition: \\(g < r\\) — here \\(2\\% < 7\\%\\), satisfied, so the series converges. \\(PV = C_1/(r-g) = 2.00/0.05 = £40\\). (At \\(g \\ge 7\\%\\) the formula would be invalid, not merely large.)</p></li>" +
    "<li><p><strong>(a)</strong> \\(P = \\dfrac{5}{1.04} + \\dfrac{5}{1.04^2} + \\dfrac{105}{1.04^3} = 4.8077 + 4.6228 + 93.3446 = 102.7751\\). Above par, because the coupon (5%) exceeds the yield (4%).</p><p><strong>(b)</strong> Time-weight the PV shares: \\(D = \\dfrac{1(4.8077) + 2(4.6228) + 3(93.3446)}{102.7751} = \\dfrac{4.8077 + 9.2456 + 280.0339}{102.7751} = \\dfrac{294.0871}{102.7751} = 2.8615\\) years — close to 3 because the final payment carries 91% of the value.</p><p><strong>(c)</strong> \\(D^{*} = 2.8615/1.04 = 2.7514\\). Approximation: \\(\\Delta P/P \\approx -2.7514 \\times 0.5\\% = -1.3757\\%\\).</p><p><strong>(d)</strong> Exact: \\(101.3745/102.7751 - 1 = -1.3628\\%\\). The linear rule predicts a slightly larger loss than occurs (−1.376 vs −1.363): the price–yield curve is convex, and convexity always makes the true outcome better than the straight-line forecast, in both directions.</p></li>" +
    "<li><p><strong>(a)</strong> Covariance: \\(\\sigma_{AB} = \\rho\\sigma_A\\sigma_B = (1/3)(9)(18) = 54\\ \\%^2\\). Mean: \\(0.5(6) + 0.5(10) = 8\\%\\). Variance: \\(0.25(81) + 0.25(324) + 2(0.5)(0.5)(54) = 20.25 + 81 + 27 = 128.25\\ \\%^2\\), so \\(\\sigma_p = 11.3248\\%\\) — below the weighted-average 13.5%, the diversification gap.</p><p><strong>(b)</strong> \\(w^{*} = \\dfrac{\\sigma_B^2 - \\sigma_{AB}}{\\sigma_A^2 + \\sigma_B^2 - 2\\sigma_{AB}} = \\dfrac{324 - 54}{81 + 324 - 108} = \\dfrac{270}{297} = \\dfrac{10}{11} = 0.9091\\). Minimised variance: \\(\\dfrac{81 \\times 324 - 54^2}{297} = \\dfrac{26244 - 2916}{297} = \\dfrac{23328}{297} = 78.5455\\ \\%^2\\), so \\(\\sigma_{\\min} = 8.8626\\%\\), below \\(\\sigma_A = 9\\%\\).</p><p><strong>(c)</strong> Mean: \\((10/11)(6) + (1/11)(10) = 70/11 = 6.3636\\%\\). Holding A alone offers (9%, 6%); the GMV mix offers (8.86%, 6.36%) — less risk and more return, so all-A is dominated and inefficient.</p></li>" +
    "<li><p><strong>(a)</strong> \\(\\beta = \\operatorname{Cov}/\\operatorname{Var}_m = 0.00375/0.0025 = 1.5\\). (Same-frequency moments, so no annualisation is needed.)</p><p><strong>(b)</strong> Premium: \\(8 - 2 = 6\\%\\). SML: \\(E[R] = 2 + 1.5 \\times 6 = 11\\%\\).</p><p><strong>(c)</strong> \\(\\alpha = 12.2 - 11 = +1.2\\%\\): the stock sits above the SML — its forecast return exceeds what its systematic exposure requires, so under the model it is cheap: buy or overweight. The verdict is conditional twice over: on the analyst's forecast, and on the CAPM being the right benchmark.</p><p><strong>(d)</strong> Betas aggregate linearly: \\(\\beta_p = 0.6(1.5) + 0.4(0.5) = 0.9 + 0.2 = 1.1\\).</p></li>" +
    "<li><p><strong>(a)</strong> \\(\\operatorname{SE}(\\hat\\rho_1) = 1/\\sqrt{400} = 0.05\\). \\(t = 0.09/0.05 = 1.8\\). Since \\(|1.8| < 1.96\\), fail to reject \\(H_0\\) at the 5% level: the observed autocorrelation is consistent with noise.</p><p><strong>(b)</strong> \\(R^2 = \\hat\\rho_1^2 = 0.09^2 = 0.0081\\): yesterday's return would explain 0.81% of today's variance even at face value — economically negligible against trading costs.</p><p><strong>(c)</strong> A rejection would indict the joint hypothesis: efficiency AND the assumed model of expected returns (here, constant mean) are tested as a package, so the data alone cannot allocate blame. The rejection could equally mean the benchmark model is wrong — and if many rules were scanned before this one, the nominal 5% test size no longer applies (data-snooping).</p></li>" +
    "<li><p><strong>(a)</strong> Returns: \\(105/100 - 1 = 5\\%\\); \\(99.75/105 - 1 = -5\\%\\); \\(103.74/99.75 - 1 = 4\\%\\). Total: \\(103.74/100 - 1 = 3.74\\%\\). Naive sum: \\(5 - 5 + 4 = 4\\% \\ne 3.74\\%\\) — a −5% after a +5% does not return you to par; simple returns compound.</p><p><strong>(b)</strong> Mean: \\((5 - 5 + 4)/3 = 1.3333\\%\\). Deviations: \\(3.6667, -6.3333, 2.6667\\); squares sum to \\(13.4444 + 40.1111 + 7.1111 = 60.6667\\); \\(s^2 = 60.6667/2 = 30.3333\\ \\%^2\\), so \\(s = 5.5076\\%\\).</p><p><strong>(c)</strong> Monthly excess mean: \\(1.3333 - 0.2 = 1.1333\\%\\). Monthly Sharpe: \\(1.1333/5.5076 = 0.2058\\). Annualised: \\(0.2058 \\times \\sqrt{12} = 0.7128\\). (Three observations make this illustrative arithmetic, not evidence.)</p><p><strong>(d)</strong> Wealth path: 1.05, 0.9975, 1.0374; running peak 1.05 from month 1. Worst trough: \\(1 - 0.9975/1.05 = 1 - 0.95 = 5.00\\%\\). The path ends above water, but the drawdown records the worst intermediate experience — which is its point.</p></li>" +
    "</ol>",
  commonErrors: [
    "Treating a nominal rate as effective — skipping the (1 + r/m)^m conversion before any discounting.",
    "Using the growing-perpetuity formula without checking g < r, or pricing a stream at the date of its first payment instead of one period before.",
    "Averaging volatilities instead of combining variances with the 2w(1-w)Cov cross term.",
    "Writing the minimum-variance weight with the asset's OWN variance in the numerator — it is the other asset's variance minus the covariance.",
    "Multiplying beta by the market's total expected return instead of the market risk premium, double-counting the risk-free rate.",
    "Reading a failed (or successful) efficiency test as a verdict on efficiency alone — every test is joint with the pricing model.",
    "Annualising a standard deviation or Sharpe ratio by 12 instead of sqrt(12).",
    "Computing drawdown on raw returns rather than on the compounded wealth path."
  ]
});

EFDS.assessments.exams.push({
  title: "Corporate Finance and Capital Markets — timed assessment",
  estMinutes: 60,
  moduleId: "y2-corporate-finance-and-capital-markets",
  subject: "finance",
  quiz: {
    id: "y2-corporate-finance-and-capital-markets-exam",
    title: "Corporate Finance and Capital Markets — timed assessment",
    mode: "exam",
    timeLimitMin: 60,
    questions: [
      { type: "numeric",
        q: "Compute the value in pounds of £2,000 invested for 3 years at 5% effective per year.",
        answer: 2315.25, tolerance: 0.5,
        pattern: "compounding-convention",
        explain: "\\(FV = 2000(1.05)^3 = 2000 \\times 1.157625 = £2{,}315.25\\). Simple interest (\\(2000 \\times 1.15 = 2300\\)) misses the £15.25 of interest-on-interest — the whole point of compounding." },
      { type: "numeric",
        q: "Compute the present value in pounds of £400 at the end of each year for 5 years, discounted at 7% (2 d.p.).",
        answer: 1640.08, tolerance: 0.5,
        pattern: "algebra-slip",
        explain: "\\((1.07)^5 = 1.4025517\\), so the annuity factor is \\((1 - 1/1.4025517)/0.07 = (1 - 0.7129862)/0.07 = 4.1001974\\). \\(PV = 400 \\times 4.1001974 = £1{,}640.08\\). Sanity: between a single £2,000 discounted 5 years (£1,426) and the undiscounted £2,000." },
      { type: "mc",
        q: "The perpetuity formula \\(PV = C/r\\) values the stream at which date?",
        choices: [
          "The date of the first payment",
          "One period before the first payment",
          "One period after the first payment",
          "Any date — the value is date-independent"
        ],
        answer: 1,
        patterns: ["compounding-convention", null, "compounding-convention", "notation-misread"],
        explain: "The derivation's first term is \\(C/(1+r)\\): the first payment is discounted one full period, so the formula's value lives one period before it. A perpetuity paying its first \\(C\\) today is worth \\(C + C/r\\). Misplacing the valuation date by one period is the most common annuity/perpetuity error." },
      { type: "numeric",
        q: "A bond pays a 6% annual coupon on face value 100 for 2 years (final coupon plus face at \\(t=2\\)); the yield is 5%. Compute the price (2 d.p.).",
        answer: 101.86, tolerance: 0.02,
        pattern: "algebra-slip",
        explain: "\\(P = 6/1.05 + 106/1.05^2 = 5.7143 + 96.1451 = 101.86\\). Above par because coupon > yield. Discounting the face value only one year (or forgetting to add it to the final coupon) are the standard slips." },
      { type: "numeric",
        q: "Two uncorrelated assets have volatilities 5% and 10%. Compute the volatility (in %) of the portfolio with 60% in the first and 40% in the second.",
        answer: 5, tolerance: 0.01,
        pattern: "algebra-slip",
        explain: "\\(\\sigma_p^2 = 0.36(25) + 0.16(100) = 9 + 16 = 25\\), so \\(\\sigma_p = 5\\%\\) — no larger than the safer asset alone, courtesy of zero correlation. The weighted average of volatilities (7%) is wrong except at \\(\\rho = +1\\)." },
      { type: "numeric",
        q: "Two uncorrelated assets have variances \\(\\sigma_A^2 = 36\\) and \\(\\sigma_B^2 = 9\\) (\\(\\%^2\\)). Compute the minimum-variance weight on A.",
        answer: 0.2, tolerance: 0.005,
        pattern: "algebra-slip",
        explain: "With zero covariance, \\(w^{*} = \\sigma_B^2/(\\sigma_A^2 + \\sigma_B^2) = 9/45 = 0.2\\): weights are inversely proportional to variances, so the riskier asset gets the smaller share. Putting \\(\\sigma_A^2\\) in the numerator (0.8) assigns the weights backwards." },
      { type: "mc",
        q: "According to the CAPM, an asset's expected-return premium over the risk-free rate is determined by:",
        choices: [
          "Its total volatility, since riskier assets must pay more",
          "Its beta — the systematic co-movement with the market — because idiosyncratic risk is diversifiable and unpriced",
          "Its idiosyncratic volatility, which investors cannot avoid",
          "Its maximum drawdown over the estimation window"
        ],
        answer: 1,
        patterns: ["conditions-ignored", null, "conditions-ignored", "notation-misread"],
        explain: "Diversification removes idiosyncratic risk at essentially no cost, so the market pays nothing for bearing it; only covariance with the market — beta — survives to be priced. A highly volatile stock with low beta is required to earn LESS than the market, not more. This inversion of the naive volatility intuition is the CAPM's core content." },
      { type: "numeric",
        q: "The risk-free rate is 1.8% and the market risk premium is 5%. Compute the CAPM required return (in %) for \\(\\beta = 1.3\\).",
        answer: 8.3, tolerance: 0.01,
        pattern: "notation-misread",
        explain: "\\(E[R] = 1.8 + 1.3 \\times 5 = 1.8 + 6.5 = 8.3\\%\\). Multiplying beta by the market's total return (\\(1.8 + 5 = 6.8\\)) and adding \\(r_f\\) again double-counts the risk-free rate and gives 10.64% — the premium is what scales with beta." },
      { type: "mc",
        q: "Corporate insiders systematically earn abnormal returns trading their own company's shares. Which EMH form does this violate?",
        choices: [
          "The weak form only",
          "The semi-strong form only",
          "The strong form only — and this is the one form whose violation is well documented and expected",
          "All three forms simultaneously"
        ],
        answer: 2,
        patterns: ["conditions-ignored", "conditions-ignored", null, "conditions-ignored"],
        explain: "Insider knowledge is private information, which only the strong form claims is in prices. Profitable insider trading is fully consistent with weak and semi-strong efficiency — past prices and public information can be correctly priced while private information is not. Insider-trading law exists precisely because private information is profitable." },
      { type: "numeric",
        q: "A fund's monthly excess return averages 1.0 per cent; the market's averages 0.6 per cent; the fund's beta is 0.9. Compute \\(\\hat\\alpha\\) in per cent per month, using \\(\\hat\\alpha = \\bar R - \\hat\\beta\\bar F\\).",
        answer: 0.46, tolerance: 0.005,
        pattern: "causal-misinterpretation",
        explain: "\\(\\hat\\alpha = 1.0 - 0.9 \\times 0.6 = 1.0 - 0.54 = 0.46\\) per cent per month. The raw outperformance \\(1.0 - 0.6 = 0.4\\) is the wrong benchmark: a \\(\\beta = 0.9\\) fund is owed only 0.9 of the market's excess return, so its hurdle is 0.54. Whether 0.46 is skill still needs its standard error — and a multi-factor benchmark." }
    ]
  }
});
