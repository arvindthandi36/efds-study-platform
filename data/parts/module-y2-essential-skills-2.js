/* module-y2-essential-skills-2.js — lesson registry, flashcards and question
   bank for the "Essential Skills 2: Emotional Intelligence in the Workplace"
   module page. This is a professional-skills module: cards and questions cover
   frameworks and their application, not mathematics. No subject tag is applied
   because the module sits outside the platform's technical subject areas.
   Concatenated into data/generated.js by tools/build.py. */
window.EFDS = window.EFDS || {};
EFDS.moduleData = EFDS.moduleData || {};
EFDS.moduleData["y2-essential-skills-2"] = {
  lessons: [
    { id: "y2-essential-skills-2-overview",
      title: "Essential Skills 2: Emotional Intelligence in the Workplace — module overview & core lessons",
      url: "content/year-2/essential-skills-2.html",
      type: "reinforcement",
      estMinutes: 60, difficulty: "intermediate",
      required: [],
      recommended: [],
      appliesTopics: [],
      domains: [],
      stretch: false,
      summary: "Self-awareness with the Johari window and Gibbs' reflective cycle, SBI feedback and difficult conversations, and Thomas–Kilmann conflict modes — applied to group work, peer review and the assessed reflective journal." }
  ],
  flashcards: [
    { front: "Emotional intelligence (EI)",
      back: "The ability to perceive, understand, regulate and use emotions — your own and others' — in the service of effective action; commonly organised into self-awareness, self-management, social awareness and relationship management. Developable through practice and feedback, and a complement to analytical ability, not a replacement.",
      type: "definition" },
    { front: "Johari window — quadrants and levers",
      back: "Open (known to self and others), blind spot (others see it, you do not), hidden (you know and conceal), unknown (nobody yet sees). Two levers move the boundaries: inviting feedback shrinks the blind spot; judicious self-disclosure shrinks the hidden area. The module's peer review is institutionalised blind-spot shrinking.",
      type: "definition" },
    { front: "Gibbs' reflective cycle — the six stages",
      back: "Description (what happened, factually), Feelings (what you felt and when), Evaluation (what went well and badly), Analysis (why — what was driving whom), Conclusion (what you would do differently), Action plan (what you will do next time, specifically). Analysis is where marks and growth both live; most weak journals stall at Description.",
      type: "definition" },
    { front: "SBI feedback structure",
      back: "Situation (anchor the moment), Behaviour (what the person observably did — camera-level, no motives), Impact (the concrete effect). It deliberately omits accusations of intent: intent is unobservable and defended hardest, while impact is what the other person usually did not see and can accept.",
      type: "definition" },
    { front: "Receiving feedback well",
      back: "Treat delivery and content as separate channels: extract the observation even from clumsy criticism, ask for the situation and behaviour if given only a verdict, and respond with what you will do rather than why it happened. A clumsy critic may be your only source for a real blind spot.",
      type: "definition" },
    { front: "Thomas–Kilmann conflict modes",
      back: "Two axes — assertiveness and cooperativeness — give five modes: competing, collaborating, compromising, avoiding, accommodating. No mode is always right; most people run one default indiscriminately. Skill is the match: collaborate when issue and relationship both matter, compete on safety or ethics, avoid only to let emotions cool.",
      type: "definition" },
    { front: "Positions versus interests",
      back: "Positions are stated demands ('I want the modelling section'); interests are the needs underneath ('I need something CV-worthy'). Positions often conflict where interests do not — collaboration lives in the interest space, which is why reframing from demands to needs unlocks stuck negotiations.",
      type: "definition" },
    { front: "Emotional granularity",
      back: "Naming emotions precisely rather than by category: 'stressed' is a category, while anxiety about a deadline, irritation at a teammate and embarrassment about preparation are observations. Precision is trainable, and it is the raw material of both self-regulation and an honest journal.",
      type: "definition" },
    { front: "Psychological safety",
      back: "A group climate in which raising concerns, admitting errors and asking questions is not punished — the strongest known predictor of team learning, and the team-level condition that makes feedback and challenge usable at all.",
      type: "definition" }
  ],
  questions: [
    { q: "In Gibbs' reflective cycle, which stage do weak journal entries most often stall at, and which stage carries the analytical weight that assessment rewards?",
      choices: ["Stall at Feelings; weight in Description",
                "Stall at Description; weight in Analysis",
                "Stall at Action plan; weight in Evaluation",
                "Stall at Analysis; weight in Conclusion"],
      answer: 1,
      explain: "The two standard failure modes are pure diary ('we met, it was fine') and pure verdict ('the meeting was a disaster') — both are stuck at Description or a compressed Evaluation, recording events without examining them. The Analysis stage — why things happened, what was driving whom — is where genuine reflection and marks both live, because it is the stage that converts an event into something learnable. The Action plan matters too, but only if the analysis beneath it is real." },
    { q: "The SBI feedback structure deliberately omits one thing. Which, and why?",
      choices: ["The impact on you, because it sounds self-centred",
                "The specific situation, because generality feels fairer",
                "Any claim about the person's intent, because intent is unobservable and is the part people defend hardest",
                "The observed behaviour, because describing it feels accusatory"],
      answer: 2,
      explain: "SBI keeps feedback at camera level: a specific Situation, the observable Behaviour, and the concrete Impact. What it excludes is the diagnosis of motive ('you don't take this seriously') — intent cannot be observed, and accusing it converts a solvable behaviour problem into an unwinnable character trial. Impact, by contrast, is the part the other person usually did not see and can accept. Situation, behaviour and impact are all retained — they are the structure's three named components." },
    { q: "You and a teammate disagree strongly over the analytical approach for a joint section, and you will be working together for several more months. In Thomas–Kilmann terms, the situation calls for:",
      choices: ["Competing — push your approach through",
                "Avoiding — park it and hope it becomes irrelevant",
                "Collaborating — surface both sides' underlying interests and design an approach that addresses them",
                "Accommodating — adopt their approach to keep the peace"],
      answer: 2,
      explain: "High stakes on the issue and on the relationship is the collaborating quadrant: move from positions (my method versus yours) to interests (rigour, workload, what each of you can defend) and design against those. Competing wins the section but spends months of remaining teamwork; accommodating trades a possibly better analysis for quiet resentment; avoiding leaves a live technical disagreement to resurface at the deadline, when no good mode is available." },
    { q: "Why does the module's advice say to start the reflective journal in week one rather than reconstructing it near the deadline?",
      choices: ["Because early entries are graded more leniently",
                "Because the assessment rewards evidence of change over time, and change needs a baseline — and reconstructed reflection reads as reconstructed",
                "Because the journal must cover a fixed number of pages",
                "Because later entries are not accepted for submission"],
      answer: 1,
      explain: "The journal's value — and its assessment — lies in showing genuine observation of your own behaviour changing across the year, which requires a week-one baseline to measure against. Backloaded journals fail twice: reflection written in one sitting reads as performance rather than observation, and twenty minutes weekly beats five hours in the final week in both grade and value. There is no page quota or differential leniency; consistency is the mechanism." },
    { q: "A colleague wants to shrink the 'blind spot' quadrant of their Johari window. The mechanism that directly does this is:",
      choices: ["More private introspection",
                "Inviting and receiving feedback from others",
                "Disclosing more about themselves",
                "Avoiding situations that trigger the unknown quadrant"],
      answer: 1,
      explain: "The blind spot contains what others can see and you cannot — by definition it is invisible to introspection, which is exactly the channel that failed. Disclosure shrinks the hidden quadrant (what you know and conceal), not the blind spot. Only other people's observations, invited and received non-defensively, carry the missing information — which is why the module institutionalises the process as an assessed peer review." }
  ]
};
