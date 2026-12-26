/**
 * Editorial Technical Skills Dashboard Data Layer
 * --------------------------------------------------------------------------
 * Strictly filtered against `portfolioData.skills` so only verified skills
 * present in your central portfolio configuration are ever displayed.
 * Empty categories (e.g. Backend Development, Soft Skills) are automatically hidden.
 */

export const SKILL_DETAILS = {
  // Programming Languages
  'C++': {
    summary: 'Primary language for algorithmic problem solving and OOP.',
    useCase:
      'Used daily for solving Data Structures & Algorithms problems on LeetCode, implementing clean object-oriented abstractions, and reasoning carefully about time and space complexity.',
    focus: 'Core Language',
  },
  JavaScript: {
    summary: 'Interactive logic for responsive modern web applications.',
    useCase:
      'Powers DOM interactions, API-driven features, and client-side state across live web projects including DewanSky and Big Market.',
    focus: 'Web Development',
  },
  TypeScript: {
    summary: 'Typed JavaScript for safer, more maintainable frontends.',
    useCase:
      'Used to structure predictable data models and catch interface mismatches early when building component-based web applications.',
    focus: 'Typed Web',
  },
  'Python (Basic)': {
    summary: 'Foundational scripting and AIML coursework exploration.',
    useCase:
      'Applied for concise problem solving, scripting exercises, and foundational data/AI exploration alongside B.Tech CSE (AIML) coursework.',
    focus: 'Foundational',
  },
  'Java (Basic)': {
    summary: 'Core object-oriented syntax and academic programming basics.',
    useCase:
      'Used to reinforce OOP principles—encapsulation, inheritance, and polymorphism—during undergraduate computer science studies.',
    focus: 'Foundational',
  },

  // Frontend Development
  HTML5: {
    summary: 'Semantic, accessible markup for structured web pages.',
    useCase:
      'Forms the accessible backbone of every project—using clean landmarks, forms, and semantic tags that work reliably across devices and screen readers.',
    focus: 'Core Web',
  },
  CSS3: {
    summary: 'Responsive layouts, grid systems, and polished visual styling.',
    useCase:
      'Crafts responsive Flexbox/Grid interfaces, smooth micro-interactions, and adaptive dark/light themes tailored for mobile and desktop viewports.',
    focus: 'Core Web',
  },
  'React.js': {
    summary: 'Component-driven UI library for dynamic web interfaces.',
    useCase:
      'Used to architect reusable components, manage interactive state cleanly, and build responsive single-page experiences like this portfolio.',
    focus: 'UI Library',
  },
  Vite: {
    summary: 'Fast frontend build tool and local development server.',
    useCase:
      'Handles instant hot-module replacement during development and optimized, code-split production bundles for fast page loads.',
    focus: 'Build Tool',
  },

  // Data Structures & Algorithms
  'Arrays & Hashing': {
    summary: 'Constant-time lookups, frequency maps, and prefix patterns.',
    useCase:
      'Applied to transform brute-force nested loops into clean linear-time solutions for lookup, grouping, and subarray problems.',
    focus: 'DSA Core',
  },
  'Trees & Graphs': {
    summary: 'Hierarchical traversal with DFS, BFS, and shortest paths.',
    useCase:
      'Models structured relationships and solves connectivity, level-order traversal, and pathfinding challenges systematically.',
    focus: 'DSA Core',
  },
  'Dynamic Programming': {
    summary: 'Breaking overlapping subproblems into optimal states.',
    useCase:
      'Used to optimize recursive solutions with memoization and bottom-up tabulation while analyzing state transitions clearly.',
    focus: 'DSA Core',
  },
  'Greedy Algorithms': {
    summary: 'Making locally optimal choices for efficient solutions.',
    useCase:
      'Helpful for interval scheduling, sorting-based optimizations, and resource-selection problems where greedy invariants hold.',
    focus: 'DSA Core',
  },
  'Sliding Window': {
    summary: 'Efficient contiguous subarray and substring scanning.',
    useCase:
      'Reduces repeated window scans into single-pass two-pointer sweeps for min/max length and frequency constraints.',
    focus: 'DSA Core',
  },
  'Complexity Analysis': {
    summary: 'Big-O evaluation of runtime and memory trade-offs.',
    useCase:
      'Guides data structure selection before coding so solutions stay scalable and within strict time and memory limits.',
    focus: 'CS Fundamental',
  },
  'Design & Analysis of Algorithms (DAA)': {
    summary: 'Formal algorithm design paradigms and correctness proofs.',
    useCase:
      'Covers divide-and-conquer, greedy strategies, dynamic programming, and asymptotic analysis across B.Tech coursework.',
    focus: 'Coursework',
  },
  'Data Structures & Algorithms (DSA)': {
    summary: 'Systematic foundation for structured problem solving.',
    useCase:
      'Connects theoretical data structures with hands-on C++ implementation and regular problem-solving practice.',
    focus: 'Coursework',
  },
  'DSA Patterns': {
    summary: 'Reusable mental models for unfamiliar coding problems.',
    useCase:
      'Currently sharpening recognition of core patterns—two pointers, monotonic stacks, binary search on answers, and graph templates.',
    focus: 'Currently Learning',
  },

  // Databases
  SQL: {
    summary: 'Declarative querying, joins, aggregations, and filtering.',
    useCase:
      'Used to extract, filter, and aggregate structured relational data cleanly across normalized database tables.',
    focus: 'Relational',
  },
  MySQL: {
    summary: 'Relational database engine for structured application data.',
    useCase:
      'Practiced for schema design, primary/foreign key constraints, indexed lookups, and core CRUD query workflows.',
    focus: 'Relational DB',
  },
  MongoDB: {
    summary: 'Flexible document database for JSON-style records.',
    useCase:
      'Explored for schema-flexible data modeling where nested documents map naturally to modern web application objects.',
    focus: 'NoSQL DB',
  },
  DBMS: {
    summary: 'Normalization, transactions, ACID properties, and indexing.',
    useCase:
      'Undergraduate coursework grounding how relational engines store, protect, and retrieve data reliably under concurrent access.',
    focus: 'Coursework',
  },

  // Artificial Intelligence & Machine Learning
  'Data Analytics (DA)': {
    summary: 'Exploring patterns and insights from structured datasets.',
    useCase:
      'Part of B.Tech CSE (AIML) coursework focused on summarizing data clearly, spotting trends, and supporting evidence-based decisions.',
    focus: 'Coursework',
  },
  'Generative AI': {
    summary: 'Exploring modern LLM concepts and practical AI workflows.',
    useCase:
      'Currently learning how generative models work at a foundational level and how AI tools can responsibly enhance software workflows.',
    focus: 'Currently Learning',
  },

  // Developer Tools
  Git: {
    summary: 'Distributed version control for safe, iterative development.',
    useCase:
      'Manages feature branches, clean commit histories, and safe rollbacks across personal projects and collaborative coursework.',
    focus: 'Version Control',
  },
  GitHub: {
    summary: 'Code hosting, project portfolios, and collaboration.',
    useCase:
      'Hosts source repositories, tracks project updates, and connects directly to live Vercel deployments for shipped web apps.',
    focus: 'Collaboration',
  },
  'Visual Studio Code': {
    summary: 'Lightweight editor for web development and C++ workflows.',
    useCase:
      'Daily development workspace configured for rapid frontend editing, debugging, Git integration, and terminal workflows.',
    focus: 'Daily IDE',
  },
  'IntelliJ IDEA': {
    summary: 'Structured IDE for Java and object-oriented coursework.',
    useCase:
      'Used for writing, inspecting, and refactoring Java code cleanly with smart navigation and built-in debugging tools.',
    focus: 'IDE',
  },
};

