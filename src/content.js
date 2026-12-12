export const GROUPS = {
  'Markup & Style': ['HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI'],
  Scripting: ['JavaScript', 'React', 'Framer Motion', 'DOM'],
  Tooling: ['Vite', 'Git', 'GitHub', 'VS Code'],
  Learning: ['ES6+', 'REST APIs', 'UI Design', 'Problem Solving'],
};
export const SKILLS = Object.entries(GROUPS).flatMap(([g, ws]) => ws.map((w) => ({ w, g })));

export const PROJECTS = [
  {
    tag: 'AI · Healthcare · Hackathon',
    title: 'SwasthyaSutra',
    em: 'Health',
    desc: 'A digital healthcare web platform built at a hackathon — featuring Sanjeevan AI health chat, doctor directory, appointment booking, emergency care, and smart device tracking.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
  },
  {
    tag: 'Web · In Progress',
    title: 'Next',
    em: 'Project',
    desc: 'Currently in the process of learning and building — more JavaScript and interactive web projects coming soon.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    tag: 'Lab · Upcoming',
    title: 'Code',
    em: 'Archive',
    desc: 'A space reserved for upcoming frontend experiments, UI challenges, and future hackathon builds.',
    stack: ['JavaScript', 'React', 'Tailwind CSS'],
  },
];

export const STATS = [
  { label: 'Hackathons', value: 2, suffix: '', h: 3.4 },
  { label: 'Runner-Up', value: 1, suffix: 'st', h: 4.8 },
  { label: 'Projects', value: 1, suffix: '+', h: 2.6 },
  { label: 'Certificates', value: 1, suffix: '+', h: 2.9 },
];

export const JOURNEY = [
  {
    year: '2025',
    role: 'High School & First Code',
    place: 'Starting Point · Nepal',
    note: '2025 · Discovered HTML, CSS & the world of IT',
  },
  {
    year: '2026',
    role: '1st Runner-Up & Ideathon',
    place: 'NIT Legend × Butwal · HubIT',
    note: 'May 30, 2026 · Website Design Hackathon & HubIT Ideathon',
  },
  {
    year: '2026+',
    role: 'In the Process of Learning',
    place: 'Web Development · Nepal',
    note: 'Growing with JavaScript, React & building real projects',
  },
];

export const CERTS = [
  ['NIT Legend × Butwal', 'Website Design Hackathon — 1st Runner-Up'],
  ['HubIT', 'Ideathon Participant'],
  ['In Progress', 'JavaScript & Modern Web Dev'],
  ['Coming Soon', 'Next Certification'],
  ['Coming Soon', 'Frontend Foundations'],
  ['Coming Soon', 'React & UI Systems'],
  ['Coming Soon', 'Git & Open Source'],
  ['Coming Soon', 'Future Milestone'],
];
