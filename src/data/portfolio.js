/**
 * Central Portfolio Configuration
 * --------------------------------------------------------------------------
 * Replace the sample student details below with your own verified information.
 * Every section across the website reads directly from this single file.
 *
 * Portrait image: place your headshot at `public/images/portrait.jpg` and set
 * `personal.avatarUrl` to `"/images/portrait.jpg"`.
 *
 * Resume PDF: place your PDF at `public/resume.pdf` and set `personal.resumeUrl`
 * to `"/resume.pdf"`. The Resume section also provides an instant print-to-PDF view.
 */

export const portfolioData = {
  personal: {
    initials: 'DT',
    firstName: 'Dewansh',
    lastName: 'Tiwari',
    fullName: 'Dewansh Tiwari',
    degree: 'Bachelor of Technology (B.Tech)',
    specialization: 'Computer Science & Engineering (AIML)',
    shortBranch: 'CSE (AIML)',
    college: 'Rajkumar Goel Institute of Technology, Ghaziabad',
    graduationYear: '2028',
    currentYear: 'Undergraduate',
    title: 'Aspiring Software Developer · C++ & Web Developer',
    location: 'Ghaziabad, Uttar Pradesh',
    email: 'your-email@example.com', // Add your email address
    phone: '+91 9519503002',
    availability: 'Open to Internships, Entry-Level SWE Roles & Freelance',
    avatarUrl: '/images/portrait.jpg', // Saved at public/images/portrait.jpg
    resumeUrl: '/resume.pdf', // Place your actual PDF at public/resume.pdf
    heroIntro:
      'B.Tech CSE (AIML) student at RKGIT Ghaziabad passionate about software development, C++ problem solving, and building clean, responsive web applications.',
    social: {
      github: 'https://github.com/dewansh-tiwari',
      linkedin: 'https://www.linkedin.com/in/dewansh-tiwari-552830331/',
      leetcode: 'https://leetcode.com/u/dewanshtiwari/',
      geeksforgeeks: '',
      hackerrank: '',
    },
  },

  about: {
    paragraphs: [
      'I am Dewansh Tiwari, a B.Tech student specializing in Computer Science & Engineering (AI & Machine Learning) at Rajkumar Goel Institute of Technology, Ghaziabad (Class of 2028). My core focus is building a strong foundation in software development, C++ programming, and modern web technologies.',
      'I enjoy solving algorithmic problems, breaking complex requirements into clear modules, and turning ideas into responsive, reliable web experiences. I prioritize clean code and core engineering fundamentals so I can contribute effectively across teams.',
      'Currently, I am strengthening my problem-solving skills on LeetCode and building practical web development projects as I look for internships, entry-level software development opportunities, and freelance collaborations.',
    ],
    quickFacts: [
      { label: 'Degree', value: 'B.Tech in CSE (AIML)' },
      { label: 'Institution', value: 'RKGIT, Ghaziabad (2028)' },
      { label: 'Location', value: 'Ghaziabad, Uttar Pradesh' },
      { label: 'Focus Areas', value: 'Software Dev, C++ & Web Dev' },
      { label: 'Availability', value: 'Internships, SWE & Freelance' },
    ],
    values: [
      {
        title: 'Fundamentals First',
        description:
          'Strong grounding in DSA, DBMS, OS, and networking helps me reason about performance and edge cases before reaching for libraries.',
      },
      {
        title: 'User-Centered Engineering',
        description:
          'Clean architecture matters most when it improves real workflows—fast load times, clear feedback states, and intuitive UX.',
      },
      {
        title: 'Collaborative Ownership',
        description:
          'I communicate trade-offs clearly, welcome candid code reviews, and document decisions so teams can move confidently.',
      },
    ],
  },

  skills: [
    {
      category: 'Programming Languages',
      icon: 'Code2',
      items: ['C++', 'JavaScript', 'TypeScript', 'Python (Basic)', 'Java (Basic)'],
    },
    {
      category: 'Frontend Development',
      icon: 'Layout',
      items: ['HTML5', 'CSS3', 'React.js', 'Vite'],
    },
    {
      category: 'Databases',
      icon: 'Database',
      items: ['SQL', 'MySQL', 'MongoDB'],
    },
    {
      category: 'Data Structures & Algorithms',
      icon: 'Binary',
      items: [
        'Arrays & Hashing',
        'Trees & Graphs',
        'Dynamic Programming',
        'Greedy Algorithms',
        'Sliding Window',
        'Complexity Analysis',
      ],
    },
    {
      category: 'Core Computer Science',
      icon: 'BookOpen',
      items: [
        'Data Structures & Algorithms (DSA)',
        'Design & Analysis of Algorithms (DAA)',
        'DBMS',
        'Operating Systems (OS)',
        'Data Analytics (DA)',
      ],
    },
    {
      category: 'Development Tools',
      icon: 'Wrench',
      items: ['Git', 'GitHub', 'Visual Studio Code', 'IntelliJ IDEA'],
    },
    {
      category: 'Currently Learning',
      icon: 'Sparkles',
      items: ['Full-Stack Development', 'DSA Patterns', 'Generative AI'],
    },
  ],

  projects: [
    {
      id: 'devtrack',
      title: 'DevTrack — Sprint & Issue Analytics',
      category: 'Full-Stack',
      year: '2026',
      tagline: 'Minimal project tracker with cycle-time metrics and keyboard-first triage.',
      thumbnailType: 'devtrack',
      thumbnailUrl: '', // Optional: '/images/devtrack.png'
      problem:
        'Small engineering teams and student project groups often struggle with bloated issue trackers that slow down daily status updates and make sprint bottlenecks hard to spot.',
      solution:
        'Built a lightweight issue management platform featuring Kanban workflows, sprint velocity snapshots, and real-time filtering with optimistic UI updates backed by PostgreSQL.',
      features: [
        'Role-based workspace access with JWT and refresh token rotation',
        'Drag-and-drop sprint board with instant keyboard shortcuts',
        'Automated cycle-time and backlog aging breakdown charts',
        'Activity audit log for every issue transition and comment',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
      contribution:
        'Designed the relational schema, implemented REST API endpoints with request validation, and built the responsive frontend board and analytics views end-to-end.',
      challenges:
        'Handling optimistic updates cleanly without visual flicker during concurrent drags required carefully reconciling server responses with local board state and using indexed SQL queries for instant filtering.',
      githubUrl: 'https://github.com/your-username/devtrack',
      liveUrl: 'https://devtrack-demo.example.com',
      metrics: 'Sub-120ms API p95 in local benchmarks',
    },
    {
      id: 'campussync',
      title: 'CampusSync — Collaborative Study Hub',
      category: 'Full-Stack',
      year: '2026',
      tagline: 'Shared workspace for lecture notes, exam schedules, and group study rooms.',
      thumbnailType: 'campussync',
      thumbnailUrl: '',
      problem:
        'Course materials, lab notes, and assignment reminders were scattered across chat groups and personal drives, causing missed deadlines during exam weeks.',
      solution:
        'Created a centralized campus workspace combining structured markdown notes, real-time room chat, searchable subject archives, and shared deadline calendars.',
      features: [
        'Real-time study room messaging powered by Socket.IO',
        'Full-text search across notes tagged by semester and course code',
        'Markdown editor with syntax-highlighted code snippets',
        'Clean mobile-first interface built for quick reference on campus',
      ],
      technologies: ['React', 'Express.js', 'MongoDB', 'Socket.IO', 'Tailwind CSS', 'Redis'],
      contribution:
        'Architected the WebSocket room lifecycle, built the markdown authoring and tagging flow, and added Redis caching for frequently accessed course feeds.',
      challenges:
        'Preventing duplicate messages on unstable campus Wi-Fi led to implementing client-side message idempotency keys and graceful reconnection synchronization.',
      githubUrl: 'https://github.com/your-username/campussync',
      liveUrl: 'https://campussync-demo.example.com',
      metrics: 'Used by 140+ peers in pilot testing',
    },
    {
      id: 'queryguard',
      title: 'QueryGuard — API Rate Limiter & Monitor',
      category: 'Systems',
      year: '2025',
      tagline: 'Configurable token-bucket gateway middleware with live traffic visibility.',
      thumbnailType: 'queryguard',
      thumbnailUrl: '',
      problem:
        'Public student APIs and hackathon backends are frequently hit by accidental retry loops and burst traffic without clear per-route rate limits or latency visibility.',
      solution:
        'Developed a reusable Redis-backed rate-limiting middleware supporting sliding window and token-bucket algorithms alongside a compact observability dashboard.',
      features: [
        'Atomic Redis Lua scripts for accurate distributed request counting',
        'Per-route and per-API-key configurable burst thresholds',
        'Standardized Retry-After and X-RateLimit response headers',
        'Live view of status codes, blocked bursts, and endpoint latency',
      ],
      technologies: ['Node.js', 'Redis', 'Docker', 'PostgreSQL', 'React', 'Recharts'],
      contribution:
        'Implemented the core Lua scripts, wrote automated load-test suites to verify race-condition safety, and built the monitoring dashboard.',
      challenges:
        'Eliminating check-then-increment race conditions under parallel bursts taught me how atomic server-side execution in Redis keeps latency low and limits strict.',
      githubUrl: 'https://github.com/your-username/queryguard',
      liveUrl: '',
      metrics: 'Zero race conditions under 1,000 req/s load test',
    },
    {
      id: 'resume-lint',
      title: 'SpecCheck — Resume & ATS Parser',
      category: 'AI / ML',
      year: '2025',
      tagline: 'Deterministic resume readability and skill-gap checker for students.',
      thumbnailType: 'speccheck',
      thumbnailUrl: '',
      problem:
        'Many students get filtered out early by applicant tracking systems due to inconsistent formatting, missing core keywords, or unclear impact bullets.',
      solution:
        'Built a FastAPI and React utility that extracts structured sections from PDF resumes, scores formatting consistency, and highlights keyword alignment against a pasted job description.',
      features: [
        'Section extraction for education, experience, projects, and skills',
        'Transparent checklist of formatting issues and passive bullet phrasing',
        'Side-by-side job description keyword coverage report',
        'Privacy-first design: files are processed in memory and discarded',
      ],
      technologies: ['Python', 'FastAPI', 'React', 'Tailwind CSS', 'PyMuPDF', 'NLP'],
      contribution:
        'Built the PDF text extraction pipeline, keyword normalization rules, and accessible results report UI with actionable improvement tips.',
      challenges:
        'Multi-column PDF resumes frequently scrambled reading order; solved this by sorting text blocks by bounding-box coordinates prior to section parsing.',
      githubUrl: 'https://github.com/your-username/speccheck',
      liveUrl: 'https://speccheck-demo.example.com',
      metrics: 'Handles multi-column PDFs cleanly in <1.5s',
    },
    {
      id: 'gitbrief',
      title: 'GitBrief — Release Notes Generator',
      category: 'Systems',
      year: '2025',
      tagline: 'CLI and web utility that turns conventional commits into clean changelogs.',
      thumbnailType: 'gitbrief',
      thumbnailUrl: '',
      problem:
        'Writing consistent release notes manually before each project demo or minor version bump is repetitive and error-prone.',
      solution:
        'Created a lightweight CLI tool and web previewer that parses Git commit history following Conventional Commits and outputs structured Markdown changelogs grouped by feature, fix, and refactor.',
      features: [
        'Parses commit scopes, breaking changes, and PR references',
        'Outputs clean Markdown or JSON suitable for GitHub Releases',
        'Interactive web previewer to edit and copy notes before publishing',
        'Zero external API calls required for core changelog generation',
      ],
      technologies: ['TypeScript', 'Node.js', 'Git CLI', 'React', 'Vitest'],
      contribution:
        'Sole author: designed the commit parser grammar, wrote unit tests covering edge-case commit messages, and built the companion web UI.',
      challenges:
        'Gracefully grouping multi-line squash commits without losing context required designing a resilient fallback parser tested against real open-source repositories.',
      githubUrl: 'https://github.com/your-username/gitbrief',
      liveUrl: '',
      metrics: '95% unit test coverage across parser module',
    },
    {
      id: 'algolens',
      title: 'AlgoLens — Graph & Pathfinding Lab',
      category: 'AI / ML',
      year: '2024',
      tagline: 'Interactive step-by-step visualizer for classic graph and search algorithms.',
      thumbnailType: 'algolens',
      thumbnailUrl: '',
      problem:
        'Students learning BFS, DFS, Dijkstra, and A* often memorize templates without building intuition for how frontier queues and edge weights influence traversal.',
      solution:
        'Built an interactive canvas where users place walls, assign edge weights, step forward/backward through execution snapshots, and compare visited node counts side by side.',
      features: [
        'Frame-by-frame playback with pause, step, and speed controls',
        'Side-by-side comparison of Dijkstra, A*, BFS, and DFS metrics',
        'Maze preset generators and weighted terrain painting',
        'Clean keyboard navigation and high-contrast light/dark themes',
      ],
      technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Data Structures'],
      contribution:
        'Implemented pure algorithm generators decoupled from React rendering so every step produces deterministic, inspectable state snapshots.',
      challenges:
        'Keeping animations smooth on dense grids without blocking the main thread required decoupling state snapshots from throttled frame rendering.',
      githubUrl: 'https://github.com/your-username/algolens',
      liveUrl: 'https://algolens-demo.example.com',
      metrics: 'Deterministic replay at 60 FPS',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering (AIML)',
      institution: 'Rajkumar Goel Institute of Technology, Ghaziabad',
      location: 'Ghaziabad, Uttar Pradesh',
      duration: '2024 – 2028',
      grade: 'CGPA: Add CGPA', // Replace with your actual CGPA
      highlights: [
        'Specialization: Artificial Intelligence & Machine Learning (CSE-AIML).',
        'Relevant Coursework: Data Structures & Algorithms, C++ Programming, Object-Oriented Programming, DBMS, Operating Systems, Web Technologies.',
      ],
    },
    {
      degree: 'Intermediate (Class XII)',
      institution: 'Add School / College Name',
      location: 'Uttar Pradesh',
      duration: '2024',
      grade: 'Add Percentage',
      highlights: [
        'Completed Intermediate (12th) in 2024.',
      ],
    },
    {
      degree: 'High School (Class X)',
      institution: 'Add School Name',
      location: 'Uttar Pradesh',
      duration: 'Add Year',
      grade: 'Add Percentage',
      highlights: [
        'Add notable subjects or achievements (optional).',
      ],
    },
  ],

  experience: [
    {
      role: 'Software Engineering Intern',
      company: 'Acme Cloud Systems',
      monogram: 'AC',
      location: 'Bengaluru · Hybrid',
      duration: 'May 2026 – Jul 2026',
      type: 'Internship',
      responsibilities: [
        'Built and shipped reusable React + TypeScript table and filter components used across three internal operations dashboards.',
        'Refactored two slow PostgreSQL reporting endpoints by adding composite indexes and pagination, lowering average query time from 640ms to 180ms.',
        'Wrote integration tests with Vitest and Postman collections integrated into GitHub Actions CI checks.',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'GitHub Actions'],
      outcome: 'Reduced reporting latency by ~72% and eliminated regressions during weekly releases.',
    },
    {
      role: 'Undergraduate Web Developer',
      company: 'Campus Innovation Lab',
      monogram: 'CI',
      location: 'Surathkal · On-site',
      duration: 'Aug 2025 – Apr 2026',
      type: 'Part-Time',
      responsibilities: [
        'Maintained the department event portal serving 800+ student registrations per semester.',
        'Implemented automated email confirmation flows and CSV exports for event coordinators.',
        'Collaborated with design volunteers to improve mobile responsiveness and accessibility contrast.',
      ],
      technologies: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Docker'],
      outcome: 'Cut manual registration reconciliation effort by over 6 hours per event.',
    },
  ],

  codingJourney: {
    note: 'Sample figures shown below — replace with your verified profile statistics in src/data/portfolio.js.',
    profiles: [
      {
        platform: 'LeetCode',
        handle: '@dewanshtiwari',
        metric: 'Add Count',
        label: 'Problems Solved',
        detail: 'Replace with your verified stats',
        url: 'https://leetcode.com/u/dewanshtiwari/',
      },
      {
        platform: 'GeeksforGeeks',
        handle: 'Add handle',
        metric: '—',
        label: 'DSA Problems',
        detail: 'Optional profile',
        url: 'https://www.geeksforgeeks.org/',
      },
      {
        platform: 'HackerRank',
        handle: 'Add handle',
        metric: '—',
        label: 'Problem Solving & SQL',
        detail: 'Optional profile',
        url: 'https://www.hackerrank.com/',
      },
      {
        platform: 'GitHub',
        handle: '@dewansh-tiwari',
        metric: 'Active',
        label: 'Repositories & Code',
        detail: 'Projects, C++ & web dev practice',
        url: 'https://github.com/dewansh-tiwari',
      },
    ],
    highlights: [
      'Participated in 25+ rated weekly and biweekly LeetCode contests.',
      'Completed structured study plans covering Blind 75 and NeetCode 150 problem patterns.',
      'Strong comfort analyzing time/space complexity and discussing trade-offs aloud.',
    ],
    topics: [
      'Arrays & Two Pointers',
      'Hash Maps & Sets',
      'Sliding Window',
      'Binary Search',
      'Linked Lists',
      'Stacks & Queues',
      'Binary Trees & BST',
      'Graphs (BFS / DFS / Dijkstra)',
      'Heaps & Priority Queues',
      'Backtracking',
      'Dynamic Programming',
      'Bit Manipulation',
    ],
  },

  achievements: [
    {
      title: 'Smart India Hackathon — Institute Finalist',
      issuer: 'Ministry of Education Innovation Cell',
      date: 'Sep 2025',
      category: 'Hackathon',
      description:
        'Led a 6-member team to prototype an accessible campus grievance triage portal within 36 hours, selected among the top 5 teams at the institute round.',
      verifyUrl: 'https://example.com/verify/sih',
      certificateId: 'SIH-2025-INST-042',
    },
    {
      title: 'AWS Cloud Practitioner Essentials',
      issuer: 'Amazon Web Services Training',
      date: 'Jun 2025',
      category: 'Certification',
      description:
        'Completed foundational modules covering IAM, EC2, S3, VPC basics, cloud security shared responsibility, and deployment best practices.',
      verifyUrl: 'https://example.com/verify/aws',
      certificateId: 'AWS-CPE-2025-881',
    },
    {
      title: 'Meta Front-End Developer Specialization',
      issuer: 'Coursera · Meta',
      date: 'Jan 2025',
      category: 'Certification',
      description:
        'Hands-on coursework spanning semantic HTML, modern JavaScript, React architecture, component testing, and UX accessibility principles.',
      verifyUrl: 'https://example.com/verify/meta',
      certificateId: 'META-FE-2025-119',
    },
    {
      title: 'CodeSprint Annual Programming Contest — Top 10',
      issuer: 'Computer Science Society, NIT Surathkal',
      date: 'Nov 2024',
      category: 'Competition',
      description:
        'Ranked 8th out of 190+ undergraduate participants in a 3-hour algorithmic programming contest featuring graph and DP problems.',
      verifyUrl: 'https://example.com/verify/codesprint',
      certificateId: 'CSS-CS-2024-008',
    },
    {
      title: 'Backend Engineering & Docker Workshop',
      issuer: 'ACM Student Chapter',
      date: 'Mar 2025',
      category: 'Workshop',
      description:
        'Completed a weekend intensive covering REST API security, containerizing multi-service Node.js/PostgreSQL apps, and CI pipelines.',
      verifyUrl: '',
      certificateId: 'ACM-WS-2025-027',
    },
    {
      title: 'Dean’s Academic Appreciation List',
      issuer: 'NIT Surathkal',
      date: '2024 – 2025',
      category: 'Academic',
      description:
        'Recognized for maintaining consistent academic performance above 8.5 SGPA across consecutive engineering semesters.',
      verifyUrl: '',
      certificateId: '',
    },
  ],

  leadership: [
    {
      role: 'Technical Lead — Web & Systems SIG',
      organization: 'Computer Science Society',
      duration: '2025 – Present',
      summary:
        'Coordinate weekly engineering sessions for 60+ students, covering Git collaboration, REST API design, and deployment workflows.',
    },
    {
      role: 'Core Organizer — Annual Tech Fest Hackathon',
      organization: 'Engineer Tech Fest',
      duration: 'Oct 2025',
      summary:
        'Managed problem statement curation, mentor scheduling, and live judging logistics for 45 competing student teams.',
    },
    {
      role: 'Open-Source Contributor',
      organization: 'Developer Tooling & Documentation',
      duration: '2024 – Present',
      summary:
        'Submitted documentation fixes, small TypeScript bug patches, and reproducible issue reports to community libraries.',
    },
    {
      role: 'Peer Mentor — First-Year CS Cohort',
      organization: 'Student Mentorship Program',
      duration: '2024 – 2025',
      summary:
        'Guided 12 incoming undergraduates through introductory C programming, debugging habits, and academic planning.',
    },
  ],
};
