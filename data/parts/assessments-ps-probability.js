/* assessments-ps-probability.js — three-set difficulty ladder for the
   "Probability foundations" module (fc-probability).
   Every number in questions and solutions has been recomputed with python3
   before being written down. Concatenated into the assessments aggregate
   by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.assessments = EFDS.assessments || { diagnostics: [], exams: [], problemSets: [], caseStudies: [], essays: [] };

/* ---------------------------------------------------------------- */
/* Set 1 — foundation                                               */
/* ---------------------------------------------------------------- */
EFDS.assessments.problemSets.push({
  id: "ps-probability-1",
  title: "Probability — problem set 1 (foundation)",
  moduleId: "fc-probability",
  subject: "probability",
  level: "foundation",
  required: [{ topic: "probability", level: 1 }],
  estMinutes: 35,
  marks: 20,
  difficulty: "foundation",
  brief: "<p>Six questions, 20 marks, 30–40 minutes. This set drills the mechanical core of the module: counting, the probability axioms, conditional probability with one application of Bayes’ rule, a discrete random variable, and one continuous density. Write full working for every part — the mark scheme rewards method as well as answers — and only open the solutions after a genuine attempt. A calculator is allowed.</p>",
  questionsHtml: "<ol>" +
    "<li><strong>Counting (3 marks).</strong><br>(a) In how many distinct orders can 5 different textbooks be arranged on a shelf? <em>[1]</em><br>(b) A study group of 3 students is to be chosen from 8 volunteers. How many different groups are possible? <em>[1]</em><br>(c) Of the 8 volunteers, 5 are women and 3 are men. If the group of 3 is chosen at random, find the probability that it consists entirely of women. Give an exact fraction. <em>[1]</em></li>" +
    "<li><strong>Two dice and the axioms (4 marks).</strong> Two fair six-sided dice are rolled and the outcomes recorded as an ordered pair.<br>(a) Find \\(P(\\text{sum}=7)\\). <em>[1]</em><br>(b) Find \\(P(\\text{sum}\\geq 10)\\). <em>[1]</em><br>(c) Let \\(A\\) be the event “the sum is 7” and \\(B\\) the event “at least one die shows a 6”. Use the inclusion–exclusion rule to find \\(P(A\\cup B)\\), giving an exact fraction. <em>[2]</em></li>" +
    "<li><strong>Drawing without replacement (3 marks).</strong> Two cards are drawn without replacement from a standard 52-card pack.<br>(a) Find the probability that both cards are aces, as an exact fraction. <em>[2]</em><br>(b) Find the probability that the second card is an ace given that the first card is an ace. <em>[1]</em></li>" +
    "<li><strong>Two machines (4 marks).</strong> A factory produces circuit boards on two machines. Machine A makes 60% of output with a 2% defect rate; machine B makes 40% of output with a 5% defect rate. A board is picked at random from the day’s output.<br>(a) Find the probability that the board is defective. <em>[2]</em><br>(b) Given that the board is defective, find the probability that it came from machine A. <em>[2]</em></li>" +
    "<li><strong>A discrete random variable (3 marks).</strong> The random variable \\(X\\) takes values \\(0,1,2,3\\) with \\(P(X=0)=0.4\\), \\(P(X=1)=0.3\\), \\(P(X=2)=k\\), \\(P(X=3)=0.1\\).<br>(a) Find \\(k\\). <em>[1]</em><br>(b) Compute \\(E[X]\\) and \\(\\operatorname{Var}(X)\\). <em>[2]</em></li>" +
    "<li><strong>A first density (3 marks).</strong> The random variable \\(X\\) has density \\(f(x)=cx\\) for \\(0\\leq x\\leq 2\\) and \\(f(x)=0\\) otherwise.<br>(a) Find \\(c\\). <em>[1]</em><br>(b) Find \\(P(X\\leq 1)\\). <em>[1]</em><br>(c) Compute \\(E[X]\\), giving an exact fraction. <em>[1]</em></li>" +
    "</ol>",
  markScheme: "<h3>Mark scheme (20 marks)</h3><ol>" +
    "<li><strong>(3)</strong> (a) B1 for \\(5!=120\\). (b) B1 for \\(\\binom{8}{3}=56\\). (c) A1 for \\(\\binom{5}{3}/\\binom{8}{3}=\\tfrac{10}{56}=\\tfrac{5}{28}\\).</li>" +
    "<li><strong>(4)</strong> (a) A1 for \\(\\tfrac{6}{36}=\\tfrac16\\). (b) A1 for \\(\\tfrac{6}{36}=\\tfrac16\\) (counts 3+2+1 for sums 10, 11, 12). (c) M1 for \\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\) with \\(P(B)=\\tfrac{11}{36}\\) and \\(P(A\\cap B)=\\tfrac{2}{36}\\); A1 for \\(\\tfrac{15}{36}=\\tfrac{5}{12}\\).</li>" +
    "<li><strong>(3)</strong> (a) M1 for the multiplication rule \\(\\tfrac{4}{52}\\times\\tfrac{3}{51}\\); A1 for \\(\\tfrac{1}{221}\\). (b) B1 for \\(\\tfrac{3}{51}=\\tfrac{1}{17}\\).</li>" +
    "<li><strong>(4)</strong> (a) M1 for the law of total probability \\(0.6\\times0.02+0.4\\times0.05\\); A1 for \\(0.032\\). (b) M1 for Bayes’ rule \\(\\tfrac{0.012}{0.032}\\); A1 for \\(0.375\\).</li>" +
    "<li><strong>(3)</strong> (a) B1 for \\(k=0.2\\) via the normalisation condition. (b) A1 for \\(E[X]=1.0\\); A1 for \\(\\operatorname{Var}(X)=E[X^2]-(E[X])^2=2.0-1.0=1.0\\).</li>" +
    "<li><strong>(3)</strong> (a) B1 for \\(c=\\tfrac12\\) from \\(\\int_0^2 cx\\,dx=1\\). (b) A1 for \\(\\tfrac14\\). (c) A1 for \\(E[X]=\\tfrac43\\).</li>" +
    "</ol>",
  solutionsHtml: "<h3>Model solutions</h3><ol>" +
    "<li><p><strong>(a)</strong> By the multiplication principle, the first position can be filled in 5 ways, the second in 4, then 3, 2, 1. Total \\(5!=5\\times4\\times3\\times2\\times1=120\\).</p>" +
    "<p><strong>(b)</strong> Order within the group does not matter, so use combinations: \\(\\binom{8}{3}=\\dfrac{8!}{3!\\,5!}=\\dfrac{8\\times7\\times6}{6}=56\\).</p>" +
    "<p><strong>(c)</strong> Each of the 56 groups is equally likely (classical probability). All-women groups: \\(\\binom{5}{3}=10\\). So \\(P=\\dfrac{10}{56}=\\dfrac{5}{28}\\approx0.1786\\).</p></li>" +
    "<li><p><strong>(a)</strong> The sample space has \\(36\\) equally likely ordered pairs. Sum 7 arises from \\((1,6),(2,5),(3,4),(4,3),(5,2),(6,1)\\) — 6 outcomes. \\(P=\\tfrac{6}{36}=\\tfrac16\\).</p>" +
    "<p><strong>(b)</strong> Sum 10: \\((4,6),(5,5),(6,4)\\) — 3 outcomes. Sum 11: \\((5,6),(6,5)\\) — 2. Sum 12: \\((6,6)\\) — 1. Total \\(6\\) outcomes, so \\(P=\\tfrac{6}{36}=\\tfrac16\\).</p>" +
    "<p><strong>(c)</strong> \\(P(A)=\\tfrac{6}{36}\\). For \\(B\\), count the complement: no die shows a 6 in \\(5\\times5=25\\) outcomes, so \\(|B|=36-25=11\\) and \\(P(B)=\\tfrac{11}{36}\\) (complement rule). \\(A\\cap B\\): sum 7 with a 6 present means \\((1,6)\\) or \\((6,1)\\), so \\(P(A\\cap B)=\\tfrac{2}{36}\\). By inclusion–exclusion: \\(P(A\\cup B)=\\tfrac{6}{36}+\\tfrac{11}{36}-\\tfrac{2}{36}=\\tfrac{15}{36}=\\tfrac{5}{12}\\).</p></li>" +
    "<li><p><strong>(a)</strong> By the multiplication rule for dependent events, \\(P(\\text{both aces})=P(\\text{first ace})\\times P(\\text{second ace}\\mid\\text{first ace})=\\tfrac{4}{52}\\times\\tfrac{3}{51}=\\tfrac{12}{2652}=\\tfrac{1}{221}\\approx0.0045\\).</p>" +
    "<p><strong>(b)</strong> After one ace is removed, 3 aces remain among 51 cards: \\(P=\\tfrac{3}{51}=\\tfrac{1}{17}\\approx0.0588\\).</p></li>" +
    "<li><p><strong>(a)</strong> Let \\(D\\) be “defective”. The machines partition the output, so by the law of total probability: \\(P(D)=P(D\\mid A)P(A)+P(D\\mid B)P(B)=0.02\\times0.6+0.05\\times0.4=0.012+0.020=0.032\\).</p>" +
    "<p><strong>(b)</strong> By Bayes’ rule: \\(P(A\\mid D)=\\dfrac{P(D\\mid A)P(A)}{P(D)}=\\dfrac{0.012}{0.032}=0.375\\). Although A makes most of the output, its lower defect rate means it accounts for under half of the defectives.</p></li>" +
    "<li><p><strong>(a)</strong> Probabilities must sum to 1 (normalisation): \\(0.4+0.3+k+0.1=1\\), so \\(k=1-0.8=0.2\\).</p>" +
    "<p><strong>(b)</strong> By the definition of expectation: \\(E[X]=0\\times0.4+1\\times0.3+2\\times0.2+3\\times0.1=0+0.3+0.4+0.3=1.0\\). Next, \\(E[X^2]=0\\times0.4+1\\times0.3+4\\times0.2+9\\times0.1=0.3+0.8+0.9=2.0\\). By the variance identity \\(\\operatorname{Var}(X)=E[X^2]-(E[X])^2=2.0-1.0^2=1.0\\).</p></li>" +
    "<li><p><strong>(a)</strong> A density must integrate to 1. By the power rule and the Fundamental Theorem of Calculus: \\(\\int_0^2 cx\\,dx=c\\left[\\tfrac{x^2}{2}\\right]_0^2=c(2-0)=2c\\). Setting \\(2c=1\\) gives \\(c=\\tfrac12\\).</p>" +
    "<p><strong>(b)</strong> \\(P(X\\leq1)=\\int_0^1\\tfrac{x}{2}\\,dx=\\left[\\tfrac{x^2}{4}\\right]_0^1=\\tfrac14\\).</p>" +
    "<p><strong>(c)</strong> \\(E[X]=\\int_0^2 x\\cdot\\tfrac{x}{2}\\,dx=\\int_0^2\\tfrac{x^2}{2}\\,dx=\\left[\\tfrac{x^3}{6}\\right]_0^2=\\tfrac{8}{6}=\\tfrac43\\approx1.333\\). The mean sits right of the interval midpoint because the density puts more weight on larger \\(x\\).</p></li>" +
    "</ol>",
  commonErrors: [
    "Using permutations where order does not matter (or vice versa) — decide whether reordering the selection produces a genuinely different outcome before choosing the formula.",
    "Adding P(A) and P(B) without subtracting P(A and B), which double-counts the overlap.",
    "Treating draws without replacement as independent, e.g. writing (4/52)^2 for two aces.",
    "Inverting the conditional: reporting P(defective | machine A) when the question asks for P(machine A | defective).",
    "Computing Var(X) as E[X^2] alone and forgetting to subtract (E[X])^2.",
    "Forgetting that a density must integrate to 1 over its support, so the constant c is never optional."
  ]
});

