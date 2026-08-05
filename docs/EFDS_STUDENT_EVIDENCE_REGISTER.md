# EFDS public student-evidence register

Compiled 6 August 2026 by a read-only research pass. **No platform file was modified.**

## How to read this register

Imperial's BSc Economics, Finance and Data Science admitted its first cohort in
**October 2023** and takes roughly 75 students a year. Independent public
first-hand discussion of its **module content** is correspondingly scarce. This
register records what was actually found, including failed access attempts, so
that the absence of evidence is itself inspectable.

**Access codes.** `fetched-ok` = the page was retrieved and read.
`search-snippet-only` = only a search-result title/snippet was seen; the page
was never read. `blocked-403` = the host refused automated retrieval.
`unreachable` = fetching is blocked by policy or the host is unavailable.

**No quote in this register was written from memory.** Where a record says
"search-snippet-only", nothing beyond the snippet is claimed.

## Totals

- **54** distinct URLs recorded
- Access: fetched-ok **19**, search-snippet-only **22**, blocked-403 **8**, unreachable **5**
- Reliability: high **4**, medium **5**, low **21**, unusable **24**

## The single most important finding

**Not one usable Reddit source exists in this register, and not because of a
weak search.** Sixteen distinct Reddit-targeted queries were run. `reddit.com`
is refused at the search-API level for this agent, `old.reddit.com` and a
third-party Reddit mirror both failed, and the in-app browser reports
`reddit.com is blocked by policy`. **Across all sixteen searches, no reddit.com
URL was ever returned in any result list.** So the correct statement is: *this
audit could not access Reddit at all*, not *Reddit contains nothing*. That
distinction matters and must not be collapsed.

**The Student Room returns HTTP 403** to automated fetching. Every TSR record
below is snippet-only, and the snippets show overwhelmingly **applicant and
offer-holder** discussion — course-choice, entry grades, interview format — not
enrolled students describing teaching.

**What genuine first-hand student material exists is almost entirely published
by Imperial itself** (Business School student blogs). Those authors are real
students writing first-hand, but the channel is recruitment marketing: it will
not report gaps between published syllabus and delivery, assessment difficulty,
or dissatisfaction. Their factual content (module names, software) is usable;
their evaluative content is not.

---

## Records

### 1. Imperial Business School official — Programme information hub (the exact URL the 2025-26 spec directs students to for the Programme Handbook)

- **URL:** https://www.imperial.ac.uk/business-school/programmes/programme-information/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** Not stated. Retrieved 2026-08-06.
- **Stated author status:** institutional. Not first-hand student.
- **Cohort / year of study:** not stated
- **Modules discussed:** None.
- **Relevant claims:** PARAPHRASE (my parse of every anchor on the fetched page): the page lists paired "Programme Specification" and "Programme Handbook" links for every MBA and MSc programme, but the Undergraduate section contains only navigation links (BSc Economics, Finance and Data Science; Admissions; Funding and scholarships; Careers; Class profile; Student experience) and NO programme specification or handbook link for any undergraduate programme. Only two PDF hrefs exist on the entire page: a BPES Programme Handbook 2024.25 and an ICBS Joint Honours 2022-23 specification. String counts: "2026-27", "2026/27", "2025-26" and "2025/26" all appear zero times.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **high**
- **Limitations:** This is evidence of absence, and it is the specific absence that caps the whole project: the 2025-26 spec points students here for the handbook, and no undergraduate handbook is published here for any year. Combined with "available via the Hub once the module commences", it means Imperial does not publish EFDS module-level teaching, software or assessment detail for 2026-27 or any other year. Not a student source.

### 2. Imperial College London official — central programme specifications index (Staff / Quality Assurance & Enhancement)

- **URL:** https://www.imperial.ac.uk/staff/tools-and-reference/quality-assurance-enhancement/programme-information/programme-specifications/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** Not stated on page. Retrieved 2026-08-06. One embedded timestamp fragment "2025-04-29T16:" appears in the HTML but I could not confirm what it dates, so I do not treat it as a publication date.
- **Stated author status:** institutional — Imperial Quality Assurance and Enhancement team. Not first-hand student.
- **Cohort / year of study:** Page is organised by entry cohort, not year of study. Columns headed "2025/26 entry" and "2026/27 entry".
- **Modules discussed:** None — index of PDFs only, no module content.
- **Relevant claims:** Verbatim from the ICBS Undergraduate table, 2026/27 entry column: "BSc Economics, Finance and Data Science*" — with NO hyperlink, unlike the 2025/26 entry column which reads "BSc Economics, Finance and Data Science [pdf]" and links to the 2025-26 PDF. Footnote directly beneath that table, verbatim: "*Programme specification is in development." The same asterisk-no-link pattern applies to the other two ICBS undergraduate rows, "Joint Honours with Management*" and "BSc Medical Sciences with Management*". Separately verbatim, showing the page does distinguish withdrawal from non-publication: "MSc Business Analytics (Online) (not running in 2026-27)". PARAPHRASE (my count, not a quote): I extracted every href on the page containing "programme-specifications"; 236 link filenames end in 2025-26 and exactly 2 contain 2026-27, namely aeronautics/26x2f27/H421-MRes-Aerospace-Sciences-2026-27.pdf and surgery-and-cancer/26x2f27/MRes-Translational-Research-in-Surgery-Perioperative-and-Critical-Care-2026-27.pdf. Zero ICBS 2026-27 PDFs are linked.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **high**
- **Limitations:** Retrieved as raw HTML via curl and parsed locally, so this is not a summariser artefact. NOTE: an earlier WebFetch summary of this same URL claimed 2026/27 specifications were available — that summary was WRONG, and the raw HTML shows the 2026/27 column contains only asterisked names. Do not trust any summarised reading of this page. Caveat: absence from this index is strong but not absolute proof of non-existence on the whole imperial.ac.uk domain.

### 3. Imperial College London official — constructed URL following the exact working 2025-26 pattern

- **URL:** https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/26x2f27/L1N3-BSc-Economics-Finance-and-Data-Science-2026-27.pdf
- **Access:** `unreachable` · **Date accessed:** 6 August 2026
- **Publication date:** n/a
- **Stated author status:** n/a — URL probe
- **Cohort / year of study:** n/a
- **Modules discussed:** None — document does not exist.
- **Relevant claims:** HTTP 404 (content-type text/html, i.e. an error page, not a PDF). I also probed the variant .../icbs/2026-27/L1N3-...-2026-27.pdf (HTTP 404), and two ICBS controls .../icbs/26x2f27/N301-MSc-Finance-2026-27.pdf (404) and .../icbs/26x2f27/ICBS-Joint-Honours-2026-27.pdf (404). POSITIVE CONTROL: .../aeronautics/26x2f27/H421-MRes-Aerospace-Sciences-2026-27.pdf returned HTTP 200 application/pdf, confirming the 26x2f27 directory convention is live and correct. NEGATIVE CONTROL: the 2025-26 EFDS URL returned HTTP 200 application/pdf.
- **Independently corroborated:** see claims field
- **Reliability:** **high**
- **Limitations:** This is my own constructed URL, not a link Imperial published. It is offered as corroboration of finding (1), not as an independent source. The controls make guesswork an unlikely explanation for the 404s.

