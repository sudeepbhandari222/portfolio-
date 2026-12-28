export const GROUPS = {
  'Markup & Style': ['HTML5', 'CSS3', 'Tailwind CSS', 'Responsive UI'],
  Scripting: ['JavaScript', 'TypeScript', 'React', 'HTML5 Canvas'],
  Backend: ['Node.js', 'Express', 'Socket.IO', 'REST APIs'],
  Tooling: ['Vite', 'Git', 'GitHub', 'VS Code'],
};
export const SKILLS = Object.entries(GROUPS).flatMap(([g, ws]) => ws.map((w) => ({ w, g })));

export const PROJECTS = [
  {
    tag: 'Realtime · Multiplayer · Game',
    title: "Grasshopper's",
    em: 'Playground',
    desc: 'A real-time, cross-device multiplayer party game hub (Sketch & Guess, Guess the Imposter, UNO) with live Socket.IO rooms, Canvas stroke streaming, and authoritative server state.',
    liveUrl: 'https://grasshoppers-playground.netlify.app',
    repoUrl: 'https://github.com/sudeepbhandari222/Grasshoppers-Playground',
    stack: ['React', 'TypeScript', 'Node.js', 'Socket.IO', 'Tailwind CSS', 'HTML5 Canvas'],
  },
  {
    tag: 'AI · Healthcare · Hackathon',
    title: 'SwasthyaSutra',
    em: 'Health',
    desc: 'A digital healthcare web platform built at a hackathon — featuring Sanjeevan AI health chat, doctor directory, appointment booking, emergency care, and smart device tracking.',
    collab: 'Built in collaboration with Saurav Bhusal',
    liveUrl: 'https://swasthyasutra.vercel.app',
    repoUrl: 'https://github.com/sudeepbhandari222/SwasthyaSutra',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'JavaScript'],
  },
  {
    tag: 'AgriTech · Accessibility · Hackathon',
    title: 'Kishan',
    em: 'Sathi',
    desc: 'An accessible agricultural marketplace prototype built for the HISSAN Inter College Hackathon 2083 — pairing a web marketplace with a simulated Nepali keypad phone (IVR 55555) via shared localStorage.',
    repoUrl: 'https://github.com/sudeepbhandari222/kishan-sathi',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'localStorage', 'IVR Sim'],
  },
];

export const STATS = [
  { label: 'Hackathons', value: 3, suffix: '', h: 3.6 },
  { label: 'Runner-Up', value: 1, suffix: 'st', h: 4.8 },
  { label: 'GitHub Commits', value: 32, suffix: '+', h: 4.1, liveGithub: true },
  { label: 'Certificates', value: 7, suffix: '', h: 3.8 },
];

export const JOURNEY = [
  {
    year: '2025',
    role: 'High School & First Code',
    place: 'Oxford Secondary School · Butwal',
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