/* ---------------------------------------------------------------- */
/* Set 2 — intermediate                                             */
/* ---------------------------------------------------------------- */
EFDS.assessments.problemSets.push({
  id: "ps-probability-2",
  title: "Probability — problem set 2 (intermediate)",
  moduleId: "fc-probability",
  subject: "probability",
  level: "intermediate",
  required: [{ topic: "probability", level: 2 }],
  estMinutes: 55,
  marks: 30,
  difficulty: "intermediate",
  brief: "<p>Six multi-part questions, 30 marks, 45–60 minutes. This set assumes the mechanics of set 1 and adds constrained counting, a base-rate Bayes problem with an interpretation part, transformations of random variables, a joint distribution with an independence check, a full density-to-CDF workflow, and the exponential distribution. Several parts ask you to interpret a number, not only to compute it — one honest sentence scores those marks.</p>",
  questionsHtml: "<ol>" +
    "<li><strong>A constrained committee (5 marks).</strong> A university panel of 4 is to be selected from 6 economists and 5 data scientists.<br>(a) How many panels contain exactly 2 data scientists? <em>[2]</em><br>(b) How many panels contain at least 2 data scientists? <em>[2]</em><br>(c) If the panel is chosen at random, find the probability that it contains at least 2 data scientists. Give an exact fraction. <em>[1]</em></li>" +
    "<li><strong>Fraud alerts and base rates (6 marks).</strong> In a payments system, 0.5% of transactions are fraudulent. A detection model flags a fraudulent transaction with probability 0.98 and flags a legitimate transaction with probability 0.03.<br>(a) Find the probability that a randomly chosen transaction is flagged. <em>[2]</em><br>(b) Find the probability that a flagged transaction is actually fraudulent, to 4 decimal places. <em>[2]</em><br>(c) The model’s designer advertises “98% accuracy on fraud”. In one or two sentences, explain why most flags are nevertheless false alarms, naming the feature of the problem that drives this. <em>[2]</em></li>" +
    "<li><strong>A trader’s daily P&amp;L (6 marks).</strong> A desk models its daily profit \\(X\\) (in £ thousands) as taking values \\(-2, 0, 1, 3\\) with probabilities \\(0.2, 0.3, 0.4, 0.1\\).<br>(a) Compute \\(E[X]\\). <em>[1]</em><br>(b) Compute \\(\\operatorname{Var}(X)\\) and the standard deviation to 4 decimal places. <em>[2]</em><br>(c) The desk’s bonus scheme pays \\(Y=2X+1\\) (in £ thousands). Using the rules for linear transformations, find \\(E[Y]\\) and \\(\\operatorname{Var}(Y)\\). <em>[2]</em><br>(d) In one sentence, compare the standard deviation of \\(X\\) with its mean and state what this says about the reliability of the desk’s average profit. <em>[1]</em></li>" +
    "<li><strong>A joint distribution (5 marks).</strong> The joint probability mass function of \\(X\\in\\{0,1\\}\\) and \\(Y\\in\\{0,1,2\\}\\) is given by the table: \\(p(0,0)=0.12,\\ p(0,1)=0.18,\\ p(0,2)=0.10,\\ p(1,0)=0.18,\\ p(1,1)=0.27,\\ p(1,2)=0.15\\).<br>(a) Find the marginal distributions of \\(X\\) and \\(Y\\). <em>[2]</em><br>(b) Determine, with full justification, whether \\(X\\) and \\(Y\\) are independent. <em>[2]</em><br>(c) Hence write down \\(E[XY]\\) without summing over the whole table, naming the rule you use. <em>[1]</em></li>" +
    "<li><strong>Density, CDF and probability (5 marks).</strong> The random variable \\(X\\) has density \\(f(x)=kx(2-x)\\) for \\(0\\leq x\\leq 2\\) and \\(f(x)=0\\) otherwise.<br>(a) Show that \\(k=\\tfrac34\\). <em>[1]</em><br>(b) Find the cumulative distribution function \\(F(x)\\) for \\(0\\leq x\\leq 2\\). <em>[2]</em><br>(c) Find \\(P(X&gt;1)\\). <em>[1]</em><br>(d) Compute \\(E[X]\\) and explain in one sentence why the answer could have been predicted without integrating. <em>[1]</em></li>" +
    "<li><strong>Waiting for the next trade (3 marks).</strong> The time \\(X\\) (in minutes) between trades in an illiquid bond is modelled as exponential with rate \\(\\lambda=0.5\\), i.e. \\(f(x)=0.5e^{-0.5x}\\) for \\(x\\geq0\\).<br>(a) Find \\(P(X&gt;2)\\) to 4 decimal places. <em>[1]</em><br>(b) Find the median waiting time exactly and to 4 decimal places. <em>[2]</em></li>" +
    "</ol>",
  markScheme: "<h3>Mark scheme (30 marks)</h3><ol>" +
    "<li><strong>(5)</strong> (a) M1 for \\(\\binom{5}{2}\\binom{6}{2}\\); A1 for \\(10\\times15=150\\). (b) M1 for summing the exactly-2, exactly-3 and exactly-4 cases \\(150+60+5\\); A1 for \\(215\\). (c) A1 for \\(\\tfrac{215}{330}=\\tfrac{43}{66}\\).</li>" +
    "<li><strong>(6)</strong> (a) M1 total probability \\(0.005\\times0.98+0.995\\times0.03\\); A1 for \\(0.03475\\). (b) M1 Bayes’ rule \\(\\tfrac{0.0049}{0.03475}\\); A1 for \\(0.1410\\). (c) B1 for identifying the low base rate (prior) of fraud; B1 for the consequence — legitimate transactions are so numerous that even a 3% false-alarm rate swamps the true positives.</li>" +
    "<li><strong>(6)</strong> (a) A1 for \\(E[X]=0.3\\). (b) M1 for \\(E[X^2]=2.1\\) and the identity; A1 for \\(\\operatorname{Var}(X)=2.01\\), sd \\(=1.4177\\). (c) A1 for \\(E[Y]=2(0.3)+1=1.6\\) by linearity; A1 for \\(\\operatorname{Var}(Y)=4\\times2.01=8.04\\) (constants shift, they do not spread). (d) B1 for noting sd \\(\\approx£1.42\\)k is nearly five times the mean \\(£0.3\\)k, so the average is an unreliable guide to any single day.</li>" +
    "<li><strong>(5)</strong> (a) A1 for \\(P(X=0)=0.4,\\ P(X=1)=0.6\\); A1 for \\(P(Y=0)=0.30,\\ P(Y=1)=0.45,\\ P(Y=2)=0.25\\). (b) M1 for checking the factorisation \\(p(x,y)=p_X(x)p_Y(y)\\) across cells; A1 for confirming all six products match, hence independent. (c) B1 for \\(E[XY]=E[X]E[Y]=0.6\\times0.95=0.57\\) by the independence product rule.</li>" +
    "<li><strong>(5)</strong> (a) B1 for \\(\\int_0^2 x(2-x)dx=\\tfrac43\\) so \\(k=\\tfrac34\\). (b) M1 for integrating the density from 0 to \\(x\\); A1 for \\(F(x)=\\tfrac{3x^2}{4}-\\tfrac{x^3}{4}\\). (c) A1 for \\(P(X&gt;1)=1-F(1)=\\tfrac12\\). (d) B1 for \\(E[X]=1\\) with the symmetry justification.</li>" +
    "<li><strong>(3)</strong> (a) A1 for \\(e^{-1}=0.3679\\). (b) M1 for setting \\(F(m)=\\tfrac12\\) and solving with logarithms; A1 for \\(m=2\\ln2=1.3863\\).</li>" +
    "</ol>",
  solutionsHtml: "<h3>Model solutions</h3><ol>" +
    "<li><p><strong>(a)</strong> Choose 2 of the 5 data scientists and 2 of the 6 economists; the choices are independent stages, so multiply (multiplication principle): \\(\\binom{5}{2}\\binom{6}{2}=10\\times15=150\\).</p>" +
    "<p><strong>(b)</strong> “At least 2” splits into disjoint cases, which add: exactly 2 gives 150; exactly 3 gives \\(\\binom{5}{3}\\binom{6}{1}=10\\times6=60\\); exactly 4 gives \\(\\binom{5}{4}\\binom{6}{0}=5\\times1=5\\). Total \\(150+60+5=215\\).</p>" +
    "<p><strong>(c)</strong> All \\(\\binom{11}{4}=330\\) panels are equally likely, so \\(P=\\tfrac{215}{330}=\\tfrac{43}{66}\\approx0.6515\\).</p></li>" +
    "<li><p><strong>(a)</strong> Let \\(Fr\\) be fraud and \\(Fl\\) be flagged. By the law of total probability: \\(P(Fl)=P(Fl\\mid Fr)P(Fr)+P(Fl\\mid Fr^{c})P(Fr^{c})=0.98\\times0.005+0.03\\times0.995=0.0049+0.02985=0.03475\\).</p>" +
    "<p><strong>(b)</strong> By Bayes’ rule: \\(P(Fr\\mid Fl)=\\dfrac{P(Fl\\mid Fr)P(Fr)}{P(Fl)}=\\dfrac{0.0049}{0.03475}=0.1410\\) (4 d.p.).</p>" +
    "<p><strong>(c)</strong> The base rate of fraud is tiny: only 1 transaction in 200 is fraudulent. The 3% false-alarm rate applies to the enormous legitimate majority, generating \\(0.02985\\) of flag probability against only \\(0.0049\\) from genuine fraud — so roughly 86% of flags are false alarms even though the model catches 98% of fraud. The prior dominates the likelihood.</p></li>" +
    "<li><p><strong>(a)</strong> \\(E[X]=(-2)(0.2)+0(0.3)+1(0.4)+3(0.1)=-0.4+0+0.4+0.3=0.3\\), i.e. £300 per day.</p>" +
    "<p><strong>(b)</strong> \\(E[X^2]=4(0.2)+0(0.3)+1(0.4)+9(0.1)=0.8+0+0.4+0.9=2.1\\). By the variance identity: \\(\\operatorname{Var}(X)=2.1-0.3^2=2.1-0.09=2.01\\). Standard deviation \\(=\\sqrt{2.01}=1.4177\\) (4 d.p.).</p>" +
    "<p><strong>(c)</strong> By linearity of expectation, \\(E[Y]=E[2X+1]=2E[X]+1=2(0.3)+1=1.6\\). By the transformation rule \\(\\operatorname{Var}(aX+b)=a^2\\operatorname{Var}(X)\\) — adding a constant shifts every outcome equally and cannot change spread — \\(\\operatorname{Var}(Y)=2^2\\times2.01=8.04\\).</p>" +
    "<p><strong>(d)</strong> The standard deviation (£1.42k) is nearly five times the mean (£0.3k), so day-to-day results are dominated by noise and the average profit says little about any individual day.</p></li>" +
    "<li><p><strong>(a)</strong> Marginals are row and column sums. \\(P(X=0)=0.12+0.18+0.10=0.40\\); \\(P(X=1)=0.18+0.27+0.15=0.60\\). \\(P(Y=0)=0.12+0.18=0.30\\); \\(P(Y=1)=0.18+0.27=0.45\\); \\(P(Y=2)=0.10+0.15=0.25\\).</p>" +
    "<p><strong>(b)</strong> Independence requires \\(p(x,y)=p_X(x)\\,p_Y(y)\\) for every cell. Check all six: \\(0.4\\times0.30=0.12\\); \\(0.4\\times0.45=0.18\\); \\(0.4\\times0.25=0.10\\); \\(0.6\\times0.30=0.18\\); \\(0.6\\times0.45=0.27\\); \\(0.6\\times0.25=0.15\\). Every product matches the table, so \\(X\\) and \\(Y\\) are independent. (One failed cell would have been enough to refute it.)</p>" +
    "<p><strong>(c)</strong> \\(E[Y]=0(0.30)+1(0.45)+2(0.25)=0.95\\) and \\(E[X]=0.6\\). For independent random variables the product rule \\(E[XY]=E[X]E[Y]\\) applies: \\(E[XY]=0.6\\times0.95=0.57\\).</p></li>" +
    "<li><p><strong>(a)</strong> Normalisation: \\(\\int_0^2 x(2-x)\\,dx=\\int_0^2(2x-x^2)\\,dx=\\left[x^2-\\tfrac{x^3}{3}\\right]_0^2=4-\\tfrac83=\\tfrac43\\) (power rule, FTC). For \\(k\\times\\tfrac43=1\\) we need \\(k=\\tfrac34\\), as required.</p>" +
    "<p><strong>(b)</strong> By the definition of the CDF: \\(F(x)=\\int_0^x \\tfrac34 t(2-t)\\,dt=\\tfrac34\\left[t^2-\\tfrac{t^3}{3}\\right]_0^x=\\tfrac34\\left(x^2-\\tfrac{x^3}{3}\\right)=\\tfrac{3x^2}{4}-\\tfrac{x^3}{4}\\) for \\(0\\leq x\\leq2\\), with \\(F(x)=0\\) below 0 and \\(F(x)=1\\) above 2. Check: \\(F(2)=3-2=1\\).</p>" +
    "<p><strong>(c)</strong> By the complement rule: \\(P(X&gt;1)=1-F(1)=1-\\left(\\tfrac34-\\tfrac14\\right)=1-\\tfrac12=\\tfrac12\\).</p>" +
    "<p><strong>(d)</strong> \\(E[X]=\\int_0^2 x\\cdot\\tfrac34x(2-x)\\,dx=\\tfrac34\\int_0^2(2x^2-x^3)\\,dx=\\tfrac34\\left[\\tfrac{2x^3}{3}-\\tfrac{x^4}{4}\\right]_0^2=\\tfrac34\\left(\\tfrac{16}{3}-4\\right)=\\tfrac34\\times\\tfrac43=1\\). The density is symmetric about \\(x=1\\) (replacing \\(x\\) by \\(2-x\\) leaves \\(x(2-x)\\) unchanged), so the mean must sit at the centre of symmetry.</p></li>" +
    "<li><p><strong>(a)</strong> \\(P(X&gt;2)=\\int_2^{\\infty}0.5e^{-0.5x}\\,dx=\\lim_{R\\to\\infty}\\left[-e^{-0.5x}\\right]_2^{R}=0-(-e^{-1})=e^{-1}=0.3679\\) (4 d.p.), taking the limit because the integral is improper.</p>" +
    "<p><strong>(b)</strong> The CDF is \\(F(x)=1-e^{-0.5x}\\). Set \\(F(m)=\\tfrac12\\): \\(1-e^{-0.5m}=\\tfrac12\\), so \\(e^{-0.5m}=\\tfrac12\\). Taking natural logarithms: \\(-0.5m=\\ln\\tfrac12=-\\ln2\\), hence \\(m=2\\ln2=1.3863\\) minutes (4 d.p.). The median is below the mean \\(1/\\lambda=2\\) because the distribution is right-skewed.</p></li>" +
    "</ol>",
  commonErrors: [
    "Counting 'at least 2' by multiplying overlapping cases instead of adding the disjoint exactly-2, exactly-3 and exactly-4 counts.",
    "Reporting the sensitivity P(flag | fraud) as if it were the posterior P(fraud | flag) — the base rate reverses the picture.",
    "Applying Var(aX+b) = a Var(X) instead of a^2 Var(X), or adding b into the variance.",
    "Declaring independence after checking one convenient cell — every cell of the joint table must factorise.",
    "Quoting a CDF without its boundary pieces (0 below the support, 1 above), which breaks later probability calculations.",
    "Solving 1 - e^{-0.5m} = 0.5 by dropping the minus sign inside the logarithm, giving a negative median."
  ]
});