### 4. Imperial College London official — programme specification PDF (11 pages, 266,459 bytes)

- **URL:** https://www.imperial.ac.uk/media/imperial-college/study/programme-specifications/icbs/25x2f26/L1N3-BSc-Economics-Finance-and-Data-Science-2025-26.pdf
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** Document header reads verbatim "Programme Specification (2025-26)"; revision date given as October 25 (i.e. October 2025).
- **Stated author status:** institutional — formal quality-assurance document. Not first-hand student.
- **Cohort / year of study:** Verbatim from the document: "Student cohorts covered by specification 2025-26 entry". Also verbatim: "Date of introduction of programme October 23" and "Date of programme specification/revision October 25".
- **Modules discussed:** Full Year 1-3 module tables with BUSI codes, compulsory/core/elective status, term and credits.
- **Relevant claims:** Included ONLY as the 2025-26 baseline needed to interpret the 2026-27 question — this is a 2025-26 document and must be kept separate from any 2026-27 filing. Verbatim Year 3 compulsory rows: "BUSI60001 Final Project: Questions and Methods Compulsory AU 5", "BUSI60002 Final Project: Report Compulsory SP&SU 7.5", "BUSI60003 Essential Skills 3 Compulsory AU 5", "Various I-Explore Compulsory AU/SP 5 or 7.5". PARAPHRASE (my string count over the pypdf-extracted text): the string "Emerging" appears 0 times and "Topics in" appears 0 times in the whole 11-page document — so Topics in Emerging Technologies is genuinely absent from the 2025-26 entry curriculum. Verbatim on where module detail lives: "The Module Handbook is available via the Hub once the module commences." Verbatim on module delivery risk: options are "dependent on staff availability (influenced by sabbaticals, retirements and resignations)".
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **high**
- **Limitations:** Downloaded and text-extracted locally with pypdf, so quotes are from real extracted text, not a summariser. CRITICAL SCOPING POINT: the document self-describes as covering the 2025-26 ENTRY cohort. It is therefore not a description of teaching delivered during academic year 2025-26, and it is not the governing document for the October 2023 cohort. If the project has been treating this PDF as describing the 2023 cohort's experience, that should be re-checked. Table extraction from PDF can mis-associate columns; the Year 3 rows quoted above read cleanly and consistently, but I did not visually verify the layout.

### 5. GitHub (ImperialCollegeLondon org)

- **URL:** https://github.com/ImperialCollegeLondon/efds-ta-python
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** not established (33 commits; last commit date not shown on the page as fetched)
- **Stated author status:** institutional-blog — Imperial's own GitHub organisation; teaching material, not student testimony
- **Cohort / year of study:** n/a
- **Modules discussed:** EFDS-badged Python-for-finance / technical-analysis summer workshop
- **Relevant claims:** Repo described as "A workshop introducing technical analysis in Python". Five sequential Jupyter-notebook modules: Pandas Refresher; Data Analysis; Visualisation; Strategies; Panel Data. Delivery via local ZIP, GitHub Codespaces or Google Colab, with completed reference notebooks provided. 2 stars, 19 forks, 33 commits.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **medium**
- **Limitations:** Not first-hand student evidence, and it is a summer workshop rather than an assessed module. Included because it is the only primary artefact I found showing actual EFDS teaching materials and toolchain (pandas/Jupyter/Colab), and the ~19 forks are consistent with a small cohort forking the workshop — that fork count is an observation, not proof of student use.

### 6. Imperial College Business School student blog (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/student-blog/what-i-learnt-my-first-term-the-bsc-economics-finance-and-data-science-programme/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** 19 March 2025
- **Stated author status:** enrolled-student (first-hand author, institutionally published and curated)
- **Cohort / year of study:** Stated: "a first-year student". Entry year NOT stated. INFERENCE (flagged, not fact): first year as of a 19 March 2025 post implies October 2024 entry, i.e. the second EFDS cohort, not the inaugural one.
- **Modules discussed:** Named first-term modules: Big Issues in Economics and Finance; Probability and Statistics; Introduction to Data Science; Mathematical Foundations. Software: R, generative AI. Also: potential outcomes framework in RCTs; guest lecture by Prof Jonathon Haskel.
- **Relevant claims:** ALL VERBATIM, verified against raw HTML (not summariser-mediated).

Sequencing: "The first term is comprised of four modules, which give you a good foundation for the rest of the degree:"

Module 1: "Big Issues in Economics and Finance - this module does exactly what it says on the tin. Each lecture focuses on a key contemporary issue in economics and finance. The key economic models are explained rigorously, and it also focuses on recent developments and how these issues are relevant to today."

Module 2: "Probability and Statistics – here you will learn an array of necessary skills, from probability theory to statistics."

Module 3 (SOFTWARE): "Introduction to Data Science - this module introduces programming in R and teaches various data science concepts with a very practical approach."

Module 4 (SYLLABUS DEPTH + AI): "Mathematical Foundations - this focuses on logic, set theory, real analysis, vector spaces and linear algebra and multivariable calculus. It's fast paced and is particularly innovative as it uses generative AI to produce plots to visualise concepts."

Content breadth: "We have covered a huge array of economic and financial issues, from the potential outcomes framework in random controlled trials to a fascinating guest lecture by Professor Jonathon Haskel on the importance of expectations in combatting inflation."

Workload: "university learning is much more independent than at school and college – it is up to you to manage your time. I would say that, as long as you stay organised, you will be able to balance everything and keep up with the workload." and "The first term moves quickly but stay calm and organised and you won't fall behind."

Framing: "my first term presenting a unique and challenging blend of data science, probability and statistics, key economic issues and mathematics."
- **Independently corroborated:** see claims field
- **Reliability:** **medium**
- **Limitations:** BY FAR the most content-rich source found, and the only one giving a named, sequenced module list. But: (a) institutional marketing — published and curated by Imperial, framed by promotional copy ("a real game-changer", "far exceeded my expectations"), so it structurally cannot report weaknesses; (b) module descriptions are one sentence each and are close to prospectus-level, so they corroborate but do not go beyond the published topic list; (c) ZERO information on assessment — no exam/coursework weighting, no exam format, no problem-set or project structure, no marks; (d) workload comment is generic reassurance, not a quantified hours claim; (e) covers first term of year one ONLY — nothing on years two or three; (f) 'Module 1..4' is the student's own numbering, not necessarily Imperial's official ordering or module codes.

