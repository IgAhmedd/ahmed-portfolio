export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  category: string;
  filterGroup: 'Full Stack & AI' | 'Computer Vision' | 'Healthcare' | 'Web & Frontend';
  flagship?: boolean;
  label?: string;
  description: string;
  features?: string[];
  technologies?: string[];
  note?: string;
  githubUrl: string;
  liveDemoUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  summary: string;
  highlights: string[];
  linkLabel?: string;
  linkUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export const PROFILE = {
  monogram: 'SA',
  fullName: 'Shaik Mohammad Ahmad',
  title: 'Full Stack Developer & AI/Data Science Enthusiast',
  shortTitle: 'Full Stack Developer | AI & Data Science Enthusiast',
  headline: 'Building Intelligent Applications for Real-World Problems.',
  intro:
    "I'm a final-year B.Tech student in Artificial Intelligence and Data Science with a foundation in Python, SQL, Power BI, web development and data analytics, backed by a 6-month web development internship. I enjoy building practical software applications, exploring Microsoft Power Platform, and solving real-world problems through technology.",
  location: 'Hyderabad, Telangana, India',
  shortLocation: 'Hyderabad, India',
  degree: 'B.Tech – Artificial Intelligence & Data Science',
  college: "St. Mary's Group of Institutions, Hyderabad",
  expectedGraduation: '2027',
  email: 'itzahmed2286@gmail.com',
  githubUrl: 'https://github.com/IgAhmedd',
  githubHandle: 'IgAhmedd',
  linkedinUrl: 'https://www.linkedin.com/in/shaik-mohammad-ahmad-479404228',
  linkedinDisplay: 'linkedin.com/in/shaik-mohammad-ahmad-479404228',
  portraitPath: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_6.02.47_PM_5fad74e3.jpeg',
  resumePdfPath: '/assets/aistudio/Shaik_Mohammad_Ahmad_Resume_Power_Platform_4438cef9.pdf',
  availability: 'Open to Software Developer, Full Stack, Python, Data Analyst & AI/ML fresher roles',
} as const;

export const ABOUT_PARAGRAPHS = [
  "I am a final-year B.Tech student specializing in Artificial Intelligence and Data Science at St. Mary's Group of Institutions, Hyderabad, with a foundation in SQL, relational databases, Power BI, and Python.",
  'My interests include full-stack development, artificial intelligence, computer vision, and data analytics. Through my 6-month Web Developer Internship at Gao Tek Inc and academic projects, I have gained hands-on experience building front-end interfaces in a team environment, working with databases, and developing technology-driven solutions.',
  'I am also eager to learn Microsoft Power Apps, Power Automate, Dataverse, and Fabric to apply modern data and automation tools to real business solutions. My goal is to grow as a software developer and contribute to reliable, user-focused products.',
];