/* ---------------------------------------------------------------- */
/* Set 3 — exam standard                                            */
/* ---------------------------------------------------------------- */
EFDS.assessments.problemSets.push({
  id: "ps-probability-3",
  title: "Probability — problem set 3 (exam standard)",
  moduleId: "fc-probability",
  subject: "probability",
  level: "exam",
  required: [
    { topic: "probability", level: 3 },
    { topic: "definite-integration", level: 3 }
  ],
  estMinutes: 60,
  marks: 40,
  difficulty: "advanced",
  brief: "<p>Four exam-standard questions, 40 marks, 60 minutes, attempted in one sitting under timed conditions. The set assumes both earlier sets and full confidence with definite integration, including improper integrals and integration by parts. Grade yourself with the practice bands 70/60/50/40 (distinction/merit/pass/borderline): these are practice bands for this platform’s self-assessment only, not Imperial College grade boundaries. Show every step — method marks outnumber accuracy marks on the longer parts.</p>",
  questionsHtml: "<ol>" +
    "<li><strong>Auditing a bond portfolio (10 marks).</strong> A fund holds 12 corporate bonds: 4 are rated A and 8 are rated B. A compliance auditor samples 3 bonds at random without replacement.<br>(a) Find the probability that the sample contains no A-rated bond, as an exact fraction. <em>[2]</em><br>(b) Find the probability that the sample contains exactly one A-rated bond. <em>[2]</em><br>(c) Hence find the probability that the sample contains at least one A-rated bond. <em>[1]</em><br>(d) Given that the sample contains at least one A-rated bond, find the probability that it contains exactly one. <em>[2]</em><br>(e) Let \\(N\\) be the number of A-rated bonds in the sample. By writing \\(N\\) as a sum of indicator variables, show that \\(E[N]=1\\). <em>[3]</em></li>" +
    "<li><strong>Credit risk and Bayesian updating (10 marks).</strong> A lender’s book is 70% prime, 25% near-prime and 5% sub-prime borrowers, with one-year default probabilities 0.01, 0.05 and 0.20 respectively.<br>(a) Find the probability that a randomly chosen borrower defaults within one year. <em>[3]</em><br>(b) Given that a borrower has defaulted, find the probability that they were sub-prime, to 4 decimal places. <em>[2]</em><br>(c) Given that a borrower has <em>not</em> defaulted, find the probability that they were prime, to 4 decimal places. <em>[3]</em><br>(d) Sub-prime borrowers are 5% of the book but a far larger share of defaults. In one or two sentences, explain the mechanism, and state one business decision this posterior would inform. <em>[2]</em></li>" +
    "<li><strong>A one-period share model (10 marks).</strong> The one-period return \\(R\\) on a share takes the value \\(+0.08\\) with probability \\(0.55\\) and \\(-0.05\\) with probability \\(0.45\\).<br>(a) Starting from the definition \\(\\operatorname{Var}(X)=E\\left[(X-\\mu)^2\\right]\\) where \\(\\mu=E[X]\\), show that \\(\\operatorname{Var}(X)=E[X^2]-(E[X])^2\\), naming each rule you use. <em>[3]</em><br>(b) Compute \\(E[R]\\). <em>[1]</em><br>(c) Using the identity from (a), compute \\(\\operatorname{Var}(R)\\) exactly and the standard deviation to 4 decimal places. <em>[3]</em><br>(d) An investor puts a fraction \\(w=0.6\\) of her wealth in the share and the rest in a risk-free deposit returning \\(0.02\\), so her portfolio return is \\(R_p=wR+(1-w)(0.02)\\). Find \\(E[R_p]\\) and the standard deviation of \\(R_p\\), and state in one sentence what happened to the risk–return trade-off relative to holding the share alone. <em>[3]</em></li>" +
    "<li><strong>Time to liquidate a position (10 marks).</strong> The time \\(T\\) (in days) needed to liquidate a large position in a thinly traded asset is modelled with density \\(f(t)=c\\,te^{-t/2}\\) for \\(t\\geq0\\) and \\(f(t)=0\\) otherwise.<br>(a) Show that \\(c=\\tfrac14\\). <em>[3]</em><br>(b) Compute \\(E[T]\\). <em>[3]</em><br>(c) Find \\(P(T&gt;2)\\), giving an exact answer and a value to 4 decimal places. <em>[2]</em><br>(d) The desk must liquidate two such positions in assets whose liquidation times are independent, each with this distribution. Find the probability that <em>both</em> take more than 2 days, naming the rule that permits your calculation. <em>[2]</em></li>" +
    "</ol>",
  markScheme: "<h3>Mark scheme (40 marks)</h3><ol>" +
    "<li><strong>(10)</strong> (a) M1 for \\(\\binom{8}{3}/\\binom{12}{3}\\); A1 for \\(\\tfrac{56}{220}=\\tfrac{14}{55}\\). (b) M1 for \\(\\binom{4}{1}\\binom{8}{2}/\\binom{12}{3}\\); A1 for \\(\\tfrac{112}{220}=\\tfrac{28}{55}\\). (c) A1 for \\(1-\\tfrac{14}{55}=\\tfrac{41}{55}\\) by the complement rule. (d) M1 for the conditional-probability quotient with the exactly-one event inside the at-least-one event; A1 for \\(\\tfrac{28}{41}\\). (e) M1 for defining indicators \\(I_j\\) per draw; M1 for \\(P(I_j=1)=\\tfrac{4}{12}\\) by symmetry and linearity of expectation; A1 for \\(E[N]=3\\times\\tfrac13=1\\).</li>" +
    "<li><strong>(10)</strong> (a) M1 for recognising a partition; M1 for the total-probability sum \\(0.70(0.01)+0.25(0.05)+0.05(0.20)\\); A1 for \\(0.0295\\). (b) M1 for Bayes’ rule; A1 for \\(\\tfrac{0.01}{0.0295}=0.3390\\). (c) M1 for \\(P(\\text{no default})=0.9705\\); M1 for Bayes’ rule with the no-default likelihood \\(0.99\\); A1 for \\(\\tfrac{0.693}{0.9705}=0.7141\\). (d) B1 for the mechanism (a 20% default likelihood magnifies a 5% prior twenty-fold in the numerator); B1 for a sensible decision (e.g. pricing, provisioning, or tightening sub-prime origination).</li>" +
    "<li><strong>(10)</strong> (a) M1 for expanding \\((X-\\mu)^2=X^2-2\\mu X+\\mu^2\\); M1 for applying linearity of expectation term by term with \\(\\mu\\) constant; A1 for \\(E[X^2]-2\\mu^2+\\mu^2=E[X^2]-\\mu^2\\). (b) A1 for \\(E[R]=0.0215\\). (c) M1 for \\(E[R^2]=0.004645\\); A1 for \\(\\operatorname{Var}(R)=0.00418275\\); A1 for sd \\(=0.0647\\). (d) A1 for \\(E[R_p]=0.0209\\); A1 for sd \\(=0.6\\times0.064674=0.0388\\) via \\(\\operatorname{Var}(wR+c)=w^2\\operatorname{Var}(R)\\); B1 for noting the mean fell by only 0.06 percentage points while the risk fell by 40%.</li>" +
    "<li><strong>(10)</strong> (a) M1 for integration by parts on \\(\\int te^{-t/2}dt\\) with \\(u=t\\), \\(dv=e^{-t/2}dt\\); M1 for the improper-integral limit with exponential decay dominating; A1 for the integral equalling 4, hence \\(c=\\tfrac14\\). (b) M1 for parts on \\(\\int t^2e^{-t/2}dt\\) reducing to the part-(a) integral; M1 for evaluating the limit at both ends; A1 for \\(E[T]=4\\) days. (c) M1 for \\(\\tfrac14\\left[-(2t+4)e^{-t/2}\\right]_2^{\\infty}\\); A1 for \\(2e^{-1}=0.7358\\). (d) M1 for the independence product rule; A1 for \\(4e^{-2}=0.5413\\).</li>" +
    "</ol>",
  solutionsHtml: "<h3>Model solutions</h3><ol>" +
    "<li><p><strong>(a)</strong> All \\(\\binom{12}{3}=220\\) samples are equally likely. No A-rated bond means all 3 come from the 8 B-rated: \\(\\binom{8}{3}=56\\). So \\(P(N=0)=\\tfrac{56}{220}=\\tfrac{14}{55}\\approx0.2545\\).</p>" +
    "<p><strong>(b)</strong> Choose 1 of the 4 A-rated and 2 of the 8 B-rated (multiplication principle): \\(\\binom{4}{1}\\binom{8}{2}=4\\times28=112\\). So \\(P(N=1)=\\tfrac{112}{220}=\\tfrac{28}{55}\\approx0.5091\\).</p>" +
    "<p><strong>(c)</strong> By the complement rule: \\(P(N\\geq1)=1-P(N=0)=1-\\tfrac{14}{55}=\\tfrac{41}{55}\\approx0.7455\\).</p>" +
    "<p><strong>(d)</strong> The event \\(\\{N=1\\}\\) is contained in \\(\\{N\\geq1\\}\\), so their intersection is \\(\\{N=1\\}\\). By the definition of conditional probability: \\(P(N=1\\mid N\\geq1)=\\dfrac{P(N=1)}{P(N\\geq1)}=\\dfrac{28/55}{41/55}=\\dfrac{28}{41}\\approx0.6829\\).</p>" +
    "<p><strong>(e)</strong> Label the three draws and let \\(I_j=1\\) if draw \\(j\\) is A-rated, \\(0\\) otherwise, so \\(N=I_1+I_2+I_3\\). By symmetry each draw is equally likely to be any of the 12 bonds, so \\(P(I_j=1)=\\tfrac{4}{12}=\\tfrac13\\) and \\(E[I_j]=1\\times\\tfrac13+0\\times\\tfrac23=\\tfrac13\\). Linearity of expectation holds regardless of the dependence between draws: \\(E[N]=E[I_1]+E[I_2]+E[I_3]=3\\times\\tfrac13=1\\), as required. (The draws are dependent, yet no independence was needed — that is the power of linearity.)</p></li>" +
    "<li><p><strong>(a)</strong> The three borrower types partition the book. Let \\(D\\) denote default. By the law of total probability: \\(P(D)=0.70\\times0.01+0.25\\times0.05+0.05\\times0.20=0.007+0.0125+0.010=0.0295\\).</p>" +
    "<p><strong>(b)</strong> By Bayes’ rule: \\(P(\\text{sub}\\mid D)=\\dfrac{P(D\\mid\\text{sub})P(\\text{sub})}{P(D)}=\\dfrac{0.20\\times0.05}{0.0295}=\\dfrac{0.010}{0.0295}=0.3390\\) (4 d.p.).</p>" +
    "<p><strong>(c)</strong> First, \\(P(D^{c})=1-0.0295=0.9705\\) by the complement rule. The no-default likelihood for prime is \\(1-0.01=0.99\\). By Bayes’ rule: \\(P(\\text{prime}\\mid D^{c})=\\dfrac{0.99\\times0.70}{0.9705}=\\dfrac{0.693}{0.9705}=0.7141\\) (4 d.p.).</p>" +
    "<p><strong>(d)</strong> The posterior weight of a group is proportional to prior \\(\\times\\) likelihood: sub-prime’s 0.20 default likelihood is 20 times prime’s 0.01, so its small 5% prior is amplified into a 34% share of defaults. A lender would use this to set risk-based pricing or loss provisions for the sub-prime segment — or to re-examine how much sub-prime origination the book should carry.</p></li>" +
    "<li><p><strong>(a)</strong> Write \\(\\mu=E[X]\\), a constant. Expand the square inside the expectation: \\((X-\\mu)^2=X^2-2\\mu X+\\mu^2\\). Apply linearity of expectation (the expectation of a sum is the sum of expectations, and constants factor out): \\(E[(X-\\mu)^2]=E[X^2]-2\\mu E[X]+\\mu^2\\). Since \\(E[X]=\\mu\\), and the expectation of the constant \\(\\mu^2\\) is \\(\\mu^2\\): \\(\\operatorname{Var}(X)=E[X^2]-2\\mu^2+\\mu^2=E[X^2]-\\mu^2=E[X^2]-(E[X])^2\\), as required.</p>" +
    "<p><strong>(b)</strong> \\(E[R]=0.08\\times0.55+(-0.05)\\times0.45=0.0440-0.0225=0.0215\\), i.e. an expected return of 2.15%.</p>" +
    "<p><strong>(c)</strong> \\(E[R^2]=(0.08)^2\\times0.55+(-0.05)^2\\times0.45=0.0064\\times0.55+0.0025\\times0.45=0.00352+0.001125=0.004645\\). By the identity from (a): \\(\\operatorname{Var}(R)=0.004645-(0.0215)^2=0.004645-0.00046225=0.00418275\\). Standard deviation \\(=\\sqrt{0.00418275}=0.0647\\) (4 d.p.), i.e. 6.47%.</p>" +
    "<p><strong>(d)</strong> By linearity of expectation: \\(E[R_p]=0.6\\times0.0215+0.4\\times0.02=0.0129+0.0080=0.0209\\), i.e. 2.09%. The deposit return is a constant, so \\(\\operatorname{Var}(R_p)=\\operatorname{Var}(0.6R)=0.6^2\\operatorname{Var}(R)=0.36\\times0.00418275=0.00150579\\), giving sd \\(=\\sqrt{0.00150579}=0.0388\\) (4 d.p.) — equivalently \\(0.6\\times0.064674=0.0388\\). The expected return fell only from 2.15% to 2.09% while the standard deviation fell from 6.47% to 3.88%: diluting with the risk-free asset removed 40% of the risk at a cost of 0.06 percentage points of expected return.</p></li>" +
    "<li><p><strong>(a)</strong> Normalisation requires \\(c\\int_0^{\\infty}te^{-t/2}\\,dt=1\\). Integrate by parts with \\(u=t\\), \\(dv=e^{-t/2}dt\\), so \\(du=dt\\), \\(v=-2e^{-t/2}\\): \\(\\int te^{-t/2}dt=-2te^{-t/2}+2\\int e^{-t/2}dt=-2te^{-t/2}-4e^{-t/2}=-(2t+4)e^{-t/2}\\). (Check by differentiating: \\(\\tfrac{d}{dt}\\left[-(2t+4)e^{-t/2}\\right]=-2e^{-t/2}+\\tfrac12(2t+4)e^{-t/2}=te^{-t/2}\\).) The integral is improper, so take a limit: as \\(R\\to\\infty\\), \\((2R+4)e^{-R/2}\\to0\\) because exponential decay dominates linear growth; at \\(t=0\\) the antiderivative equals \\(-4\\). Hence \\(\\int_0^{\\infty}te^{-t/2}dt=0-(-4)=4\\), so \\(c\\times4=1\\) and \\(c=\\tfrac14\\), as required.</p>" +
    "<p><strong>(b)</strong> \\(E[T]=\\tfrac14\\int_0^{\\infty}t^2e^{-t/2}\\,dt\\). Parts with \\(u=t^2\\), \\(dv=e^{-t/2}dt\\), \\(v=-2e^{-t/2}\\): \\(\\int t^2e^{-t/2}dt=-2t^2e^{-t/2}+4\\int te^{-t/2}dt=-2t^2e^{-t/2}+4\\left[-(2t+4)e^{-t/2}\\right]=-(2t^2+8t+16)e^{-t/2}\\). As \\(R\\to\\infty\\) the bracket times \\(e^{-R/2}\\) tends to 0 (exponential decay again); at \\(t=0\\) the antiderivative equals \\(-16\\). So \\(\\int_0^{\\infty}t^2e^{-t/2}dt=0-(-16)=16\\) and \\(E[T]=\\tfrac{16}{4}=4\\) days.</p>" +
    "<p><strong>(c)</strong> Using the antiderivative from (a): \\(P(T&gt;2)=\\tfrac14\\int_2^{\\infty}te^{-t/2}dt=\\tfrac14\\left(0-\\left[-(2\\times2+4)e^{-1}\\right]\\right)=\\tfrac14\\times8e^{-1}=2e^{-1}=\\tfrac{2}{e}=0.7358\\) (4 d.p.). More often than not, liquidation takes longer than 2 days.</p>" +
    "<p><strong>(d)</strong> The two liquidation times are independent, so the independence product rule for events applies: \\(P(T_1&gt;2\\ \\text{and}\\ T_2&gt;2)=P(T_1&gt;2)\\times P(T_2&gt;2)=\\left(\\tfrac{2}{e}\\right)^2=\\tfrac{4}{e^2}=0.5413\\) (4 d.p.). Even with independence, slow liquidations compound: both positions being stuck beyond 2 days is still the most likely single outcome.</p></li>" +
    "</ol>",
  commonErrors: [
    "Multiplying binomial coefficients for 'exactly one A-rated' but dividing by the wrong total, e.g. 12 choose 1 instead of 12 choose 3.",
    "Claiming E[N] needs independence of the draws — linearity of expectation holds under any dependence structure.",
    "Conditioning the wrong way in the credit question: P(default | sub-prime) is given; P(sub-prime | default) must be earned through Bayes' rule.",
    "In the no-default posterior, forgetting to switch the likelihoods to 1 minus the default probabilities.",
    "Treating the risk-free term as a random variable, adding its 'variance' to the portfolio instead of applying Var(wR + c) = w^2 Var(R).",
    "Evaluating the improper integrals without the limit step, or asserting that t e^{-t/2} vanishes at infinity without naming exponential dominance.",
    "Sign slips in the double integration by parts for E[T] — check the antiderivative by differentiating before substituting limits."
  ]
});