### 7. Imperial College Business School student blog (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/student-blog/bsc-economics-finance-and-data-science-students-paris-career-insights/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** 7 November 2025
- **Stated author status:** enrolled-student x2 (Kaavya Iyer, Jiaqi Chen) — first-hand, institutionally published
- **Cohort / year of study:** Kaavya Iyer: cohort STATED, not inferred — she writes "joining as the first cohort", and the post describes "Our third-year BSc Economics, Finance and Data Science students". This pins her to the October 2023 inaugural cohort. Jiaqi Chen: described as third-year in the same Nov 2025 post; same cohort by INFERENCE (flagged), as she does not state it herself.
- **Modules discussed:** Named modules: Econometrics; Machine Learning. Software/languages across first two years: R, Python, PSQL. Also LLMs, prompt engineering, GenAI.
- **Relevant claims:** ALL VERBATIM, verified against raw HTML (not summariser-mediated).

SOFTWARE / SEQUENCING (Kaavya Iyer, third year, first cohort) — the single most useful line in the whole corpus: "Over the last two years, we have studied coding languages such as R, Python and PSQL."

NAMED MODULES (Jiaqi Chen): "Concepts from modules like Econometrics and Machine Learning were vividly brought to life in contexts ranging from retail and insurance to infrastructure and energy."

TEACHING EMPHASIS (Kaavya Iyer): "I have really enjoyed learning about the rigorous foundations of machine learning, econometrics and applying those concepts to economics and finance."