export const ABOUT_FACTS = [
  { label: 'Location', value: 'Hyderabad, India' },
  { label: 'Education', value: 'B.Tech – AI & Data Science' },
  { label: 'Expected Graduation', value: '2027' },
  { label: 'Internship', value: '6 Months · Gao Tek Inc' },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'databases',
    title: 'Databases & SQL',
    items: [
      { name: 'SQL', iconKey: 'database' },
      { name: 'MySQL', iconKey: 'database' },
      { name: 'SQL Server', iconKey: 'server' },
    ],
  },
  {
    id: 'analytics',
    title: 'Data Analytics & BI',
    items: [
      { name: 'Power BI', iconKey: 'chart' },
      { name: 'Microsoft Excel', iconKey: 'sheet' },
    ],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    items: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
    ],
  },
  {
    id: 'libraries',
    title: 'Libraries & Tools',
    items: [
      { name: 'OpenCV', iconKey: 'eye' },
      { name: 'MediaPipe', iconKey: 'hand' },
      { name: 'PyAutoGUI', iconKey: 'mouse' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'krikbuzz-live',
    index: '01',
    title: 'Krikbuzz Live',
    subtitle: 'AI-Powered Real-Time Cricket Match Centre',
    category: 'Full Stack Development & AI',
    filterGroup: 'Full Stack & AI',
    flagship: true,
    label: 'India AI Open – Round 2 Project',
    description:
      'A full-stack cricket match centre developed for India AI Open Round 2. The application features simulated live cricket scores, ball-by-ball updates, WebSocket broadcasting, reconnect replay, predictions, leaderboards, fan chat and AI-assisted match insights.',
    features: [
      'Real-time cricket scoreboard',
      'Continuous cricket match simulation',
      'WebSocket-based live updates',
      'Reconnection and missed-ball replay',
      'User authentication and role-based access',
      'Match predictions and leaderboard',
      'Fan chat and moderation',
      'AI commentary integration',
      'Grounded match question-answering',
      'Persistent database storage',
      'Responsive user interface',
    ],
    technologies: [
      'React',
      'TypeScript',
      'Node.js',
      'Express.js',
      'SQLite',
      'WebSockets',
      'Multi-provider LLM integration',
    ],
    note: 'Built as a submission project for India AI Open – Round 2. Simulated match state is used for real-time demonstrations; no production SLA or competition ranking claims are made.',
    githubUrl: 'https://github.com/IgAhmedd/krikbuzz-live',
    liveDemoUrl: 'https://krikbuzz-live-production-fac4c0cc.up.railway.app/',
  },
  {
    id: 'medichain-health',
    index: '02',
    title: 'MediChain Health',
    subtitle: 'Blockchain-Based Smart Health Consulting Online System',
    category: 'Blockchain & Healthcare',
    filterGroup: 'Healthcare',
    description:
      'An academic healthcare project exploring digital health consultation workflows and blockchain-based data integrity.',
    technologies: ['React', 'Blockchain concepts', 'SHA-256 hashing'],
    note: 'Academic project exploring data integrity patterns. Not medically certified, regulated, or intended for clinical production use.',
    githubUrl: 'https://github.com/IgAhmedd/blockchain-smart-health-consulting-system',
  },
  {
    id: 'ai-virtual-mouse',
    index: '03',
    title: 'AI Virtual Mouse',
    subtitle: 'Hand Gesture-Based Computer Control System',
    category: 'Artificial Intelligence & Computer Vision',
    filterGroup: 'Computer Vision',
    description:
      'A computer vision application that allows users to control their computer mouse using hand gestures through real-time hand tracking.',
    features: [
      'Real-time hand tracking',
      'Gesture recognition',
      'Cursor movement',
      'Gesture-based clicking',
      'Touchless computer interaction',
    ],
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI'],
    githubUrl: 'https://github.com/IgAhmedd/AI_Virtual_Mouse',
  },
  {
    id: 'taskflow-task-manager',
    index: '04',
    title: 'TaskFlow – Task Manager',
    category: 'Application Development',
    filterGroup: 'Web & Frontend',
    description:
      'A task management application focused on organizing daily activities and improving productivity through an intuitive user interface.',
    note: 'Visit the GitHub repository to inspect the exact source files, setup instructions, and implementation details.',
    githubUrl: 'https://github.com/IgAhmedd/taskflow-task-manager',
  },
  {
    id: 'responsive-business-website',
    index: '05',
    title: 'Responsive Business Website',
    category: 'Frontend Development',
    filterGroup: 'Web & Frontend',
    description:
      'A responsive business website focused on professional presentation, intuitive navigation, clean layouts and compatibility across desktop, tablet and mobile devices.',
    note: 'See the repository directly on GitHub for the live source layout and exact stack breakdown.',
    githubUrl: 'https://github.com/IgAhmedd/responsive-business-website',
  },
  {
    id: 'web-development-projects',
    index: '06',
    title: 'Web Development Projects',
    category: 'Web Development',
    filterGroup: 'Web & Frontend',
    description:
      'A collection of practical web development projects and exercises demonstrating website design, frontend development and responsive layouts.',
    note: 'Browse the repository on GitHub to explore the individual exercises and source folders.',
    githubUrl: 'https://github.com/IgAhmedd/web-development',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-gaotek',
    role: 'Web Developer Intern',
    organization: 'Gao Tek Inc',
    period: 'Jun 16, 2026 – Dec 7, 2026 (6 Months)',
    type: 'Internship',
    summary:
      'Completed a 6-month web development internship collaborating in a team environment to build and maintain front-end web interfaces.',
    highlights: [
      'Developed front-end web interfaces using HTML, CSS, and JavaScript in a team environment.',
      'Applied structured, responsive layout practices for clean browser compatibility.',
    ],
  },
  {
    id: 'exp-krikbuzz',
    role: 'Full Stack Project Developer',
    organization: 'India AI Open – Round 2 (Krikbuzz Live)',
    period: 'Project Submission',
    type: 'Featured Project',
    summary:
      'Designed and built an end-to-end real-time cricket match centre combining simulated match feeds, WebSocket event delivery, SQLite persistence, role-based access, and AI-assisted match commentary.',
    highlights: [
      'Engineered live ball-by-ball updates with reconnect handling and missed-ball replay.',
      'Implemented user authentication, role-based access, predictions, leaderboards, and moderated fan chat.',
      'Integrated multi-provider LLM commentary and grounded match question-answering.',
    ],
    linkLabel: 'View Live Demo',
    linkUrl: 'https://krikbuzz-live-production-fac4c0cc.up.railway.app/',
  },
  {
    id: 'exp-academic',
    role: 'Student Developer & AI/DS Undergraduate',
    organization: "St. Mary's Group of Institutions, Hyderabad",
    period: 'Expected Graduation 2027',
    type: 'Academic & Practical Work',
    summary:
      'Developing practical software, database, healthcare concept, and computer vision applications alongside core Artificial Intelligence and Data Science coursework.',
    highlights: [
      'Built MediChain Health, an academic project exploring digital consultation workflows and SHA-256 data integrity concepts.',
      'Created AI Virtual Mouse using Python, OpenCV, MediaPipe, and PyAutoGUI for touchless hand-gesture cursor control.',
      'Maintained responsive web development repositories covering TaskFlow, business layouts, and frontend exercises.',
    ],
    linkLabel: 'Explore GitHub',
    linkUrl: 'https://github.com/IgAhmedd',
  },
];

export const EDUCATION_INFO = {
  degree: 'B.Tech — Artificial Intelligence & Data Science',
  institution: "St. Mary's Group of Institutions, Hyderabad",
  location: 'Hyderabad, Telangana, India',
  expectedGraduation: '2027',
  status: 'Final-Year Undergraduate',
  coursework: 'Database Management Systems (DBMS), Data Analytics',
  focusAreas: [
    'Database Management Systems (DBMS)',
    'Data Analytics & Power BI',
    'Python & JavaScript Programming',
    'Full-Stack Web Development',
    'Artificial Intelligence & Computer Vision',
  ],
};

export const CERTIFICATIONS_ITEMS: CertificationItem[] = [
  {
    id: 'cert-deloitte',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (Forage)',
    focus: 'Data analysis, forensic technology',
  },
  {
    id: 'cert-tata',
    title: 'GenAI Powered Data Analytics Job Simulation',
    issuer: 'Tata (Forage)',
    focus: 'Exploratory data analysis, data storytelling',
  },
  {
    id: 'cert-powerbi',
    title: 'Power BI Fundamentals',
    issuer: 'Certification Coursework',
    focus: 'Business intelligence & reporting fundamentals',
  },
  {
    id: 'cert-aws',
    title: 'AWS Solutions Architect Associate Bootcamp',
    issuer: 'Udemy',
    focus: 'Cloud architecture fundamentals',
  },
  {
    id: 'cert-innovation',
    title: 'Mastering Innovation Competitions, Hackathon & Crowdsourcing',
    issuer: 'Udemy',
    focus: 'Hackathons, ideation & innovation workflows',
  },
];

export const ACHIEVEMENTS_ITEMS = [
  {
    id: 'ach-ambassador',
    index: '01',
    title: 'Campus Ambassador — Netrinix Academy',
    context: 'Leadership',
    description:
      'Selected as Campus Ambassador at Netrinix Academy, representing learning initiatives and student engagement.',
  },
  {
    id: 'ach-team-rep',
    index: '02',
    title: 'Department Team Representative',
    context: 'AI & Data Science',
    description:
      'Served as Team Representative for the AI & Data Science department at St. Mary’s Group of Institutions, Hyderabad.',
  },
  {
    id: 'ach-campus',
    index: '03',
    title: 'College Fest Organizer & Sports Team Member',
    context: 'Extracurriculars',
    description:
      'Organized a college fest/cultural event and participated as an active member of the college sports team.',
  },
  {
    id: 'ach-india-ai',
    index: '04',
    title: 'India AI Open – Round 2 Project Submission',
    context: 'Krikbuzz Live',
    description:
      'Built and deployed Krikbuzz Live, an AI-powered real-time cricket match centre featuring WebSocket broadcasting, reconnect replay, and grounded LLM commentary.',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;