export const CATEGORY_DEFINITIONS = [
  {
    id: 'languages',
    title: 'Programming Languages',
    shortTitle: 'Languages',
    icon: 'Code2',
    description:
      'Core languages used for C++ problem solving, responsive web development, and undergraduate CS fundamentals.',
    match: ['C++', 'JavaScript', 'TypeScript', 'Python (Basic)', 'Java (Basic)'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    shortTitle: 'Frontend',
    icon: 'Layout',
    description:
      'Semantic markup, modern styling, and component-driven tooling used to build fast, responsive web experiences.',
    match: ['HTML5', 'CSS3', 'React.js', 'Vite'],
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    shortTitle: 'DSA',
    icon: 'Binary',
    description:
      'Algorithmic patterns, complexity analysis, and structured problem-solving foundations practiced regularly.',
    match: [
      'Arrays & Hashing',
      'Trees & Graphs',
      'Dynamic Programming',
      'Greedy Algorithms',
      'Sliding Window',
      'Complexity Analysis',
      'Data Structures & Algorithms (DSA)',
      'Design & Analysis of Algorithms (DAA)',
      'DSA Patterns',
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortTitle: 'Backend',
    icon: 'Server',
    description:
      'Server-side runtimes, APIs, and distributed system architecture.',
    match: [],
  },
  {
    id: 'databases',
    title: 'Databases',
    shortTitle: 'Databases',
    icon: 'Database',
    description:
      'Relational and document data modeling, querying fundamentals, and core DBMS principles.',
    match: ['SQL', 'MySQL', 'MongoDB', 'DBMS'],
  },
  {
    id: 'aiml',
    title: 'Artificial Intelligence & Machine Learning',
    shortTitle: 'AI & ML',
    icon: 'Sparkles',
    description:
      'Data analytics coursework and ongoing exploration aligned with B.Tech CSE (AIML).',
    match: ['Data Analytics (DA)', 'Generative AI'],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    shortTitle: 'Tools',
    icon: 'Wrench',
    description:
      'Everyday version control, repository hosting, and IDEs that keep shipping workflows clean and organized.',
    match: ['Git', 'GitHub', 'Visual Studio Code', 'IntelliJ IDEA'],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    shortTitle: 'Soft Skills',
    icon: 'Users',
    description: 'Communication, teamwork, and engineering ownership.',
    match: [],
  },
];

/**
 * Builds verified skill categories strictly from `portfolioData.skills`.
 * Categories with zero verified skills are automatically omitted.
 */
export function buildVerifiedSkillCategories(portfolioSkills = []) {
  const verifiedSet = new Set(
    portfolioSkills.flatMap((group) => group.items || [])
  );

  return CATEGORY_DEFINITIONS.map((cat) => {
    const skills = cat.match
      .filter((name) => verifiedSet.has(name))
      .map((name) => {
        const meta = SKILL_DETAILS[name] || {
          summary: 'Verified skill from academic coursework and project work.',
          useCase:
            'Applied in hands-on engineering practice and B.Tech CSE (AIML) coursework.',
          focus: 'Verified',
        };
        return {
          name,
          summary: meta.summary,
          useCase: meta.useCase,
          focus: meta.focus,
        };
      });

    return {
      ...cat,
      skills,
    };
  }).filter((cat) => cat.skills.length > 0);
}
