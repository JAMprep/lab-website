/*
 * All editable site content lives here.
 * Entries marked `sample: true` are placeholders and show a "Sample" tag on the
 * site. Replace them with real content and delete the flag.
 */
window.MATCOM = {
  org: "Matcom Research",
  github: "https://github.com/matcomres",
  email: "", // e.g. "hello@example.org" — when set, contact buttons become mailto links

  // art: rose | lissajous | attractor | waves | spiral | lattice     hue: 0-360
  areas: [
    {
      id: "foundations",
      name: "Mathematical foundations of learning",
      short: "Why learning systems generalise, and when they provably cannot.",
      body: "We study learning as a mathematical object: the geometry of loss landscapes, the dynamics of training, and the limits of what can be inferred from finite data. The goal is theory sharp enough to guide practice.",
      questions: ["What makes a model generalise?", "Which guarantees survive at scale?", "How does structure in data shape what is learnable?"],
      art: "attractor", hue: 228
    },
    {
      id: "optimization",
      name: "Optimisation and algorithms",
      short: "Faster, more reliable methods for problems with hard structure.",
      body: "From convex analysis to combinatorial search, we design algorithms with guarantees, and we look for the structure that makes an intractable problem tractable in the cases that matter.",
      questions: ["Where do worst-case bounds mislead?", "Can learned heuristics keep their guarantees?", "What is the right notion of problem difficulty?"],
      art: "lissajous", hue: 268
    },
    {
      id: "scientific-computing",
      name: "Scientific computing",
      short: "Numerical methods and simulation for the physical world.",
      body: "We build solvers and surrogates for differential equations and large simulations, combining classical numerical analysis with learned components while keeping stability and error under control.",
      questions: ["When can a learned surrogate be trusted?", "How do we preserve conservation laws?", "What accuracy is worth what compute?"],
      art: "waves", hue: 188
    },
    {
      id: "probability",
      name: "Probability and statistics",
      short: "Reasoning under uncertainty, with honest error bars.",
      body: "Uncertainty quantification, high-dimensional inference and stochastic processes. We want methods that say how confident they are, and are right about it.",
      questions: ["How should a model express doubt?", "What can be inferred in high dimensions?", "How do we test claims made by complex models?"],
      art: "spiral", hue: 152
    },
    {
      id: "ai-for-math",
      name: "AI for mathematics",
      short: "Machines as collaborators in conjecture and proof.",
      body: "We explore how learning systems can search for patterns, propose conjectures and assist with formal proof, and how mathematicians can verify and build on what they produce.",
      questions: ["Can a model find a pattern a human missed?", "How do we check machine-found proofs?", "What does useful mathematical intuition look like in a machine?"],
      art: "rose", hue: 318
    },
    {
      id: "discrete",
      name: "Discrete mathematics and computation",
      short: "Graphs, codes and complexity: the combinatorial core.",
      body: "Graph theory, coding theory and computational complexity underpin much of modern computing. We work on the open questions and on the applications they unlock.",
      questions: ["Which structures force hardness?", "How far can randomness be removed?", "What do extremal objects look like?"],
      art: "lattice", hue: 28
    }
  ],

  highlights: [
    {
      sample: true,
      kicker: "Research",
      title: "A geometric view of how training finds simple solutions",
      text: "Tracing the path an optimiser takes through a loss landscape, and what that path says about generalisation.",
      href: "research.html#foundations", art: "attractor", hue: 228
    },
    {
      sample: true,
      kicker: "Method",
      title: "Stable learned solvers for stiff differential equations",
      text: "Pairing a classical integrator with a learned correction, with error bounds that hold.",
      href: "research.html#scientific-computing", art: "waves", hue: 188
    },
    {
      sample: true,
      kicker: "Collaboration",
      title: "Searching for counterexamples in extremal graph theory",
      text: "Using guided search to test open conjectures on small graphs.",
      href: "research.html#ai-for-math", art: "rose", hue: 318
    }
  ],

  publications: [
    { sample: true, title: "Implicit bias of gradient methods on overparameterised models", authors: "Matcom Research", venue: "Preprint", year: 2026, area: "foundations", href: "#" },
    { sample: true, title: "Error-controlled neural surrogates for parabolic PDEs", authors: "Matcom Research", venue: "Preprint", year: 2026, area: "scientific-computing", href: "#" },
    { sample: true, title: "Instance-dependent bounds for first-order methods", authors: "Matcom Research", venue: "Preprint", year: 2026, area: "optimization", href: "#" },
    { sample: true, title: "Calibrated uncertainty for high-dimensional regression", authors: "Matcom Research", venue: "Preprint", year: 2025, area: "probability", href: "#" },
    { sample: true, title: "Guided search for counterexamples in extremal combinatorics", authors: "Matcom Research", venue: "Preprint", year: 2025, area: "ai-for-math", href: "#" },
    { sample: true, title: "Derandomising a family of expander constructions", authors: "Matcom Research", venue: "Preprint", year: 2025, area: "discrete", href: "#" },
    { sample: true, title: "Autoformalisation as a retrieval problem", authors: "Matcom Research", venue: "Technical report", year: 2025, area: "ai-for-math", href: "#" },
    { sample: true, title: "Sharp generalisation bounds from loss-landscape geometry", authors: "Matcom Research", venue: "Technical report", year: 2024, area: "foundations", href: "#" }
  ],

  news: [
    { sample: true, date: "2026-11-12", tag: "Announcement", title: "Introducing Matcom Research", href: "about.html" },
    { sample: true, date: "2026-10-28", tag: "Research", title: "Our research agenda: six open directions", href: "research.html" },
    { sample: true, date: "2026-10-03", tag: "Community", title: "Open problems we would like help with", href: "publications.html" }
  ]
};
