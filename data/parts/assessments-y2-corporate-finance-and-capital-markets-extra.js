/* assessments-y2-corporate-finance-and-capital-markets-extra.js — cumulative
   module test for "Corporate Finance and Capital Markets" (Stage A depth
   upgrade, batch A3). Distinct in every question from
   y2-corporate-finance-and-capital-markets-exam, ps-tvm-bonds and
   ps-portfolio-capm. Three items are deliberate repeats: Q4 is the ...-ps1
   Q2(a) bond (same 5%/3yr/4% parameters, same 102.7751), Q9 restates
   y2-cf-l07-check Q5 and Q14 restates y2-cf-l09-check Q3. This test samples
   all TEN
   lessons in order, from the time value of money through to free-cash-flow
   valuation, which no existing assessment does. (Q15, LESSON 10, added in
   the August 2026 repair batch, Phase 5 assessment check; distinct numbers
   from every y2-cf-l10-check item.)
   The exam renderer displays the quiz, so the per-question mark allocation
   is carried at the head of each explanation as well as in the markScheme
   field below — the two agree. All arithmetic verified with python3.
   Concatenated into the assessments aggregate by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

EFDS.assessments.exams.push({
  title: "Corporate Finance and Capital Markets — cumulative module test",
  estMinutes: 90,
  moduleId: "y2-corporate-finance-and-capital-markets",
  subject: "finance",
  markScheme: "43 marks over 15 questions, 90 minutes, sat in one sitting under exam conditions. Allocation: Q1–Q8, Q10–Q13 and Q15 are 3 marks each (1 method mark for the correct formula and its stated convention, 1 method mark for the substitution, 1 accuracy mark for the value to the required precision, with the sign and the currency or percentage unit); Q9 and Q14 are 2 marks each (1 for the verdict, 1 for the mechanism). Total 43. Keep discount factors and intermediate values to 4 decimal places and round only at the final step — the module's standing convention. Rates are effective per period unless a compounding frequency is stated. The 70/60/50/40 practice bands apply as self-calibration only — they are this platform's conventions, not Imperial grade boundaries.",
  quiz: {
    id: "y2-corporate-finance-and-capital-markets-module-test",
    title: "Corporate Finance and Capital Markets — cumulative module test",
    mode: "exam",
    timeLimitMin: 90,
    questions: [
      { type: "numeric",
        q: "LESSON 1. A loan quotes a nominal 9% per year compounded monthly. Compute the effective annual rate in per cent, to 4 decimal places.",
        answer: 9.3807, tolerance: 0.01,
        pattern: "compounding-convention",
        explain: "[3 marks: 1 for the monthly rate, 1 for the compounding formula, 1 for the value.] The monthly rate is \\(0.09/12=0.0075\\), and twelve compoundings give \\(r_{\\text{EAR}}=(1.0075)^{12}-1=0.09380690\\), that is 9.3807%. Quoting 9% treats the nominal rate as effective and understates the cost by 0.38 percentage points; multiplying 0.75% by 12 recovers the nominal rate rather than the effective one. Convert every quoted rate to an effective rate per period before any discounting — this is the module's first and most-tested discipline." },
      { type: "numeric",
        q: "LESSON 2. A project costs £1,000 today and pays £400, £500 and £600 at the ends of years 1, 2 and 3. At a cost of capital of 8%, compute the NPV in pounds, to 4 decimal places.",
        answer: 275.3391, tolerance: 0.05,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for the discount factors, 1 for the sum, 1 for netting the outlay.] Discount each flow: \\(400/1.08=370.370370\\); \\(500/1.08^{2}=500/1.1664=428.669410\\); \\(600/1.08^{3}=600/1.259712=476.299344\\). The sum is 1,275.339124, so \\(\\text{NPV}=1{,}275.339124-1{,}000=\\pounds275.3391\\). The project adds value at this cost of capital and should be accepted. A common slip is to discount the year-3 flow by \\(1+0.08\\times3\\) rather than \\(1.08^{3}\\), which is simple rather than compound discounting and gives 483.87 for that term." },
      { type: "numeric",
        q: "LESSON 2. Compute the present value in pounds of £250 received at the end of each year for 10 years, discounted at 6%, to 4 decimal places.",
        answer: 1840.0218, tolerance: 0.05,
        pattern: "wrong-limits",
        explain: "[3 marks: 1 for the annuity formula, 1 for the annuity factor, 1 for the value.] \\(PV=C\\dfrac{1-(1+r)^{-T}}{r}=250\\times\\dfrac{1-1.06^{-10}}{0.06}=250\\times\\dfrac{1-0.558395}{0.06}=250\\times7.360087=\\pounds1{,}840.0218\\). Sanity check: the corresponding perpetuity is \\(250/0.06=\\pounds4{,}166.67\\), so ten years' worth must be well below that ✓. The formula values the stream one period BEFORE the first payment; an annuity-due, paying at the start of each year, is worth \\(1.06\\) times as much, that is £1,950.4231." },
      { type: "numeric",
        q: "LESSON 3. A 3-year bond pays a 5% annual coupon on face value 100 (final coupon plus face at \\(t=3\\)) and yields 4%. Compute its price to 4 decimal places.",
        answer: 102.7751, tolerance: 0.01,
        pattern: "compounding-convention",
        explain: "[3 marks: 1 for the cash-flow schedule, 1 for the discounting, 1 for the value.] \\(P=\\dfrac{5}{1.04}+\\dfrac{5}{1.04^{2}}+\\dfrac{105}{1.04^{3}}=4.807692+4.622781+93.344618=102.7751\\). The bond trades above par because the 5% coupon exceeds the 4% yield — a check worth doing before the arithmetic, since a premium price is forced whenever the coupon rate is above the yield. Forgetting to add the face value to the final coupon gives 13.8755, a magnitude error that the par check catches at once." },
      { type: "numeric",
        q: "LESSON 3. A 4-year zero-coupon bond yields 5% with annual compounding. Compute its modified duration to 4 decimal places.",
        answer: 3.8095, tolerance: 0.005,
        pattern: "notation-misread",
        explain: "[3 marks: 1 for the Macaulay duration, 1 for the conversion, 1 for the value.] A zero-coupon bond has a single cash flow, so its Macaulay duration equals its maturity: \\(D=4\\) years. Modified duration converts that into a price sensitivity: \\(D^{*}=D/(1+y)=4/1.05=3.809524\\). Reporting 4 quotes the Macaulay figure and overstates the sensitivity by 5%. Applied: a 25-basis-point rise in yield moves the price by approximately \\(-3.809524\\times0.0025=-0.95\\%\\)." },
      { type: "numeric",
        q: "LESSON 4. Two assets have volatilities 10% and 20% with correlation 0.3. Compute the standard deviation (in per cent) of the portfolio holding 40% in the first asset, to 4 decimal places.",
        answer: 13.7405, tolerance: 0.01,
        pattern: "units-scaling",
        explain: "[3 marks: 1 for the covariance, 1 for the variance formula, 1 for the square root.] The covariance is \\(\\rho\\sigma_A\\sigma_B=0.3\\times10\\times20=60\\ \\%^{2}\\). Then \\(\\sigma_p^{2}=0.4^{2}(100)+0.6^{2}(400)+2(0.4)(0.6)(60)=16+144+28.8=188.8\\ \\%^{2}\\), so \\(\\sigma_p=\\sqrt{188.8}=13.740451\\%\\). Check: the weighted average of the volatilities is \\(0.4(10)+0.6(20)=16\\%\\), and 13.74% sits below it, as every correlation under 1 requires. Substituting the correlation 0.3 in place of the covariance 60 in the cross term is the classic slip and gives 12.6548%." },
      { type: "numeric",
        q: "LESSON 5. Two assets have \\(\\sigma_A^{2}=25\\), \\(\\sigma_B^{2}=100\\) (\\(\\%^{2}\\)) and covariance \\(\\sigma_{AB}=20\\). Compute the minimum-variance weight on asset A, to 4 decimal places.",
        answer: 0.9412, tolerance: 0.002,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for the formula, 1 for the substitution, 1 for the value.] \\(w^{*}=\\dfrac{\\sigma_B^{2}-\\sigma_{AB}}{\\sigma_A^{2}+\\sigma_B^{2}-2\\sigma_{AB}}=\\dfrac{100-20}{25+100-40}=\\dfrac{80}{85}=0.941176\\). Note which variance appears in the numerator: the weight on A is driven by B's variance, because the safer asset attracts the larger holding — and A is much the safer here, with a volatility of 5% against B's 10%. Swapping the subscripts gives \\(5/85=0.0588\\), which fails that intuition check immediately." },
      { type: "numeric",
        q: "LESSON 6. A fund returned 9% over a period in which the risk-free rate was 2% and the market risk premium 5%. Its beta is 1.2. Compute its CAPM alpha in percentage points.",
        answer: 1, tolerance: 0.02,
        pattern: "notation-misread",
        explain: "[3 marks: 1 for the required return, 1 for the subtraction, 1 for the interpretation.] The CAPM required return is \\(r_f+\\beta(E[R_m]-r_f)=2+1.2\\times5=8\\%\\), so \\(\\alpha=9-8=1\\) percentage point. The premium multiplies beta, not the market's total return — using \\(1.2\\times7\\) would double-count the risk-free rate and give a required return of 10.4% and a negative alpha. Whether 1 percentage point is evidence of skill is a separate question: it needs \\(t=\\hat\\alpha/\\operatorname{SE}(\\hat\\alpha)\\), and the joint-hypothesis problem means a positive alpha may equally indict the model." },
      { type: "mc",
        q: "LESSON 7. A researcher tests 200 candidate trading rules on the same price history, reports the best one (in-sample \\(t=3.1\\)) and concludes that markets are inefficient. The strongest objection is:",
        choices: ["Data snooping — with 200 independent tests at the 5% level, about 10 spurious significances are expected by chance, so the maximum \\(t\\) statistic must be judged against the distribution of the MAXIMUM, not the single-test distribution", "The \\(t\\) statistic of 3.1 is too small to be significant", "Efficiency cannot be tested at all", "Trading rules must be tested on daily rather than monthly data"],
        answer: 0,
        patterns: [null, "probability-misinterpretation", "conditions-ignored", "notation-misread"],
        explain: "[2 marks: 1 for naming data snooping, 1 for the multiple-testing mechanism.] The reported statistic is the largest of 200 draws, so its reference distribution is not the ordinary \\(t\\): selecting the best rule after seeing the data invalidates the conventional critical value. The defences are out-of-sample testing on a period held back from the search, a multiple-testing correction, and pre-registration of the rule. A second objection is the joint hypothesis problem — an abnormal return is abnormal only relative to a model of normal return — but the snooping objection bites first here because the search itself manufactured the finding." },
      { type: "numeric",
        q: "LESSON 8. A strategy's monthly mean return is 0.9% with monthly standard deviation 3.2%; the monthly risk-free rate is 0.15%. Compute the ANNUALISED Sharpe ratio to 4 decimal places.",
        answer: 0.8119, tolerance: 0.005,
        pattern: "units-scaling",
        explain: "[3 marks: 1 for the monthly ratio, 1 for the correct annualisation factor, 1 for the value.] Monthly Sharpe: \\((0.9-0.15)/3.2=0.75/3.2=0.234375\\). Annualising, the excess mean scales by 12 while the standard deviation scales by \\(\\sqrt{12}\\) (variances add over independent periods), so the ratio scales by \\(12/\\sqrt{12}=\\sqrt{12}=3.464102\\): \\(0.234375\\times3.464102=0.811899\\). Multiplying by 12 instead gives 2.8125 and is the module's most-flagged single error. The independence assumption matters — with positively autocorrelated returns, \\(\\sqrt{12}\\) understates the annual volatility and the annualised Sharpe is overstated." },
      { type: "numeric",
        q: "LESSON 9. A firm's unlevered cost of capital is 10% and it borrows at 5%. With a corporate tax rate of 30% and a debt-to-equity ratio of 0.7, compute the cost of equity in per cent, to 4 decimal places.",
        answer: 12.45, tolerance: 0.02,
        pattern: "conditions-ignored",
        explain: "[3 marks: 1 for the tax-adjusted Proposition II formula, 1 for the substitution, 1 for the value.] \\(r_E=r_U+(r_U-r_D)(1-\\tau)\\dfrac{D}{E}=10+(10-5)(0.70)(0.7)=10+2.45=12.45\\%\\). The \\((1-\\tau)\\) factor is what distinguishes this from the no-tax version, which would give \\(10+5\\times0.7=13.5\\%\\): the tax shield makes debt cheaper in effect, so the equity's leverage premium is smaller. The line starts at \\(r_U=10\\%\\) when \\(D/E=0\\), which is the boundary check on any relevering formula." },
      { type: "numeric",
        q: "LESSON 9. Continuing from the previous question (\\(r_U=10\\%\\), \\(r_D=5\\%\\), \\(\\tau=30\\%\\), \\(D/E=0.7\\), so \\(r_E=12.45\\%\\)), compute the WACC in per cent, to 4 decimal places.",
        answer: 8.7647, tolerance: 0.02,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for converting \\(D/E\\) into weights, 1 for the \\((1-\\tau)\\) factor on the debt term, 1 for the value.] With \\(D/E=0.7\\), \\(E/V=1/1.7=0.588235\\) and \\(D/V=0.7/1.7=0.411765\\). Then \\(\\text{WACC}=0.588235(12.45)+0.411765(5)(0.70)=7.323529+1.441176=8.764706\\%\\). Independent check with the tax-adjusted identity: \\(r_U\\left(1-\\tau\\frac{D}{V}\\right)=10(1-0.30\\times0.411765)=10\\times0.876471=8.7647\\%\\) ✓. Using \\(D/E\\) directly as \\(D/V\\) is the most common slip and would give 6.185%; omitting \\((1-\\tau)\\) discards the tax shield and gives 9.3824%." },
      { type: "numeric",
        q: "LESSON 9. A firm has 800,000 shares trading at £12.50 and repurchases £2,000,000 of shares at the market price. How many shares remain outstanding?",
        answer: 640000, tolerance: 1,
        pattern: "notation-misread",
        explain: "[3 marks: 1 for the shares retired, 1 for the shares remaining, 1 for the price afterwards.] The buyback retires \\(2{,}000{,}000/12.50=160{,}000\\) shares, leaving \\(800{,}000-160{,}000=640{,}000\\). The price does not move: firm value fell from \\(800{,}000\\times12.50=\\pounds10\\text{m}\\) to £8m, and \\(8{,}000{,}000/640{,}000=\\pounds12.50\\) — assets and share count fell in the same proportion. A DIVIDEND of the same £2,000,000 would instead pay \\(\\pounds2.50\\) per share and drop the price to £10.00, leaving every holder with identical wealth in a different cash-versus-shares split." },
      { type: "mc",
        q: "PROOF. Modigliani–Miller Proposition I holds that \\(V_L=V_U\\) in perfect markets. The argument establishing it is:",
        choices: ["Arbitrage: if \\(V_L>V_U\\), sell the levered equity, borrow the same fraction of the firm's debt personally, buy that fraction of the unlevered firm — identical income in every state, with \\(\\alpha(V_L-V_U)\\) left over; if \\(V_L&lt;V_U\\), buy BOTH claims on the levered firm and sell the unlevered one", "An assumption that investors are indifferent between debt and equity", "The accounting identity that assets equal liabilities plus equity", "Empirical evidence that leverage and firm value are uncorrelated across listed firms"],
        answer: 0,
        patterns: [null, "conditions-ignored", "notation-misread", "causal-misinterpretation"],
        explain: "[2 marks: 1 for identifying the arbitrage argument, 1 for describing the homemade-leverage trade.] The proof is the law of one price applied twice, once in each direction. Priced up: with \\(V_U=\\pounds10\\text{m}\\), \\(D=\\pounds4\\text{m}\\) at 6% and \\(X=\\pounds1.2\\text{m}\\), a market price of \\(V_L=\\pounds11\\text{m}\\) lets a holder of 1% of the levered equity sell for £70,000, borrow £40,000, buy 1% of the unlevered firm for £100,000, keep the same £9,600 of annual income and pocket £10,000. No preference assumption and no asset-pricing model is needed; the balance-sheet identity holds under any theory and says nothing about market values; and the theorem is a statement about a frictionless benchmark, so empirical correlations test the frictions rather than the algebra." },
      { type: "numeric",
        q: "LESSON 10. A project's year-1 forecast: EBIT £120,000, tax rate 25%, depreciation £30,000, capital expenditure £45,000, increase in net working capital £15,000. Compute the year-1 free cash flow in pounds.",
        answer: 60000, tolerance: 1,
        pattern: "algebra-slip",
        explain: "[3 marks: 1 for after-tax EBIT, 1 for the depreciation add-back, 1 for netting capex and the working-capital increase.] \\(\\text{FCF}=\\text{EBIT}(1-\\tau)+D-\\text{Capex}-\\Delta\\text{NWC}=120{,}000\\times0.75+30{,}000-45{,}000-15{,}000=90{,}000+30{,}000-60{,}000=\\pounds60{,}000\\). Depreciation is added back because it is not a cash flow — its only cash effect is the tax it shields, already inside \\(\\text{EBIT}(1-\\tau)\\); interest is excluded because FCF is unlevered and the cost of debt lives in the discount rate, not the cash flows. Taxing EBIT before adding back depreciation, or forgetting \\(\\Delta\\text{NWC}\\), are the two most common slips. (Question added in the August 2026 repair batch, Phase 5 assessment check, so the test samples all ten lessons.)" }
    ]
  }
});
