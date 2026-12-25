// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Nandhana Priya S',
  role: 'Computer Science Undergraduate | Full-Stack Developer | AI Enthusiast',
  intro:
    'I build intelligent, user-focused applications by combining modern web technologies with applied AI.',
  tagline: 'Full-stack development and applied AI, built for real use.',
  email: 'nandhanapriyas01@gmail.com',
  location: 'Chennai, India',
  github: 'https://github.com/nandhanapriyas',
  linkedin: 'https://linkedin.com/in/nandhanapriyas',
  portrait: 'nandhana-portrait.webp',
  resume: 'Nandhana_Priya_S_Resume.pdf',
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const skillGroups = [
  { id: 'ai', title: 'AI & Technologies', items: ['Retrieval-Augmented Generation (RAG)', 'Semantic Search', 'AI Systems'] },
  { id: 'frontend', title: 'Frontend', items: ['HTML', 'CSS', 'React.js', 'Tailwind CSS'] },
  { id: 'programming', title: 'Programming Languages', items: ['Python', 'JavaScript', 'Oracle SQL'] },
  { id: 'backend', title: 'Backend', items: ['Flask', 'FastAPI'] },
  { id: 'databases', title: 'Databases', items: ['SQLite', 'ChromaDB'] },
  { id: 'tools', title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
  { id: 'languages', title: 'Languages', items: ['Tamil', 'English'] },
];

// repo: paste the repository URL, e.g. 'https://github.com/nandhanapriyas/<repo>'.
// While it is null, the card links to the GitHub profile and says so.
export const projects = [
  {
    id: 'athenaeum',
    title: 'The Sketched Athenaeum',
    subtitle: 'AI-Powered Book Discovery and Recommendation System',
    tech: ['Python', 'React', 'FastAPI', 'ChromaDB', 'RAG', 'SQLite'],
    points: [
      'Developed a full-stack AI-powered book discovery platform with semantic search and personalized recommendations.',
      'Implemented Retrieval-Augmented Generation (RAG) with ChromaDB to support context-aware book recommendations.',
      'Integrated vector databases and external APIs for context-aware retrieval and book metadata enrichment.',
    ],
    repo: null,
  },
  {
    id: 'rightsguide',
    title: 'RightsGuide',
    subtitle: 'Legal Awareness and Decision-Support Platform',
    tech: ['React 18', 'Vite', 'JavaScript', 'Tailwind CSS', 'jsPDF', 'Lucide React'],
    points: [
      'Developed a rule-based legal awareness platform with React, Vite and Tailwind CSS.',
      'Implemented rule-based multi-agent orchestration for issue classification, legal rights analysis and action planning.',
      'Integrated an official legal knowledge base and automated complaint document generation with PDF and Word export.',
    ],
    repo: null,
  },
  {
    id: 'moneymate',
    title: 'MoneyMate AI',
    subtitle: 'AI-Powered Personal Finance & Investment Manager',
    tech: ['Python', 'Streamlit', 'SQLite3', 'Google Gemini 2.0 Flash', 'Pandas', 'Plotly'],
    points: [
      'Developed an AI-powered personal finance platform for tracking expenses, managing investments and monitoring portfolio performance.',
      'Integrated Google Gemini AI for financial queries, bank statement extraction, investment analysis and natural-language database querying.',
      'Implemented interactive financial dashboards, budget analysis, transaction categorization and Excel report generation.',
    ],
    repo: null,
  },
];

// Hero map. x and y are percentages of the map area.
export const mapProjects = [
  { id: 'athenaeum', label: 'The Sketched Athenaeum', x: 27, y: 25 },
  { id: 'rightsguide', label: 'RightsGuide', x: 77, y: 37 },
  { id: 'moneymate', label: 'MoneyMate AI', x: 39, y: 76 },
];

export const mapSkills = [
  { label: 'FastAPI', x: 13, y: 6, usedIn: ['athenaeum'] },
  { label: 'ChromaDB', x: 40, y: 6, usedIn: ['athenaeum'] },
  { label: 'RAG', x: 9, y: 40, usedIn: ['athenaeum'] },
  { label: 'React', x: 53, y: 25, usedIn: ['athenaeum', 'rightsguide'] },
  { label: 'Python', x: 21, y: 52, usedIn: ['athenaeum', 'moneymate'] },
  { label: 'SQLite', x: 42, y: 50, usedIn: ['athenaeum', 'moneymate'] },
  { label: 'JavaScript', x: 65, y: 59, usedIn: ['rightsguide'] },
  { label: 'Vite', x: 66, y: 11, usedIn: ['rightsguide'] },
  { label: 'Tailwind CSS', x: 84, y: 18, usedIn: ['rightsguide'] },
  { label: 'jsPDF', x: 91, y: 56, usedIn: ['rightsguide'] },
  { label: 'Lucide React', x: 82, y: 71, usedIn: ['rightsguide'] },
  { label: 'Streamlit', x: 13, y: 67, usedIn: ['moneymate'] },
  { label: 'Pandas', x: 14, y: 90, usedIn: ['moneymate'] },
  { label: 'Plotly', x: 41, y: 95, usedIn: ['moneymate'] },
  { label: 'Gemini 2.0 Flash', x: 74, y: 88, usedIn: ['moneymate'] },
];

export const experience = [
  {
    role: 'Product Intern',
    company: 'Kissflow',
    period: 'June 2026 – July 2026',
    points: [
      'Developed The Sketched Athenaeum, an AI-powered book discovery system using React, FastAPI, ChromaDB and RAG.',
      'Explored AI systems, their applications and integration into software products.',
      'Learned backend development concepts, system workflows and application design.',
    ],
    projectId: 'athenaeum',
  },
];

export const achievement = {
  title: '2nd Prize, PIXIL 2.0',
  text: "Secured 2nd Prize in the technical event at PIXIL 2.0, a National-Level Students Symposium held as part of CRYPTRIX'25 at St. Joseph's College of Engineering.",
  date: 'August 2025',
  certificate: {
    title: "2nd Prize, PIXIL 2.0 at CRYPTRIX'25",
    image: 'certificates/pixil.webp',
    thumb: 'certificates/pixil-thumb.webp',
    width: 1600,
    height: 1131,
  },
};

export const leadership = [
  {
    role: 'Executive, Project Management Team',
    org: 'Crescent Club of Finance',
    text: 'Coordinated project-related activities, supported team planning and contributed to organizing Finance Club initiatives and events.',
  },
  {
    role: 'Associate',
    org: 'Crescent Student Council',
    text: 'Assisted in coordinating student activities, supporting event organization and contributing to student engagement initiatives.',
  },
];

export const certificates = [
  {
    title: 'Fundamentals of Network Security and Cryptography',
    issuer: 'Packt',
    date: 'November 11, 2026',
    image: 'certificates/network-security.webp',
    thumb: 'certificates/network-security-thumb.webp',
    verify: 'https://coursera.org/verify/9GA4FGTVRELU',
  },
  {
    title: 'Programming with CSS, JavaScript and HTML',
    issuer: 'Birla Institute of Technology & Science, Pilani',
    date: 'November 10, 2026',
    image: 'certificates/web-programming.webp',
    thumb: 'certificates/web-programming-thumb.webp',
    verify: 'https://coursera.org/verify/1H9FFI659GIN',
  },
  {
    title: 'Introduction to Computer Vision and Image Processing',
    issuer: 'IBM',
    date: 'October 4, 2026',
    image: 'certificates/computer-vision.webp',
    thumb: 'certificates/computer-vision-thumb.webp',
    verify: 'https://coursera.org/verify/1BFZQCUDXR63',
  },
].map((c) => ({ ...c, width: 1600, height: 1236 }));

export const education = [
  {
    school: 'B.S. Abdur Rahman Crescent Institute of Science and Technology',
    course: 'B.Tech in Computer Science and Engineering',
    date: 'Expected Graduation: June 2028',
    cgpa: '9.00',
  },
  {
    school: 'S.C.S. Matriculation Higher Secondary School',
    course: 'Higher Secondary Education',
    date: 'May 2024',
  },
];
