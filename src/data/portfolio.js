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
      id: 'dewansky',
      title: 'DewanSky — Weather App',
      category: 'Frontend',
      year: '2026',
      tagline: 'Live weather forecast app supporting Indian PIN codes, city search, and detailed atmospheric metrics.',
      thumbnailType: 'weather',
      thumbnailUrl: '/images/dewansky-preview.jpg',
      problem:
        'Most weather apps feel cluttered and make it slow to look up exact local forecasts using Indian PIN codes.',
      solution:
        'Built and deployed DewanSky on Vercel — a clean, responsive weather dashboard supporting instant Indian PIN code and city search with rich forecast details.',
      features: [
        'Search by Indian PIN code (e.g., 110001, 400001, 560001) or city name with GPS locate',
        'Live forecast with temperature, feels-like, daily high/low, and condition summary',
        'Detailed metrics for Humidity, Wind Speed, UV Index, Rain %, Pressure, and Visibility',
        '°C / °F unit toggle, dark/light theme switch, sound toggle, and favorites support',
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
      contribution:
        'Designed, developed, and deployed DewanSky to Vercel end-to-end.',
      challenges:
        'Organizing live weather metrics and PIN code lookup into a clean, uncluttered dashboard across screen sizes.',
      githubUrl: 'https://github.com/dewansh-tiwari',
      liveUrl: 'https://weather-app-rho-lac-12.vercel.app/',
      metrics: 'Live on Vercel',
      demoSteps: [
        {
          title: 'Search by Indian PIN Code or City',
          description:
            'Enter any Indian PIN code (e.g., 110001, 400001, 560001) or city name in the search bar, or click the GPS icon to auto-detect your location.',
          highlight: { top: 12, left: 24, width: 45, height: 11 },
        },
        {
          title: 'Check the Live Forecast Card',
          description:
            'Instantly view the current temperature, feels-like value, daily high/low, sky condition, and local date & time.',
          highlight: { top: 24, left: 2, width: 96, height: 55 },
        },
        {
          title: 'Explore Detailed Weather Metrics',
          description:
            'Scroll down to review Humidity, Wind Speed, UV Index, Rain probability, Pressure, and Visibility cards at a glance.',
          highlight: { top: 82, left: 1, width: 98, height: 18 },
        },
        {
          title: 'Customize Units, Theme & Sound',
          description:
            'Use the top-right controls to toggle °C / °F, switch between dark and light mode, mute/unmute sound, or save favorite cities.',
          highlight: { top: 14, left: 75, width: 22, height: 8 },
        },
      ],
    },
    {
      id: 'big-market',
      title: 'Big Market — 10-Min Groceries',
      category: 'Frontend',
      year: '2026',
      tagline: 'Quick-commerce grocery storefront with smart search, SuperCoins rewards, category browsing, and Big Market AI support.',
      thumbnailType: 'ecommerce',
      thumbnailUrl: '/images/bigmarket-preview.jpg',
      problem:
        'Everyday grocery shopping online often feels slow and cluttered, making it hard to find fresh items quickly, apply offers, and track rewards.',
      solution:
        'Built and deployed Big Market on Vercel — a fast, modern quick-commerce grocery storefront with location-based delivery, category filters, promo offers, basket tracking, and an AI help assistant.',
      features: [
        'Location selector, voice-ready search bar, wishlist, login, and live basket counter',
        'Quick category pills across Fruits & Vegetables, Dairy, Bakery, Snacks, Beverages & Rice',
        'Welcome promo banner (WELCOME100) and SuperCoins cash-back rewards system',
        'Built-in Big Market AI assistant for instant order and delivery help',
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'Vercel'],
      contribution:
        'Designed, developed, and deployed Big Market to Vercel end-to-end.',
      challenges:
        'Structuring rich storefront features—promos, rewards, categories, basket, and AI chat—into a clean, responsive layout that remains easy to scan.',
      githubUrl: 'https://github.com/dewansh-tiwari',
      liveUrl: 'https://e-commerce-website-pearl-beta.vercel.app/',
      metrics: 'Live on Vercel',
      demoSteps: [
        {
          title: 'Set Delivery Location & Search Items',
          description:
            'Choose your delivery area (e.g., Bandra West, 400050) and search groceries by name using typing or voice search.',
          highlight: { top: 6, left: 22, width: 43, height: 8 },
        },
        {
          title: 'Browse Categories Quickly',
          description:
            'Switch between Fruits & Vegetables, Dairy & Breakfast, Bakery, Snacks, Beverages, Instant Food, and Rice & Atta.',
          highlight: { top: 16, left: 5, width: 89, height: 8 },
        },
        {
          title: 'Explore Deals, Coins & My Basket',
          description:
            'Check your SuperCoins balance, save favorites to your wishlist, apply promo code WELCOME100, and review items in My Basket.',
          highlight: { top: 6, left: 64, width: 31, height: 8 },
        },
        {
          title: 'Get Instant Help with Big Market AI',
          description:
            'Click the floating Big Market AI assistant at the bottom-right anytime for instant order and delivery support.',
          highlight: { top: 82, left: 77, width: 22, height: 16 },
        },
      ],
    },
  ],

  education: [
    {
      level: 'Undergraduate · B.Tech',
      degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering (AIML)',
      institution: 'Raj Kumar Goel Institute of Technology (RKGIT), Ghaziabad',
      institutionUrl: 'https://www.rkgit.edu.in/',
      location: '5 KM Stone, Delhi-Meerut Road, Ghaziabad, Uttar Pradesh',
      duration: '2024 – 2028',
      grade: '',
      backgroundImage: '/images/rkgit-bg.jpg',
      highlights: [
        'Specialization: Artificial Intelligence & Machine Learning (CSE-AIML).',
        'Relevant Coursework: Data Structures & Algorithms, C++ Programming, Object-Oriented Programming, DBMS, Operating Systems, Web Technologies.',
      ],
    },
    {
      level: 'Higher Secondary · Class XII',
      degree: 'Intermediate Degree (Class XII)',
      institution: 'Uma Shankar Vidyapeeth',
      institutionUrl: 'https://www.umashankarvidyapeeth.com/',
      location: 'Barhalganj, Gorakhpur, Uttar Pradesh',
      duration: '2024',
      grade: '',
      backgroundImage: '/images/usv-bg.jpg',
      backgroundPosition: 'center 45%',
      highlights: [
        'Completed Intermediate (Class XII) in 2024 with focus on Physics, Chemistry, and Mathematics.',
        'Built early problem-solving and logical reasoning foundations for computer science.',
      ],
    },
    {
      level: 'Secondary · Class X',
      degree: 'High School Degree (Class X)',
      institution: 'Uma Shankar Vidyapeeth',
      institutionUrl: 'https://www.umashankarvidyapeeth.com/',
      location: 'Barhalganj, Gorakhpur, Uttar Pradesh',
      duration: '2022',
      grade: '',
      backgroundImage: '/images/usv-bg.jpg',
      backgroundPosition: 'center 45%',
      highlights: [
        'Completed High School (Class X) with strong grounding in Mathematics, Science, and Computer fundamentals.',
      ],
    },
  ],

  experience: [],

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
