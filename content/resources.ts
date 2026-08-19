// Resources & Roadmaps content. Roadmaps are ordered reading paths per topic;
// resourceGroups are curated external links; courses are placeholders for
// IIT Patna course notes the club will add. Edit freely to grow the library.

import type { CategoryColor } from "@/lib/categories";

export interface RoadmapStep {
  title: string;
  detail: string;
  href?: string; // a canonical resource (internal path or external URL)
}

export interface Roadmap {
  id: string;
  topic: string;
  glyph: string;
  color: CategoryColor;
  blurb: string;
  steps: RoadmapStep[];
}

export const roadmaps: Roadmap[] = [
  {
    id: "analysis",
    topic: "Real Analysis",
    glyph: "∫",
    color: "accent",
    blurb: "From calculus to rigour: limits, continuity, and the real line done properly.",
    steps: [
      {
        title: "Single-variable calculus",
        detail:
          "Limits, derivatives, integrals - the computational base. Book: Calculus (Spivak) for rigour, or Stewart for a gentler start.",
        href: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/",
      },
      {
        title: "Sequences & series",
        detail:
          "Convergence, Cauchy sequences, and when infinite sums behave. Book: Ch. 2 of Understanding Analysis (Abbott).",
        href: "https://www.khanacademy.org/math/ap-calculus-bc/bc-series",
      },
      {
        title: "Continuity & differentiation",
        detail:
          "The epsilon-delta definitions, done carefully. Book: Understanding Analysis (Abbott), or Rudin's Principles of Mathematical Analysis once you want more.",
        href: "https://ocw.mit.edu/courses/18-100a-real-analysis-fall-2020/",
      },
      {
        title: "Riemann integration",
        detail: "Building the integral from scratch, the way Abbott and Rudin both do it.",
        href: "https://ramanujan.math.trinity.edu/wtrench/texts/TRENCH_REAL_ANALYSIS.PDF",
      },
      {
        title: "Metric spaces",
        detail:
          "Generalising distance - the gateway to topology. Book: Ch. 2 of Rudin covers this in a dozen dense, worthwhile pages.",
      },
    ],
  },
  {
    id: "algebra",
    topic: "Linear & Abstract Algebra",
    glyph: "∂",
    color: "violet",
    blurb: "Structure everywhere: vector spaces, symmetry, and the objects algebra studies.",
    steps: [
      {
        title: "Matrices & vector spaces",
        detail:
          "Start with visual intuition before the abstraction. Book: Linear Algebra Done Right (Axler) for concepts, Strang for computation.",
        href: "https://www.3blue1brown.com/topics/linear-algebra",
      },
      {
        title: "Linear maps & eigenvalues",
        detail: "The heart of the subject - Gilbert Strang's full course, free.",
        href: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/",
      },
      {
        title: "Groups",
        detail: "Symmetry, and the first algebraic structure - Socratica's abstract algebra series is a good visual start.",
        href: "https://www.youtube.com/@Socratica",
      },
      {
        title: "Rings & fields",
        detail:
          "Where number systems come from. Book: Contemporary Abstract Algebra (Gallian) for a first pass, Dummit & Foote for depth.",
      },
    ],
  },
  {
    id: "probability",
    topic: "Probability & Statistics",
    glyph: "π",
    color: "amber",
    blurb: "Reasoning under uncertainty - from counting to the central limit theorem.",
    steps: [
      {
        title: "Counting",
        detail:
          "Combinatorics: counting without listing. Book: Ch. 1 of A First Course in Probability (Sheldon Ross).",
      },
      {
        title: "Probability spaces",
        detail: "Axioms, conditioning, and Bayes' rule - Joe Blitzstein's Stat 110, the best free course on this.",
        href: "https://projects.iq.harvard.edu/stat110/home",
      },
      {
        title: "Random variables",
        detail: "Distributions, expectation, variance. Book: Introduction to Probability (Blitzstein & Hwang) - free.",
        href: "https://probabilitybook.net/",
      },
      {
        title: "Limit theorems",
        detail: "The law of large numbers and the CLT, explained without the measure theory - StatQuest.",
        href: "https://www.youtube.com/@statquest",
      },
      {
        title: "Markov chains",
        detail: "Randomness with memory - an interactive visual walkthrough, no equations required to start.",
        href: "https://setosa.io/ev/markov-chains/",
      },
    ],
  },
  {
    id: "optimization",
    topic: "Optimization",
    glyph: "∇",
    color: "lime",
    blurb: "Our namesake: finding the best answer under constraints.",
    steps: [
      {
        title: "Convex sets & functions",
        detail: "Why convexity makes optimization tractable - Boyd & Vandenberghe's book, free and canonical.",
        href: "https://web.stanford.edu/~boyd/cvxbook/",
      },
      {
        title: "Linear programming",
        detail: "Play with the interactive visualizer first.",
        href: "/optimization-corner",
      },
      {
        title: "Duality",
        detail: "Every problem has a shadow problem - Ch. 5 of Boyd & Vandenberghe.",
      },
      {
        title: "Gradient methods",
        detail: "How modern machine learning actually optimizes - a beautifully interactive explainer.",
        href: "https://distill.pub/2017/momentum/",
      },
    ],
  },
  {
    id: "competition",
    topic: "Competition Math",
    glyph: "∞",
    color: "magenta",
    blurb: "Training for SRMC, Simon Marais, Putnam, and the Integration Bee.",
    steps: [
      {
        title: "Number theory",
        detail: "Divisibility, modular arithmetic, and Diophantine equations.",
        href: "https://artofproblemsolving.com/",
      },
      {
        title: "Inequalities",
        detail: "AM-GM, Cauchy-Schwarz, and rearrangement. Book: The Cauchy-Schwarz Master Class (J. Michael Steele).",
      },
      {
        title: "Olympiad combinatorics",
        detail:
          "Pigeonhole, invariants, extremal arguments. Book: Principles and Techniques in Combinatorics (Chen & Koh).",
      },
      {
        title: "Putnam & Simon Marais prep",
        detail: "Past papers with full solutions.",
        href: "https://kskedlaya.org/putnam-archive/",
      },
    ],
  },
  {
    id: "discrete-cs",
    topic: "Discrete Math & Theoretical CS",
    glyph: "⊆",
    color: "accent2",
    blurb:
      "No calculus required: the logic, counting, and graphs that every algorithm quietly leans on.",
    steps: [
      {
        title: "Logic & proof techniques",
        detail: "Propositional/predicate logic, direct proof, contradiction, induction - a free, full textbook.",
        href: "https://www.people.vcu.edu/~rhammack/BookOfProof/",
      },
      {
        title: "Sets, relations & functions",
        detail:
          "The common language under every other topic on this page. Book: Ch. 2 of Discrete Mathematics and Its Applications (Rosen).",
      },
      {
        title: "Combinatorics",
        detail: "Counting without listing - permutations, combinations, the pigeonhole principle.",
      },
      {
        title: "Graph theory",
        detail: "Trees, paths, colorings - the structure behind networks and scheduling. MIT's full course.",
        href: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
      },
      {
        title: "Complexity, informally",
        detail: "What P vs. NP is actually asking, and why some problems resist every shortcut.",
        href: "https://www.youtube.com/@Computerphile",
      },
    ],
  },
  {
    id: "ml-math",
    topic: "Mathematics for Machine Learning",
    glyph: "𝔼",
    color: "amber",
    blurb:
      "Linear algebra, calculus, and probability - the three subjects every ML course assumes you already have. Book: Mathematics for Machine Learning (Deisenroth, Faisal, Ong) - free at mml-book.github.io.",
    steps: [
      {
        title: "Linear algebra, applied",
        detail: "Vectors, matrices, and eigen-decomposition as data transformations, not abstractions.",
        href: "https://www.3blue1brown.com/topics/linear-algebra",
      },
      {
        title: "Multivariable calculus",
        detail: "Gradients, Jacobians, and the chain rule - i.e. what backpropagation actually is.",
        href: "https://www.3blue1brown.com/topics/calculus",
      },
      {
        title: "Probability & statistics",
        detail: "Distributions, expectation, and maximum likelihood - how models learn from data.",
        href: "https://www.youtube.com/@statquest",
      },
      {
        title: "Optimization essentials",
        detail: "Gradient descent and convexity - see the Optimization roadmap for the full path.",
        href: "/optimization-corner",
      },
      {
        title: "Information theory, a first look",
        detail: "Entropy and KL divergence - why loss functions are shaped the way they are.",
        href: "https://colah.github.io/posts/2015-09-Visual-Information/",
      },
    ],
  },
  {
    id: "diffeq-dynamics",
    topic: "Differential Equations & Dynamical Systems",
    glyph: "Δ",
    color: "violet",
    blurb: "How systems change over time - from a single ODE to chaos and strange attractors.",
    steps: [
      {
        title: "First-order ODEs",
        detail: "Separable, linear, and exact equations - the modelling toolkit.",
        href: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/",
      },
      {
        title: "Linear systems & eigenvalues",
        detail:
          "Coupled equations solved by diagonalising - ties straight back to Linear Algebra. Book: Differential Equations, Dynamical Systems, and an Introduction to Chaos (Hirsch, Smale, Devaney).",
      },
      {
        title: "Stability & phase portraits",
        detail: "Where a system settles, oscillates, or blows up - read without solving anything.",
      },
      {
        title: "Nonlinear dynamics & chaos",
        detail: "Bifurcations and sensitive dependence - play with the gallery's strange attractors.",
        href: "/gallery",
      },
      {
        title: "A first look at PDEs",
        detail:
          "Heat, wave, and Laplace equations - one variable becomes a field. Book: Partial Differential Equations: An Introduction (Strauss).",
      },
    ],
  },
  {
    id: "number-theory-crypto",
    topic: "Number Theory & Cryptography",
    glyph: "≡",
    color: "lime",
    blurb: "Primes and modular arithmetic, and how they end up keeping the internet secure.",
    steps: [
      {
        title: "Divisibility & modular arithmetic",
        detail:
          "Clock arithmetic, formalised - the base layer for everything below. Book: Elementary Number Theory (Burton).",
      },
      {
        title: "The Euclidean algorithm",
        detail: "GCDs fast, plus Bezout's identity: gcd(a,b) = ax + by for some integers x, y.",
      },
      {
        title: "Fermat's & Euler's theorems",
        detail: "Why a^(p-1) ≡ 1 (mod p) - the fact that makes RSA work.",
        href: "https://www.youtube.com/@numberphile",
      },
      {
        title: "RSA, end to end",
        detail: "Build public-key encryption from the three facts above.",
        href: "https://www.youtube.com/@Computerphile",
      },
      {
        title: "Elliptic curves, a first look",
        detail:
          "The math behind modern (post-RSA) cryptography. Book: An Introduction to Mathematical Cryptography (Hoffstein, Pipher, Silverman).",
      },
    ],
  },
  {
    id: "quant-finance",
    topic: "Mathematical Finance & Quant",
    glyph: "Σ",
    color: "magenta",
    blurb: "Probability meets money - for quant-interview prep, and for understanding what a trading desk actually does.",
    steps: [
      {
        title: "Time value of money",
        detail:
          "Present value, compounding, and why a rupee today beats a rupee next year. Book: Investment Science (Luenberger).",
      },
      {
        title: "Probability, revisited",
        detail: "Random variables and expectation - see the Probability roadmap for the full build-up.",
      },
      {
        title: "Random walks & Brownian motion",
        detail:
          "The model underneath most price processes. Book: An Introduction to Stochastic Processes (Karlin & Taylor).",
      },
      {
        title: "Black-Scholes, the intuition",
        detail:
          "Why option prices follow a PDE - understand the idea before the derivation. Book: Options, Futures, and Other Derivatives (Hull) - the standard reference.",
      },
      {
        title: "Quant interview prep",
        detail:
          "Brainteasers, mental math, and expected-value puzzles under time pressure. Book: Heard on The Street (Timothy Crack) - the classic prep book.",
        href: "https://www.wilmott.com/",
      },
    ],
  },
];

