/* module-y1-essential-skills-1.js — lesson registry, flashcards and question
   bank for the "Essential Skills 1: Self-awareness and Effective Collaboration"
   module page. This is a professional-skills module: cards and questions cover
   frameworks and their application, not mathematics. No subject tag is applied
   because the module sits outside the platform's technical subject areas.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y1-essential-skills-1"] = {
  lessons: [
    { id: "y1-essential-skills-1-overview",
      title: "Essential Skills 1: Self-awareness and Effective Collaboration — module overview & core lessons",
      url: "content/year-1/essential-skills-1.html",
      type: "reinforcement",
      estMinutes: 60, difficulty: "introductory",
      required: [],
      recommended: [],
      appliesTopics: [],
      domains: [],
      stretch: false,
      summary: "Emotional intelligence, the Johari window, SBI feedback, the three-conversations model and reflective practice — the professional-skills foundations for group work and early careers." }
  ],
  flashcards: [
    { front: "Emotional intelligence — the four-domain model",
      back: "A two-by-two of recognition vs regulation, self vs others: self-awareness, self-management, social awareness, relationship management. Recognition precedes regulation; self precedes others. Largely uncorrelated with cognitive intelligence.",
      type: "definition" },
    { front: "Johari window — the four quadrants",
      back: "Open (known to self and others), hidden/facade (known to self only), blind spot (known to others only), unknown (known to neither). The blind spot shrinks only through invited feedback; the facade shrinks through appropriate disclosure.",
      type: "definition" },
    { front: "SBI feedback framework",
      back: "Situation (pin the specific moment), Behaviour (what a camera would record — no interpretation), Impact (the concrete effect, owned as your experience). Then stop and let the other person respond before discussing change.",
      type: "definition" },
    { front: "The three types of feedback (Stone & Heen)",
      back: "Appreciation (recognition and encouragement), coaching (help to improve) and evaluation (a rating against standards). Feedback conversations misfire when giver and receiver are operating in different types without saying so — make the type explicit.",
      type: "definition" },
    { front: "The three conversations inside a difficult conversation",
      back: "The 'what happened' conversation (competing stories about facts, intent, blame), the feelings conversation (usually leaking out as tone), and the identity conversation (what this says about me). Escalation happens when the surface argument carries the unacknowledged weight of the deeper layers.",
      type: "definition" },
    { front: "Intent versus impact",
      back: "Their intent (known only to them) does not cancel your impact (known only to you), and vice versa. Escalation is typically two people defending different ones. The repair: report impact without asserting intent, and ask about intent without dismissing impact.",
      type: "definition" },
    { front: "Reflective practice — the assessed loop",
      back: "A regular written cycle: event, my reaction, my interpretation of why, what I would do differently. Narration of events without self-examination is a diary, not reflection — and scores accordingly in the journal assessment.",
      type: "definition" },
    { front: "Psychological safety (Edmondson)",
      back: "A shared team belief that candour is safe: questions, errors and dissent will not be punished. The team-level condition that makes feedback and challenge usable; without it, SBI technique lands on closed ears.",
      type: "definition" }
  ],
  questions: [
    { q: "A colleague wants to shrink their Johari 'blind spot'. The only mechanism that directly does this is:",
      choices: ["Deeper private introspection", "Inviting and receiving feedback from others", "Disclosing more about themselves", "Taking a personality test"],
      answer: 1,
      explain: "The blind spot is by definition invisible to introspection — it contains what others can see and you cannot. Disclosure shrinks the facade (the hidden quadrant), not the blind spot. Personality tests may prompt reflection but supply self-report, which is exactly the channel that failed. Only other people's observations, invited and received non-defensively, carry the missing information." },
    { q: "Which sentence is the best-formed SBI 'Impact' statement?",
      choices: ["\"You don't care about deadlines at all\"",
                "\"When the draft arrived late, I had one evening to review it, and I submitted comments I wasn't confident in\"",
                "\"Everyone thinks you're unreliable\"",
                "\"You need to manage your time better\""],
      answer: 1,
      explain: "Impact is the concrete effect on you, owned as your experience — option (b) states observable consequences without asserting motive. \"Don't care\" is an intent claim; \"everyone thinks\" is an unverifiable ambush; \"you need to\" skips to prescribing change before the person has responded, which SBI deliberately postpones." },
    { q: "In the three-conversations model, a teammate's remark stings far more than its content seems to warrant. The model suggests the extra charge most likely comes from:",
      choices: ["The facts being disputed", "The identity conversation — the remark threatens a self-image such as 'I am competent'", "The other person's poor vocabulary", "Having the conversation in the wrong location"],
      answer: 1,
      explain: "Disproportionate reactions signal that the identity layer is engaged: the remark is being processed not as information but as a verdict on who you are. Noticing this privately restores proportion and lets you respond to the content rather than defend the self-image." },
    { q: "You want candid input on a draft, but replies to \"any feedback?\" keep coming back as \"looks good\". The most effective fix is to:",
      choices: ["Ask more people the same question", "Ask a narrow, specific question such as \"what is the weakest section and why?\"", "Offer to return the favour", "Add a deadline for responses"],
      answer: 1,
      explain: "Broad invitations default to polite appreciation because candour has social cost and no defined target. A narrow question lowers that cost — it licenses the reviewer to criticise one thing, presupposes imperfection exists, and directs attention where a usable answer can form. Volume, reciprocity and deadlines change none of that." },
    { q: "A group agrees a decision in the meeting, but one member repeatedly raises thoughtful objections by message afterwards. Before treating this as obstruction, the working-styles lens suggests first considering that this person:",
      choices: ["Is undermining the group deliberately",
                "May process best through written reflection after meetings, and the group's process gives that style no legitimate outlet",
                "Lacks commitment to the project",
                "Should be excluded from decisions"],
      answer: 1,
      explain: "Some people think aloud in meetings; others reach their real analysis in writing afterwards. A meeting-only decision process treats the first style as the default and converts the second into apparent obstruction. A cheap fix — circulating proposals before meetings, or a 24-hour written-comment window after them — often turns the 'difficult' member into the group's best reviewer. Attribute to process before attributing to character." }
  ]
};