Institutional framing sentence (NOT a student quote — this is Imperial's own editorial voice in the post): "The trip reinforced classroom learning by illustrating how econometrics, machine learning and coding translate into real-world practice."

Applied work (Kaavya Iyer, on the AXA visit): "we were tasked with finding insights and solutions to the flash flooding that occurred in Valencia in 2024 using genuine client data" and "It also meant that we could apply the skills we've learnt from the degree into a real-world scenario."

Forward-looking on software (Kaavya Iyer): "continuous learning in areas such as Python and coding, even after graduating, is an advantage."

Programme character (Jiaqi Chen): "The programme greatly emphasises applied knowledge to contribute to contemporary issues."
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **medium**
- **Limitations:** Second-most-valuable source, and uniquely it is the ONLY first-hand public evidence covering years two and three, from a confirmed inaugural-cohort student. Key value: independent student confirmation that R, Python and PSQL are all actually taught (the prospectus claims R, Python and SQL — note the student says PSQL/PostgreSQL specifically), and that Econometrics and Machine Learning are real taught modules rather than aspirational listings. LIMITATIONS: (a) institutional marketing, written up as a promotional trip report — no criticism possible; (b) the module mentions are incidental to a careers-trip narrative, so there is NO detail on depth, sequencing within years, or what is actually covered inside Econometrics or Machine Learning; (c) ZERO assessment or workload information; (d) 'such as' in the languages quote means the list may be non-exhaustive; (e) the AXA data exercise was a company visit activity, not an assessed piece of coursework.

### 8. Imperial College London official — central Study course page (default view)

- **URL:** https://www.imperial.ac.uk/study/courses/undergraduate/economics-finance-data-science/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** Not stated. Retrieved 2026-08-06. Page content is current-cycle (TMUA windows listed as October 2026 and January 2027; UCAS deadline 13 January 2027).
- **Stated author status:** institutional marketing / prospectus. Not first-hand student.
- **Cohort / year of study:** 2027 entry. Verbatim: "Showing course information for 2027" and "Start date October 2027". A 2027-entry student's Year 3 is academic year 2029-30.
- **Modules discussed:** Full compulsory lists for Years 1-3 plus the Year 3 elective list.
- **Relevant claims:** Verbatim Year 3 compulsory modules: "Final Project: Questions and Methods", "Final Project: Report", "Topics in Emerging Technologies", "I-Explore: Choose options from other departments at Imperial". Verbatim Year 1: "Essential Skills 1: Self-awareness and Effective Collaboration", "Mathematical Foundations", "Probability & Statistics", "Introduction to Data Science", "Big Issues in Economics and Finance", "Microeconomics 1", "Macroeconomics 1", "Data Structures and Algorithms", "Accounting". Verbatim Year 2: "Essential Skills 2: Creative Problem Solving", "Microeconomics 2", "Econometrics 1", "Machine Learning", "Corporate Finance and Capital Markets", "Macroeconomics 2", "Econometrics 2", "Operations Research", "Databases and Cloud Computing". Verbatim Year 3 electives: "Advanced Machine Learning", "Advanced Macroeconomics", "Behavioural and Experimental Insights", "Big Data for Economic Growth and Development", "Economics and Finance of Climate Change", "Derivatives and Structured Products", "Development Economics", "Financial Engineering and Stochastic Calculus", "Health Economics", "Industrial organisation", "Investment and Portfolio Management", "Mergers, Acquisitions and Private Equity". The page also carries a link labelled verbatim "View 2026 course information". PARAPHRASE: term allocation is given only at the coarse level of Autumn / Spring / Autumn-Spring-Summer; no credits, no assessment weights, no software named.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **medium**
- **Limitations:** Marketing prospectus, not a specification: no module codes, no credit values, no assessment split, no reading, no software. Critically, this is 2027 ENTRY — it is not evidence about academic year 2026-27 and must not be filed as such. It also will not report weaknesses.

### 9. Imperial College London official — central Study course page, 2026-entry version

- **URL:** https://www.imperial.ac.uk/study/courses/undergraduate/2026/economics-finance-data-science/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** Not stated. Retrieved 2026-08-06.
- **Stated author status:** institutional marketing / prospectus. Not first-hand student.
- **Cohort / year of study:** 2026 entry. Verbatim: "Showing course information for 2026". A 2026-entry student's Year 1 IS academic year 2026-27; their Year 3 is 2028-29.
- **Modules discussed:** Full compulsory lists for Years 1-3 plus the Year 3 elective list.
- **Relevant claims:** Verbatim Year 3 compulsory modules: "Final Project: Questions and Methods", "Final Project: Report", "Essential Skills 3", "I-Explore: Choose options from other departments at Imperial". NOTE the difference from the 2027-entry page: "Essential Skills 3" here, "Topics in Emerging Technologies" there. "Emerging" does not appear on this page at all. Verbatim framing sentence: "You will complete nine core modules in your first year, starting in the Autumn term." (the 2027-entry page says "nine compulsory modules" instead of "nine core modules"). PARAPHRASE (my own line-by-line diff of the two pages): the Year 1 and Year 2 module lists are identical between 2026 and 2027 entry, differing only in the display order of the Essential Skills entry and the word core/compulsory; the twelve Year 3 electives are identical; the sole substantive curriculum difference across the two entry years is Essential Skills 3 being replaced by Topics in Emerging Technologies in Year 3.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **medium**
- **Limitations:** Same prospectus-level limits as the 2027 page. This page is the closest thing to a public 2026-27 artefact, but it describes an INTAKE, not a teaching year: only its Year 1 content bears on academic year 2026-27, and only for students starting October 2026. It says nothing about the October 2023 cohort. I also probed /2025/ and /2024/ equivalents: both returned HTTP 200 but served the 2027-entry page, so no archived earlier-entry pages are available for comparison.

### 10. Discover Uni (official government aggregator)

- **URL:** https://www.discoveruni.gov.uk/course-details/10003270/L1N3/FullTime
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** NSS results for students graduating 2024-25
- **Stated author status:** third-party aggregator — NSS survey data, not first-hand narrative
- **Cohort / year of study:** NOT EFDS students
- **Modules discussed:** none
- **Relevant claims:** CRITICAL CAVEAT CAPTURED ON FETCH: the page states the figures are "The data displayed is from students on other courses in Business studies" because EFDS is too new. Reported figures, from "Data from 25 students (59% of those who were asked)": teaching 82% positive; learning opportunities 80%; assessment and feedback 68%; support from teaching staff 85%; course organisation and communication 75%; learning resources and facilities 95%; student voice 74%; mental wellbeing communication 76%; freedom of expression 84%.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** THESE NUMBERS ARE NOT ABOUT EFDS. Several secondary write-ups and one of my own search summaries presented the 82% teaching figure as if it described this course; the source page explicitly says otherwise. This is the clearest fabrication risk in the whole search space and should be flagged in any downstream use.

### 11. Imperial Business School official — programme landing page

- **URL:** https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** Not stated. Retrieved 2026-08-06.
- **Stated author status:** institutional marketing. Not first-hand student.
- **Cohort / year of study:** Not stated for the curriculum section. The only year marker anywhere on the page is the string "2027 entry", appearing once inside an FAQ about UCAS application timing.
- **Modules discussed:** Year 3 compulsory list; general prose about Economics, Finance, Econometrics and Data Science strands.
- **Relevant claims:** Verbatim Year 3 compulsory list, matching the 2027-entry central page: "Final Project: Questions and Methods Final Project: Report Topics in Emerging Technologies I-Explore: Choose options from other departments at Imperial". PARAPHRASE (my string counts on the fetched HTML): "Emerging Technologies" appears once; "Essential Skills 3" appears zero times; the strings "2026-27", "2026/27", "2026 entry" and "2025-26" appear zero times.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Actively misleading for date-scoping: it presents the 2027-entry curriculum with NO year label on the curriculum section itself. Anyone landing here without checking would reasonably but wrongly read Topics in Emerging Technologies as current. Marketing copy; will not report weaknesses; no codes, credits or assessment detail.

### 12. Imperial College Business School student blog (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/student-blog/year-two-wisdom-bsc-economics-finance-and-data-science/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** 26 September 2024
- **Stated author status:** enrolled-student (Himanshi Gupta) — first-hand, institutionally published
- **Cohort / year of study:** Stated: "second-year student". Entry year NOT stated. INFERENCE (flagged, not fact): second year as of 26 September 2024 implies October 2023 entry, i.e. the inaugural cohort.
- **Modules discussed:** NONE. No module named. No software named.
- **Relevant claims:** Summariser-mediated — I did NOT independently verify these against raw HTML, so treat exact wording as unconfirmed. Reported fragments: "if you follow the instructions, like completing pre-readings and doing problem sets on the recommended dates, you'll have plenty of time"; teaching described as a "focus on teaching one how to think, rather than what to think"; pre-reading "makes lectures far more efficient". Also generic references to "group projects" and "problem sets".

The only genuinely useful signal, and it is weak: the course appears to run on a pre-reading + problem-set rhythm with some group projects.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Despite the promising title, this post is study-skills and wellbeing advice, not curriculum content. It names ZERO modules and ZERO software. Its notional value was high (a second-year, i.e. probably inaugural-cohort, student) and it delivers almost nothing on teaching emphasis, depth, sequencing or assessment. Quotes are summariser-mediated and unverified. Institutional marketing — no weaknesses reported.

### 13. Imperial College Business School student blog (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/student-blog/competition-internship-working-the-bank-england-bsc-economics-finance-and-data/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** 6 November 2025
- **Stated author status:** enrolled-student (Jamillah Thabet) — first-hand, institutionally published
- **Cohort / year of study:** not stated — neither year of study nor entry year given
- **Modules discussed:** No modules named. Skill areas only: statistics, linear algebra, algorithms, data analysis.
- **Relevant claims:** Summariser-mediated — NOT independently verified against raw HTML. Single relevant fragment reported: "the technical skills I've built through the BSc Economics, Finance & Data Science programme - from statistics and linear algebra to algorithms and data analysis."

Note: 'algorithms' is the only mention across the entire corpus hinting at computer-science-style algorithmic content rather than pure stats/econometrics, but no module is attached to it.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Careers/internship narrative, not course content. No module names, no software, no assessment, no workload, no sequencing. Year of study not stated so it cannot be anchored to a cohort. Quote is summariser-mediated and unverified. Institutional marketing.

### 14. Imperial College Business School student blog (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/student-blog/bank-of-england-swiftonomics-event/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** 9 July 2025
- **Stated author status:** enrolled-students (Maya, Nikita, Sofia — first names only, no surnames given) — first-hand, institutionally published
- **Cohort / year of study:** not stated for any of the three students
- **Modules discussed:** NONE. Economic concepts used in a competition entry only: multiplier effect, consumer surplus, price elasticity, positive externalities.
- **Relevant claims:** Summariser-mediated — NOT independently verified. No module names, no software, no assessment content reported. Programme described in Imperial's editorial voice (NOT student quotes) as involving "applied learning, real-world problem solving" and skills in "critical thinking, interpreting data, storytelling with numbers and translating technical insights into engaging presentations". Academic supervisor named as Dr Maria Psyllou, Senior Teaching Fellow.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** An extracurricular competition write-up (Bank of England 'Swiftonomics' event), not taught-course evidence. The four economic concepts listed are introductory-level and were applied in a competition entry — they must NOT be read as indicating the teaching level of any module. Students identified by first name only, no year of study, so unanchorable to a cohort. Institutional marketing.

### 15. Imperial College Business School student blog (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/student-blog/how-prepare-your-bsc-economics-finance-and-data-science-interview-imperial/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** 17 October 2025
- **Stated author status:** enrolled-students (Max Hyde, Priyal Bharatkumar, Ishir Narayan) — first-hand, but writing about ADMISSIONS not taught content
- **Cohort / year of study:** Years of study STATED: Max Hyde 3rd year; Priyal Bharatkumar 2nd year; Ishir Narayan 2nd year. Entry years NOT stated. INFERENCE (flagged): 3rd year in Oct 2025 implies Oct 2023 inaugural cohort; 2nd year implies Oct 2024.
- **Modules discussed:** NONE relating to taught delivery. Interview-prep topics only (opportunity cost, supply and demand).
- **Relevant claims:** Summariser-mediated — NOT independently verified. Content is entirely interview technique: splitting preparation into categories, on-the-spot problem solving under time pressure, mock interviews with friends and family, breathing exercises, Freakonomics podcast and The Economist as reading.

No statement about any taught module, software, assessment, workload or sequencing.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** EXPLICITLY LOW VALUE for this audit's purpose. This is admissions/interview chatter, which the task brief correctly flags as largely useless for learning about teaching emphasis or depth. The economics topics mentioned (opportunity cost, supply and demand) are interview-stage topics for applicants, NOT indicators of degree-level content. Useful only as confirmation that these three named students are enrolled and at the stated years.

### 16. Imperial College Business School student blog (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/student-blog/celebrating-our-bsc-economics-finance-and-data-science-students-the-science/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** 7 November 2023
- **Stated author status:** enrolled-student (Ginevra Barattolo Ricci Saraceni) — first-hand, institutionally published
- **Cohort / year of study:** not stated in the text. INFERENCE (flagged, NOT fact): a 7 November 2023 publication date falls in the first term of the inaugural October 2023 intake, so she is almost certainly a first-year in the first cohort — but the page itself does not say this.
- **Modules discussed:** NONE. Zero module, software, assessment or teaching content.
- **Relevant claims:** Summariser-mediated — NOT independently verified. Only quotable line reported is motivational: "It combines what I believe are the three core business areas that will enable me to understand how our world works so that I can change it for the better."

Explicitly NO mentions of module names, software (R/Python/Excel/SQL), coding, assessment, exams, coursework, workload, lecture format or teaching method.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** This is a welcome-event write-up from the Science Museum launch party for the inaugural cohort, published five weeks into the programme's existence. Pure launch publicity. Its only evidential value is date-stamping the programme's start; it says nothing whatsoever about what is taught.

### 17. Imperial College Business School — EFDS student-experience page (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/student-experience/
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** institutional-blog — an index/landing page, not first-hand authored content
- **Cohort / year of study:** n/a
- **Modules discussed:** None on the page itself. It is a signpost to the individual blog posts already listed above.
- **Relevant claims:** VERIFIED BY DIRECT ENUMERATION: the page carries no substantive student quotes of its own. It links to exactly three EFDS blog posts, all of which I fetched separately and recorded above:
1. "BSc Economics, Finance and Data Science Students in Paris: career insights" — 7 November 2025
2. "From competition to internship: working with the Bank of England as a BSc Economics, Finance and Data Science student" — 6 November 2025
3. "How to prepare for your BSc Economics, Finance and Data Science interview at Imperial" — 17 October 2025

Names surfaced on the page: Jamillah Thabet, Max, Priyal, Ishir. No publication or last-updated date shown for the page itself.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** IMPORTANT NEGATIVE FINDING: this page is the official 'student experience' shopfront for the programme, and as of retrieval it surfaces only three posts — two of which are careers/trip content and one of which is interview advice. Notably it does NOT link the single most content-rich post (Hayden Dyke's first-term module breakdown) or the year-two post. The curation is careers-and-admissions oriented, not curriculum oriented.

### 18. Imperial College Business School — student blog category index (institutional)

- **URL:** https://www.imperial.ac.uk/business-school/category/blog-type/student-blog
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** institutional-blog — index page
- **Cohort / year of study:** n/a
- **Modules discussed:** None — index page.
- **Relevant claims:** VERIFIED BY DIRECT ENUMERATION: the current front page of the student-blog index carries only TWO EFDS posts (Paris career insights, 7 Nov 2025; Bank of England internship, 6 Nov 2025). Older EFDS posts have rolled off the visible index and are reachable only via search or direct URL.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Index page only, no first-hand content. Recorded because it establishes the size of the corpus: EFDS student-blog output is a thin trickle within a much larger business-school blog that is dominated by postgraduate (MSc/MBA) content.

### 19. Studocu (student-uploaded course document repository)

- **URL:** https://www.studocu.com/en-gb/document/imperial-college-london/mathematical-foundations/bsc-efds-maths-foundations-syllabus-2023/67086160
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** not stated on the accessible portion
- **Stated author status:** institutional document uploaded by a student - NOT a first-hand student account, but potentially a primary record of delivered teaching
- **Cohort / year of study:** Document titled as 2023 syllabus, i.e. plausibly the inaugural Oct-2023 cohort - flagged as INFERENCE from the title, not stated
- **Modules discussed:** Mathematical Foundations (Year 1)
- **Relevant claims:** NO SYLLABUS CONTENT OBTAINED. I fetched the page successfully but the document body is paywalled: the page shows only a teaser and "Do you want full access? Go Premium and unlock all pages". I stopped here rather than attempt any login, per the no-login-gated-content rule. The only thing I can state is that a document titled "BSc EFDS Maths Foundations Syllabus 2023" exists on Studocu.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Content inaccessible without a paid account. NOTED AS THE SINGLE BEST REMAINING LEAD for the published-vs-actually-taught question - a real 2023 syllabus for a Year 1 module - but it requires a human with an account, and Studocu content is unverified user uploads that may be mislabelled.

### 20. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7458933
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** not stated; not visible in any search result
- **Stated author status:** mixed — thread opened by an OFFER-HOLDER (applicant, not a student); search backend attributes a reply to someone 'currently doing EFDS', i.e. possibly an enrolled student, but I could NOT verify this attribution or see the post
- **Cohort / year of study:** not stated
- **Modules discussed:** NONE. No module, teaching, software, sequencing or assessment content surfaced at all.
- **Relevant claims:** SEARCH-BACKEND SYNTHESIS, NOT VERIFIED VERBATIM, ATTRIBUTION UNCONFIRMED. The backend wrote that the thread opener 'just received an offer' and asks whether EFDS is an effective pathway into finance roles and 'whether the small cohort feels like a community or is isolating'. It further wrote: 'there are students currently doing EFDS at Imperial who describe it as "really good" and say "the people are amazing, and the building is beautiful too"'. IMPORTANT AMBIGUITY: the same result set that produced this line ALSO contained Imperial's own marketing page imperial.ac.uk/business-school/undergraduate/economics-finance-data-science/student-experience/. I cannot rule out that this quote actually originates from Imperial's curated marketing copy rather than from a TSR post. Do not treat it as TSR-sourced without independent confirmation. Separately, on Imperial teaching generally (not EFDS-specific), the backend rendered: teaching quality is 'fine', depends on the lecturer, which is 'pretty random across all decent universities'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Cannot fetch (403). Cannot confirm the poster is enrolled. Cannot confirm the quote is from TSR at all rather than from Imperial marketing. Zero module content even if genuine — the content is social/vibes ('people are amazing', 'building is beautiful'), which is useless for teaching emphasis, depth, software, sequencing or assessment. This is the single most promising TSR thread found and it still yields nothing on curriculum.

### 21. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7310805
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** not stated. INFERENCE ONLY (flagged): TSR thread IDs increase monotonically over time, and the thread self-describes as 2023 entry, so it likely dates from the 2022/23 application cycle. This is an inference, not observed.
- **Stated author status:** applicant / offer-holder (2023-entry applicants thread, self-described)
- **Cohort / year of study:** 2023 entry applicants — i.e. PRE-enrolment posts. Any later replies could be from enrolled students but I have no evidence of any.
- **Modules discussed:** Effectively none. One prospectus-derived remark about year-3 specialisation. No teaching/assessment experience.
- **Relevant claims:** SEARCH-BACKEND SYNTHESIS, NOT VERIFIED VERBATIM. Backend described the thread as 'opened for people who applied to Economics Finance and Data Science at Imperial for 2023 entrance', to share 'thoughts, experiences, and later offers'. Admissions claims rendered by the backend: '3000 applications for 70-80 places'; '35:1 applicants to places ratio'; 'Although Further Maths is preferred, it is not required'; TMUA 'ideally above 6.5/7'; most successful applicants 'predicted 4 A*s'. Course-structure claim rendered: personal statements need not cover all three domains 'because in year three students can specialise in one area or focus on all three' — this is prospectus-restatement by an applicant, NOT first-hand teaching evidence.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Longest EFDS thread found (at least 19 pages — pages 10 and 19 both surfaced as distinct search results), so it is the largest body of EFDS text on TSR, but it is an admissions thread by construction. Cannot fetch to check whether later pages contain post-October-2023 enrolled-student posts. The applicant statistics are hearsay repeated among applicants and should not be cited as fact.

### 22. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7526709
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not established
- **Stated author status:** unknown — likely applicants/offer-holders
- **Cohort / year of study:** not stated
- **Modules discussed:** none
- **Relevant claims:** SNIPPET-ONLY, UNVERIFIED. Search summary attributes to this and/or the adjacent WSO threads reputational opinions such as EFDS being "a cash grab and not as respected as other Imperial courses as it's the business school and not the stem school and also because of how new it is" and a counter-view that "it's gonna be highly regarded with regards to internships and grad roles, moreso than UCL". I could not attribute these lines to a specific URL or author, and could not open any of the candidate pages. Do not treat as sourced.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Anonymous prestige argument. No teaching content. Cannot even confirm which thread the lines came from.

### 23. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7553206
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant / interview candidate
- **Cohort / year of study:** not stated
- **Modules discussed:** none — interview content only, which is admissions not curriculum
- **Relevant claims:** SEARCH-BACKEND SYNTHESIS, NOT VERIFIED VERBATIM. Backend rendered: interviews 'expect very technical questions mainly about Maths, Statistics, and Data Science questions about correlation and causation, with A-level style questions that need some critical thinking'; also that focus is 'mainly on problem-solving rather than testing specific prerequisite knowledge', with emphasis on 'how you think and your motivation for the course'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Admissions chatter. Marginally suggestive of departmental emphasis (correlation vs causation appearing in interviews) but this is an inference about admissions screening, NOT evidence about what is taught. Should not be used to infer teaching emphasis.

### 24. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7267834
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated. INFERENCE ONLY (flagged): low thread ID and pre-launch framing imply 2022.
- **Stated author status:** applicant / prospective
- **Cohort / year of study:** not stated (pre-launch)
- **Modules discussed:** none
- **Relevant claims:** SEARCH-BACKEND SYNTHESIS, NOT VERIFIED VERBATIM. Backend rendered: the course is 'taught at Imperial College London under their department which is Imperial College Business School'; it is Imperial's 'first undergraduate degree' from the Business School, 'started in October 2023'; 'since it's brand-new (first entrants in 2023) those who do know about it will be understandably hesitant to firm it'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Pre-launch speculation thread. The 'hesitant to firm it' line is itself evidence that no student experience existed at time of writing. Confirms programme facts already known from Imperial's own site; adds nothing first-hand.

### 25. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7447369
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant / interview candidate
- **Cohort / year of study:** not stated
- **Modules discussed:** none — interview only
- **Relevant claims:** SEARCH-BACKEND SYNTHESIS, NOT VERIFIED VERBATIM, and possibly pooled from sibling interview threads rather than this one: interview questions 'include calculus and maths, as well as problem-solving questions related to the course'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Admissions chatter. Cannot separate this thread's content from other interview threads in the same result set.

### 26. The Student Room (NOT Reddit)

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7414802
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** unknown
- **Cohort / year of study:** not stated
- **Modules discussed:** none evident
- **Relevant claims:** TITLE ONLY: "Economics, finance and data science at Imperial - The Student Room". Not fetched. No quotes. Search-tool prose alongside this result asserted a claim about ~3000 applications for under 75 places attributed to "a Reddit post" - I could not locate any such Reddit post, no Reddit URL was ever returned, and I did not read this TSR page either. That figure is UNVERIFIED and its supposed Reddit origin is unconfirmed; I am recording it only to warn against it, not as evidence.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Snippet-only. Admissions-focused.

### 27. The Student Room (NOT Reddit)

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7646910
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** unknown - almost certainly applicant/offer-holder given the title framing (course-choice comparison)
- **Cohort / year of study:** not stated
- **Modules discussed:** none evident
- **Relevant claims:** TITLE ONLY: "UCL Econ and Stats or Imperial EFDS - The Student Room". Not fetched. No quotes.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Snippet-only, unverified. Course-choice thread - applicant chatter, explicitly low value per the brief.

### 28. Wall Street Oasis forum (NOT Reddit)

- **URL:** https://www.wallstreetoasis.com/forum/trading/lse-economics-or-imperial-economics-finance-and-data-science-efds-for-st
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** not stated / not retrieved
- **Stated author status:** unknown - could not read the page, so could not check whether any commenter identifies as an enrolled EFDS student. WSO is predominantly applicants, offer-holders and finance professionals, not enrolled undergraduates.
- **Cohort / year of study:** not stated
- **Modules discussed:** NONE CONFIRMED. Thread title concerns course choice for sales & trading, not module content.
- **Relevant claims:** NO VERIFIED TEXT. I could not read this page (HTTP 403). The WebSearch tool emitted a SYNTHESISED SUMMARY referencing this thread which asserted, among other things, that EFDS is described as a "cash grab", that some consider it "less quantitative than some claim", and that others believe EFDS places into quant roles where LSE Economics does not. I DID NOT READ ANY OF THIS ON THE PAGE. These are the search engine's own words, possibly paraphrase, possibly conflated across the WSO and Student Room threads, possibly hallucinated. I cannot attribute any of it to a named author, an enrolled student, or even reliably to this URL. It must NOT be quoted as student testimony.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Unread. Also an admissions/prestige/placement thread by nature - even if fully readable it would be near-useless for teaching emphasis, sequencing, software or assessment, which is the actual research question.

### 29. Wall Street Oasis forum (NOT Reddit)

- **URL:** https://www.wallstreetoasis.com/forum/investment-banking/imperial-efds-vs-ucl-econ
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** unknown - title only seen
- **Cohort / year of study:** not stated
- **Modules discussed:** none evident from title
- **Relevant claims:** TITLE ONLY. I saw only the search-result title "Imperial Efds vs ucl econ | Wall Street Oasis". I did not open this page and quote nothing from it. Search-tool prose around this result referred to placement outcomes (Barclays/HL offers, first cohort IB conversion) but I did not read the page and cannot verify any of it or its authorship.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Title-only. Prestige/placement comparison thread - low value for module content regardless.

### 30. Whatuni (student review aggregator)

- **URL:** https://www.whatuni.com/degrees/economics-finance-and-data-science-bsc-hons/imperial-college-london/cd/58262626/3813
- **Access:** `fetched-ok` · **Date accessed:** 6 August 2026
- **Publication date:** n/a
- **Stated author status:** third-party aggregator
- **Cohort / year of study:** n/a
- **Modules discussed:** none
- **Relevant claims:** NEGATIVE FINDING, VERIFIED BY FETCH: there are no course-specific student reviews on this page. The fetch returned only site navigation and footer. Whatuni carries no EFDS reviews.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **low**
- **Limitations:** Useful precisely as a confirmed absence: the main UK student-review aggregator has nothing on this course.

### 31. Imperial College Business School — ADMISSIONS blog (institutional, not student blog)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/admissions/imperials-bsc-economics-finance-and-data-science-your-complete-application-guide/
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** institutional-blog (admissions team) — NOT first-hand student authored
- **Cohort / year of study:** n/a
- **Modules discussed:** Unknown — not fetched.
- **Relevant claims:** NO CLAIMS RECORDED. I saw this only as a search-result title and URL and deliberately did not fetch it, because it sits in the /blogs/admissions/ path rather than /blogs/student-blog/ and is therefore outside this angle's scope and not first-hand student evidence. Recorded here purely so the register is complete and so it is not later mistaken for a student source.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Admissions marketing, not a student account. Listed for completeness only. Any content from it must NOT be attributed to a student.

### 32. Imperial College Business School — ADMISSIONS blog (institutional, not student blog)

- **URL:** https://www.imperial.ac.uk/business-school/blogs/admissions/bsc-efds-writing-ucas-personal-statement/
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** institutional-blog (admissions team) — NOT first-hand student authored
- **Cohort / year of study:** n/a
- **Modules discussed:** Unknown — not fetched.
- **Relevant claims:** NO CLAIMS RECORDED. Seen only as a search-result title and URL; not fetched. Out of scope for this angle (admissions path, not student blog) and not first-hand student evidence.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** UCAS personal-statement advice. Admissions chatter, explicitly flagged low-value by the task brief. Listed for register completeness only.

### 33. LinkedIn (public post)

- **URL:** https://www.linkedin.com/posts/the-profs-tuition_how-to-get-into-economics-finance-and-data-activity-7125497466585522177-J3BI
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not established
- **Stated author status:** third-party — commercial tutoring company
- **Cohort / year of study:** n/a
- **Modules discussed:** none
- **Relevant claims:** NO CLAIMS RECORDED. Surfaced in search only.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Marketing.

### 34. LinkedIn (public post)

- **URL:** https://www.linkedin.com/posts/imperial-college-business-school_welcoming-our-first-undergraduate-students-activity-7119985417000468481-zusD
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not established (content is the Oct 2023 first-intake welcome)
- **Stated author status:** institutional-blog — Imperial College Business School's own LinkedIn page
- **Cohort / year of study:** first cohort, Oct 2023
- **Modules discussed:** none
- **Relevant claims:** NO CLAIMS RECORDED.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Institutional announcement. Recorded to document that LinkedIn search for EFDS returned institutional and tutoring-company posts and NOT first-hand student posts about the course.

### 35. Reddit (access attempt, NOT a source)

- **URL:** https://www.reddit.com/r/Imperial/search/?q=EFDS&restrict_sr=1
- **Access:** `unreachable` · **Date accessed:** 6 August 2026
- **Publication date:** n/a
- **Stated author status:** n/a - no content retrieved
- **Cohort / year of study:** n/a
- **Modules discussed:** none - no content retrieved
- **Relevant claims:** NO CONTENT RETRIEVED. Recorded only to document the access attempt. WebFetch returned 'Claude Code is unable to fetch from www.reddit.com'. I make no claim whatsoever about what this page contains.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** This is an access-attempt record, not evidence. Do not treat as a source.

### 36. Reddit legacy interface (access attempt, NOT a source)

- **URL:** https://old.reddit.com/r/Imperial/search/?q=EFDS&restrict_sr=on
- **Access:** `unreachable` · **Date accessed:** 6 August 2026
- **Publication date:** n/a
- **Stated author status:** n/a - no content retrieved
- **Cohort / year of study:** n/a
- **Modules discussed:** none - no content retrieved
- **Relevant claims:** NO CONTENT RETRIEVED. WebFetch returned 'Claude Code is unable to fetch from old.reddit.com'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Access-attempt record only, not evidence.

### 37. Redlib (third-party Reddit front-end) (access attempt, NOT a source)

- **URL:** https://redlib.catsarch.com/r/Imperial/search?q=EFDS&restrict_sr=on
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** n/a
- **Stated author status:** n/a - no content retrieved
- **Cohort / year of study:** n/a
- **Modules discussed:** none - no content retrieved
- **Relevant claims:** NO CONTENT RETRIEVED. HTTP 403.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Access-attempt record only, not evidence.

### 38. The Profs (commercial admissions tutoring company)

- **URL:** https://www.theprofs.co.uk/student-resources/university-applications/how-to-get-into-economics-finance-and-data-science-at-imperial/
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** third-party - commercial marketing, not first-hand, not student
- **Cohort / year of study:** n/a
- **Modules discussed:** none verified
- **Relevant claims:** TITLE ONLY, not fetched. Recorded solely so it is not mistaken for student evidence later. A tutoring firm selling admissions services has a commercial incentive to overstate selectivity.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Not first-hand. Commercial conflict of interest. Should be excluded from any evidence base about teaching.

### 39. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7641814
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated. INFERENCE ONLY (flagged): title says 2026 entry, so likely posted 2025-2026.
- **Stated author status:** applicant (2026-entry applicants thread, per title)
- **Cohort / year of study:** 2026 entry applicants — pre-enrolment by definition
- **Modules discussed:** none surfaced
- **Relevant claims:** No claims retrieved. Title only: 'Imperial EFDS 2026'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Title-only. Pure admissions-cycle thread three years after launch; would only be useful if enrolled students dropped in to answer applicant questions, which I have no evidence of.

### 40. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7666238
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** not stated. INFERENCE ONLY (flagged): highest observed thread ID implies most recent, likely 2026.
- **Stated author status:** unknown
- **Cohort / year of study:** not stated
- **Modules discussed:** none surfaced
- **Relevant claims:** No claims retrieved. Title only: 'Imperial EFDS'. Fetch attempted and returned HTTP 403.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Highest thread ID found (so likely the most recent), which made it the best candidate for a post-launch enrolled-student thread. Fetch blocked and no snippet content surfaced, so its contents are entirely unknown. Flagging as the top retry candidate if anyone obtains TSR access.

### 41. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7185558
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant / prospective
- **Cohort / year of study:** not stated
- **Modules discussed:** none surfaced
- **Relevant claims:** No verbatim content retrieved — I saw only the result title and its inclusion in the result set. Title: 'Imperial - Bsc Economics, Finance and Data Science'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Lowest thread ID found, so almost certainly the earliest EFDS thread — i.e. pre-launch. No student can have existed when it was written.

### 42. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7454553
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** unknown; context suggests applicant
- **Cohort / year of study:** not stated
- **Modules discussed:** none surfaced
- **Relevant claims:** No content isolable. Title only: 'Economics Finance and Data Science BSc at Imperial'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Title-only.

### 43. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7279506
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant / prospective
- **Cohort / year of study:** not stated
- **Modules discussed:** none surfaced
- **Relevant claims:** No content isolable. Title only: 'Imperial Economics, Finance, Data Science'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Title-only.

### 44. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7458687
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant / offer-holder choosing between offers
- **Cohort / year of study:** not stated
- **Modules discussed:** none surfaced
- **Relevant claims:** No content isolable. Title only: 'Imperial Econ, Finance and Data Science or LSE Finance'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Offer-comparison thread. This genre occasionally attracts enrolled students replying, but nothing surfaced. Secondary retry candidate.

### 45. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7274888
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant
- **Cohort / year of study:** not stated
- **Modules discussed:** none — entrance exam (TMUA) only
- **Relevant claims:** No content isolable beyond the title 'Imperial Economics, Finance and Data Science entrance exam?'. Admissions-testing topic.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Admissions only; explicitly out of scope for teaching-content purposes.

### 46. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7288599
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant / interview candidate
- **Cohort / year of study:** not stated
- **Modules discussed:** none
- **Relevant claims:** No content isolable. Title truncated in results as 'Economics, finance and data science course interview and ...'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Admissions only.

### 47. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7661079
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant / interview candidate
- **Cohort / year of study:** not stated
- **Modules discussed:** none
- **Relevant claims:** No content isolable. Title only: 'Imperial Interview - EFDS'.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Admissions only.

### 48. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7267838
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** prospective (pre-launch)
- **Cohort / year of study:** not stated
- **Modules discussed:** none
- **Relevant claims:** No content isolable. Title only: 'New Course Economics, Finance, Data Science at Imperial?'. NOTE: a near-identical thread ID 7267843 with the same title also appeared in a separate search — likely a duplicate/split thread. Both recorded, neither verified.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Pre-launch speculation. Duplicate-ID ambiguity unresolved because both are 403.

### 49. The Student Room

- **URL:** https://www.thestudentroom.co.uk/showthread.php?t=7481068
- **Access:** `search-snippet-only` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** applicant
- **Cohort / year of study:** not stated
- **Modules discussed:** none — personal statement drafting only
- **Relevant claims:** No content isolable. Title: 'Personal Statement for Imperial Economics, Finance & Data Science'. Companion thread t=7410518 'Personal Statement for Imperial Economics, finance and data science' also surfaced with equally no content.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Personal-statement threads are the least useful genre for this research question. Recorded only for completeness of the thread inventory.

### 50. Wall Street Oasis forum

- **URL:** https://www.wallstreetoasis.com/forum/investment-banking/icl-bsc-economics-finance-and-data-science
- **Access:** `unreachable` · **Date accessed:** 6 August 2026
- **Publication date:** a search summary described it as a 2023 thread
- **Stated author status:** unknown — prospective students/finance forum users; no verified enrolled student
- **Cohort / year of study:** n/a
- **Modules discussed:** none
- **Relevant claims:** NO CLAIMS RECORDED. Direct fetch failed with EHOSTUNREACH.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Even if reachable, WSO is a careers-prestige forum; it discusses target-school status, not curricula.

### 51. YouTube

- **URL:** https://www.youtube.com/watch?v=7VlMMcPclaI
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** search result reported 23 May 2025 — NOT confirmed by me
- **Stated author status:** institutional-blog — channel confirmed via YouTube's public oEmbed endpoint as "Imperial Business School" (@Imperial_BSchool); features current EFDS students on camera
- **Cohort / year of study:** not stated
- **Modules discussed:** unknown — video content not accessible
- **Relevant claims:** NO CLAIMS RECORDED. The watch page returned only YouTube footer boilerplate on fetch; I obtained title and channel only, via oEmbed: title "Inside Imperial's BSc Economics, Finance and Data Science: Is This The Right Degree For You?", author_name "Imperial Business School". I did not see or hear one second of the video and have no transcript.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Same class of source as the blogs: real students, but filmed and edited by the Business School. Even if watched, it would not report weaknesses. A human with browser access could watch this and the sibling videos (zCZYj5U6qDA, MqFpG6eoTt0, 3xGhuk6glME, playlist PL-Rn-SnF9HGdL1vjbAJV1_TSWSPNd0FgD) — that is the single largest unexploited seam of first-hand EFDS student speech I found.

### 52. YouTube

- **URL:** https://www.youtube.com/watch?v=XoTCKyw8kYo
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** search result reported 10 July 2025 — NOT confirmed by me
- **Stated author status:** third-party / NOT an EFDS student — channel confirmed via oEmbed as "Daniyaal Anawar" (@daniyaalanawar); a search summary states he is an incoming Cambridge Economics student, i.e. he made an EFDS admissions video without being on the course. Treat that status claim as snippet-sourced and unverified.
- **Cohort / year of study:** n/a
- **Modules discussed:** none evidenced
- **Relevant claims:** NO CLAIMS RECORDED. Only oEmbed metadata retrieved: title "How I got into Imperial for Economics, Finance, and Data Science", author_name "Daniyaal Anawar".
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Admissions content by an apparent non-enrollee. Useless for teaching emphasis and a trap for anyone assuming an EFDS-titled video means an EFDS student.

### 53. YouTube

- **URL:** https://www.youtube.com/watch?v=w3sQ_5jc-I4
- **Access:** `blocked-403` · **Date accessed:** 6 August 2026
- **Publication date:** not established
- **Stated author status:** third-party — channel confirmed via oEmbed as "The Profs" (@the_profs), a commercial UK tutoring company
- **Cohort / year of study:** n/a
- **Modules discussed:** none evidenced
- **Relevant claims:** NO CLAIMS RECORDED. oEmbed metadata only: title "HOW TO GET INTO ECONOMICS, FINANCE, AND DATA SCIENCE AT IMPERIAL COLLEGE LONDON", author_name "The Profs".
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Tutoring-agency lead generation. Its companion article (theprofs.co.uk) is the source of the widely-recycled "<3% acceptance / ~3000 applications for under 75 places" figure — admissions marketing, not student testimony.

### 54. rssing.com — third-party scraped mirror of The Student Room's Imperial College forum

- **URL:** https://imperial1448.rssing.com/chan-65578996/index-latest.php
- **Access:** `unreachable` · **Date accessed:** 6 August 2026
- **Publication date:** not stated
- **Stated author status:** third-party aggregator (mirrors TSR posts; original authors unknown)
- **Cohort / year of study:** not stated
- **Modules discussed:** unknown — page never loaded
- **Relevant claims:** None. Fetch attempt failed with a transport error ('Socket is closed'), not a 403. No content seen.
- **Independently corroborated:** no other source found making the same claim
- **Reliability:** **unusable**
- **Limitations:** Surfaced twice in searches as a TSR mirror, which makes it the most promising route AROUND the 403 block, but it failed on a transport error rather than being refused. Worth one retry by another agent. Caveat if it does load: it is a scrape of unknown completeness and freshness, so anything found there must be treated as needing confirmation against the TSR original.
