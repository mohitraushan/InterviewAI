export const SAMPLE_USER = {
  name: 'Aarav Sharma',
  firstName: 'Aarav',
  email: 'aarav.sharma@cse.edu',
  role: 'B.Tech CSE — Final Year',
  targetRole: 'Full-Stack Software Engineer',
  initials: 'AS',
};

export const DASHBOARD_STATS = [
  {
    id: 'interviews',
    label: 'Interviews Completed',
    value: '18',
    change: '+4 this week',
    trend: 'up',
    icon: 'mic',
    accent: 'indigo',
  },
  {
    id: 'avg-score',
    label: 'Average Score',
    value: '84%',
    change: '+6.2% vs last month',
    trend: 'up',
    icon: 'trending',
    accent: 'emerald',
  },
  {
    id: 'ats-score',
    label: 'Resume Readiness',
    value: '91/100',
    change: '14 skills matched',
    trend: 'up',
    icon: 'file',
    accent: 'cyan',
  },
  {
    id: 'streak',
    label: 'Practice Streak',
    value: '9 days',
    change: 'Personal best: 14',
    trend: 'neutral',
    icon: 'flame',
    accent: 'amber',
  },
];

export const PERFORMANCE_DATA = {
  '7D': [
    { label: 'Mon', score: 74, technical: 72, communication: 78 },
    { label: 'Tue', score: 79, technical: 76, communication: 83 },
    { label: 'Wed', score: 77, technical: 75, communication: 80 },
    { label: 'Thu', score: 83, technical: 82, communication: 85 },
    { label: 'Fri', score: 86, technical: 85, communication: 88 },
    { label: 'Sat', score: 85, technical: 84, communication: 87 },
    { label: 'Sun', score: 90, technical: 89, communication: 92 },
  ],
  '30D': [
    { label: 'Wk 1', score: 68, technical: 65, communication: 72 },
    { label: 'Wk 2', score: 75, technical: 73, communication: 78 },
    { label: 'Wk 3', score: 81, technical: 80, communication: 83 },
    { label: 'Wk 4', score: 88, technical: 86, communication: 91 },
  ],
  ALL: [
    { label: 'Sep', score: 62, technical: 59, communication: 67 },
    { label: 'Oct', score: 70, technical: 68, communication: 74 },
    { label: 'Nov', score: 78, technical: 77, communication: 80 },
    { label: 'Dec', score: 86, technical: 85, communication: 89 },
  ],
};

export const SKILL_BREAKDOWN = [
  { name: 'React & Frontend', score: 91, level: 'Strong', color: 'from-indigo-500 to-violet-500' },
  { name: 'Data Structures & Algorithms', score: 84, level: 'Strong', color: 'from-cyan-500 to-blue-500' },
  { name: 'Node.js & REST APIs', score: 82, level: 'Good', color: 'from-emerald-500 to-teal-500' },
  { name: 'SQL & Database Design', score: 76, level: 'Good', color: 'from-amber-500 to-orange-500' },
  { name: 'System Design', score: 68, level: 'Focus Area', color: 'from-rose-500 to-pink-500' },
];

export const ACTIVE_RESUME = {
  fileName: 'Aarav_Sharma_SDE_Resume_2026.pdf',
  updatedAt: 'Updated 2 days ago',
  atsScore: 91,
  projects: 4,
  experience: 2,
  skills: ['React.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'Python', 'FastAPI', 'Docker', 'Git'],
};

export const RECENT_INTERVIEWS = [
  {
    id: 'int-101',
    role: 'Full-Stack Developer',
    type: 'Technical + Project Deep Dive',
    difficulty: 'Hard',
    score: 88,
    duration: '34 min',
    date: 'Dec 25, 2026',
    status: 'Completed',
  },
  {
    id: 'int-102',
    role: 'Frontend Engineer (React)',
    type: 'Technical',
    difficulty: 'Medium',
    score: 92,
    duration: '28 min',
    date: 'Dec 23, 2026',
    status: 'Completed',
  },
  {
    id: 'int-103',
    role: 'Backend Developer (Node.js)',
    type: 'System Design',
    difficulty: 'Hard',
    score: 71,
    duration: '41 min',
    date: 'Dec 20, 2026',
    status: 'Needs Review',
  },
  {
    id: 'int-104',
    role: 'SDE Intern — Behavioral',
    type: 'HR & Behavioral',
    difficulty: 'Easy',
    score: 85,
    duration: '22 min',
    date: 'Dec 18, 2026',
    status: 'Completed',
  },
  {
    id: 'int-105',
    role: 'Database & SQL Round',
    type: 'Technical',
    difficulty: 'Medium',
    score: 79,
    duration: '30 min',
    date: 'Dec 15, 2026',
    status: 'Completed',
  },
];

export const AI_RECOMMENDATIONS = [
  {
    id: 'rec-1',
    title: 'Practice Caching & Scaling',
    description: 'Your Redis and load-balancing answers scored 18% below your average in the last Backend round.',
    tag: 'System Design',
    duration: '20 min',
  },
  {
    id: 'rec-2',
    title: 'Quantify Project Impact',
    description: 'Mention latency gains, user counts, or test coverage when discussing your e-commerce project.',
    tag: 'Project Pitch',
    duration: '15 min',
  },
  {
    id: 'rec-3',
    title: 'SQL Indexing & Joins',
    description: 'Review composite indexes and EXPLAIN plans before your next database-focused mock session.',
    tag: 'Databases',
    duration: '15 min',
  },
];

export const LANDING_FEATURES = [
  {
    icon: 'fileSearch',
    title: 'Smart Resume Parsing',
    description:
      'Upload your PDF or DOCX resume. InterviewAI maps your tech stack, internships, projects, and education automatically.',
    accent: 'indigo',
  },
  {
    icon: 'sparkles',
    title: 'Hyper-Personalized Questions',
    description:
      'No generic question banks. Every prompt probes the exact libraries, architecture choices, and metrics listed on your resume.',
    accent: 'violet',
  },
  {
    icon: 'messageSquare',
    title: 'Real-Time Follow-Ups',
    description:
      'Adaptive AI interviews ask intelligent follow-up questions based on how you respond—just like a real senior engineer.',
    accent: 'cyan',
  },
  {
    icon: 'barChart',
    title: 'Actionable Scorecards',
    description:
      'Get structured feedback on technical accuracy, problem-solving depth, clarity, and specific areas to strengthen next.',
    accent: 'emerald',
  },
  {
    icon: 'sliders',
    title: 'Custom Interview Modes',
    description:
      'Configure role, difficulty, duration, and focus area—Frontend, Backend, DSA, System Design, or HR & Behavioral.',
    accent: 'amber',
  },
  {
    icon: 'history',
    title: 'Progress Analytics',
    description:
      'Track score trajectories, skill readiness, and past transcripts in one sleek dashboard as placement season approaches.',
    accent: 'rose',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Upload Your Resume',
    description:
      'Drop in your latest resume PDF or DOCX. Our parser extracts skills, projects, coursework, and experience in seconds.',
  },
  {
    step: '02',
    title: 'Configure Your Session',
    description:
      'Pick your target role, difficulty level, and interview focus—from deep project grilling to HR behavioral rounds.',
  },
  {
    step: '03',
    title: 'Interview & Level Up',
    description:
      'Complete a live AI-guided interview and receive a detailed scorecard with strengths, gaps, and model improvements.',
  },
];

export const TECH_STACK_ITEMS = [
  'React + Vite',
  'Tailwind CSS',
  'Node.js + Express',
  'PostgreSQL',
  'Prisma ORM',
  'FastAPI',
  'Gemini AI',
];