export interface ResourceItem {
  label: string;
  desc: string;
  href: string;
}

export interface ResourceGroup {
  heading: string;
  glyph: string;
  color: CategoryColor;
  items: ResourceItem[];
}

export const resourceGroups: ResourceGroup[] = [
  {
    heading: "Watch",
    glyph: "π",
    color: "amber",
    items: [
      {
        label: "3Blue1Brown",
        desc: "Visual intuition for calculus, linear algebra, and more.",
        href: "https://www.3blue1brown.com/",
      },
      {
        label: "MIT OpenCourseWare",
        desc: "Full course videos and problem sets, free.",
        href: "https://ocw.mit.edu/",
      },
      {
        label: "Mathologer",
        desc: "Deep, beautiful explainers of hard ideas.",
        href: "https://www.youtube.com/@Mathologer",
      },
    ],
  },
  {
    heading: "Read",
    glyph: "∂",
    color: "accent",
    items: [
      {
        label: "Napkin (Evan Chen)",
        desc: "A friendly tour of higher math for the curious.",
        href: "https://web.evanchen.cc/napkin.html",
      },
      {
        label: "Terence Tao's blog",
        desc: "A working Fields medalist, thinking out loud.",
        href: "https://terrytao.wordpress.com/",
      },
      {
        label: "ProofWiki",
        desc: "A searchable compendium of proofs.",
        href: "https://proofwiki.org/",
      },
    ],
  },
  {
    heading: "Practice",
    glyph: "∑",
    color: "lime",
    items: [
      {
        label: "Art of Problem Solving",
        desc: "The hub for olympiad and competition math.",
        href: "https://artofproblemsolving.com/",
      },
      {
        label: "Project Euler",
        desc: "Math meets programming, one problem at a time.",
        href: "https://projecteuler.net/",
      },
      {
        label: "Putnam Archive",
        desc: "Every Putnam problem, with solutions.",
        href: "https://kskedlaya.org/putnam-archive/",
      },
    ],
  },
  {
    heading: "Compute",
    glyph: "⌘",
    color: "accent2",
    items: [
      {
        label: "GeoGebra",
        desc: "Drag-and-drop geometry, algebra, and calculus - see it before you prove it.",
        href: "https://www.geogebra.org/",
      },
      {
        label: "Desmos",
        desc: "A graphing calculator good enough to build intuition on its own.",
        href: "https://www.desmos.com/calculator",
      },
      {
        label: "Jupyter / Google Colab",
        desc: "Free notebooks for turning a roadmap topic into working code.",
        href: "https://colab.research.google.com/",
      },
    ],
  },
];

export interface Course {
  name: string;
  note: string;
}

// PLACEHOLDER - swap for real IIT Patna course notes as members contribute them.
export const courses: Course[] = [
  { name: "Calculus", note: "Limits, derivatives, integrals, series" },
  { name: "Linear Algebra", note: "Vector spaces, matrices, eigen-theory" },
  { name: "Differential Equations", note: "ODEs, PDEs, and solution methods" },
  { name: "Probability & Statistics", note: "Distributions and inference" },
  { name: "Complex Analysis", note: "Holomorphic functions and contours" },
  { name: "Numerical Methods", note: "Approximation and computation" },
  { name: "Discrete Mathematics", note: "Logic, sets, counting, and graphs" },
  { name: "Number Theory", note: "Primes, modular arithmetic, and cryptography" },
];
