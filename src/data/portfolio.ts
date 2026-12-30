export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  technologies: string[];
  visualType: 'sociallens' | 'signlang';
  githubUrl?: string;
  demoUrl?: string;
}

export interface ExperienceItem {
  index: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  verified: boolean;
  summary: string;
  responsibilities: string[];
}

export interface SkillCategory {
  index: string;
  title: string;
  descriptor: string;
  items: string[];
}

export interface AchievementItem {
  index: string;
  type: 'ACHIEVEMENT' | 'CERTIFICATION' | 'ACTIVITY';
  title: string;
  organization: string;
  year: string;
  placeholder: boolean;
  description: string;
}

export const PROFILE = {
  name: 'ARUNANSHU BASU',
  shortName: 'AB',
  role: 'Computer Science & Engineering (Data Science)',
  institution: 'Manipal University Jaipur',
  degreePeriod: '2024 – 2028',
  location: 'JAIPUR / BHOPAL, IN',
  availability: 'OPEN TO SUMMER 2027 INTERNSHIPS',
  positioning:
    'Computer Science & Engineering student specializing in Data Science, interested in Artificial Intelligence, Data Analytics, technology, business and creative problem-solving.',
  email: 'arunanshubasu8@gmail.com',
  linkedin: 'https://linkedin.com/in/arunanshu-basu-86238a326',
  github: 'https://github.com/Arunanshu01',
  resumePath: '/Arunanshu_Basu_Resume.pdf',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sociallens',
    index: '01',
    name: 'SOCIALLENS',
    subtitle: 'Social Media Sentiment Analysis & Insights Platform',
    category: 'SENTIMENT ANALYSIS / ML',
    year: '2025 – 2026',
    description:
      'An end-to-end social media sentiment analysis and insights platform trained on Sentiment140 to decode public tone, surface trending conversation signals, and recommend optimal posting times.',
    highlights: [
      'Built on the Sentiment140 dataset comprising 1.6 million labeled social media records.',
      'TF-IDF feature extraction pipeline configured to 5,000 high-signal features.',
      'Trained and compared Naive Bayes, Logistic Regression, and BiLSTM models for sentiment classification.',
      'Delivers trending topic insights and data-backed posting-time recommendations.',
    ],
    specs: [
      { label: 'DATASET', value: 'SENTIMENT140 · 1.6M' },
      { label: 'FEATURES', value: 'TF-IDF · 5,000' },
      { label: 'MODELS', value: 'NB · LOGREG · BILSTM' },
      { label: 'OUTPUT', value: 'TRENDS & TIMING' },
    ],
    technologies: [
      'Python',
      'Sentiment140',
      'TF-IDF (5,000)',
      'Naive Bayes',
      'Logistic Regression',
      'BiLSTM',
    ],
    visualType: 'sociallens',
  },
  {
    id: 'sign-language-recognition',
    index: '02',
    name: 'SIGN LANGUAGE RECOGNITION',
    subtitle: 'Deep Learning-Based Gesture Recognition',
    category: 'DEEP LEARNING / COMPUTER VISION',
    year: '2025 – 2026',
    description:
      'A deep learning-based gesture recognition system that extracts structured hand landmarks with MediaPipe and classifies temporal motion sequences through an LSTM network.',
    highlights: [
      'Real-time MediaPipe hand landmark extraction capturing 21 key landmarks per frame.',
      'Structured temporal representation encoding 132 features across 30-frame sequences.',
      'LSTM-based sequence model engineered for accurate gesture classification.',
      'Supports five core gestures: Hello, Thanks, Yes, No, and I Love You.',
    ],
    specs: [
      { label: 'EXTRACTION', value: 'MEDIAPIPE · 21 PTS' },
      { label: 'SEQUENCE', value: '132 FEAT × 30 FRAMES' },
      { label: 'ARCHITECTURE', value: 'LSTM CLASSIFIER' },
      { label: 'GESTURES', value: '5 SUPPORTED CLASSES' },
    ],
    technologies: [
      'MediaPipe',
      'Python',
      '21 Landmarks',
      '132 Features × 30 Frames',
      'LSTM',
      'Deep Learning',
    ],
    visualType: 'signlang',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    organization: 'IEEE Student Branch MUJ',
    role: 'Chairperson',
    period: '2026 – 27',
    location: 'Jaipur, India',
    verified: true,
    summary: 'Leading a student chapter of 200+ members at Manipal University Jaipur.',
    responsibilities: [
      'Oversee 75+ technical and cultural events reaching 5,000+ students.',
      'Manage event budgets, sponsorship outreach, industry collaborations, and promotional campaigns to grow participation and branch visibility.',
    ],
  },
  {
    index: '02',
    organization: 'TEDxMUJ',
    role: 'Convener',
    period: '2026 – 27',
    location: 'Jaipur, India',
    verified: true,
    summary: 'Directing end-to-end execution of TEDxMUJ 2027 (January 21–22, 2027).',
    responsibilities: [
      'Lead theme direction, speaker curation, sponsorship outreach, and marketing strategy.',
      'Coordinate cross-functional teams across operations, creative direction, and audience engagement.',
    ],
  },
  {
    index: '03',
    organization: 'Shiuli Foundation',
    role: 'Managing Director',
    period: 'May 2026 – Present',
    location: 'India',
    verified: true,
    summary: 'Leading community outreach initiatives for a volunteer-driven NGO.',
    responsibilities: [
      'Organized 15+ social outreach initiatives with 40+ volunteers; grew the organization from a 3-member team into a volunteer-driven community.',
      'Manage volunteer engagement, outreach planning, and resource allocation.',
    ],
  },
  {
    index: '04',
    organization: 'Genesis 6.0',
    role: 'Convener',
    period: '2026 [Verify Exact Dates]',
    location: 'Jaipur, India',
    verified: false,
    summary: 'Listed under leadership roles; detailed responsibilities can be added here.',
    responsibilities: [
      'Add verified scope, team size, and outcomes for Genesis 6.0 here.',
    ],
  },
  {
    index: '05',
    organization: 'IEEE Student Branch MUJ',
    role: 'Community Coordinator',
    period: '2024 – 25',
    location: 'Jaipur, India',
    verified: true,
    summary: 'Community coordination within IEEE Student Branch, Manipal University Jaipur.',
    responsibilities: [
      'Supported student community engagement and chapter initiatives across the academic year.',
    ],
  },
  {
    index: '06',
    organization: 'IEEE Student Branch MUJ',
    role: 'Senior Coordinator, Logistics',
    period: 'Dates Pending Verification',
    location: 'Jaipur, India',
    verified: false,
    summary: 'Logistics coordination role within IEEE Student Branch MUJ.',
    responsibilities: [
      'Add verified event logistics scope and timeline details here.',
    ],
  },
  {
    index: '07',
    organization: 'Startup Weekend Jaipur',
    role: 'Partnerships & Finance Core',
    period: 'Dates Pending Verification',
    location: 'Jaipur, India',
    verified: false,
    summary: 'Core team member across partnerships and finance for Startup Weekend Jaipur.',
    responsibilities: [
      'Add verified sponsorship, partnership, or finance responsibilities here.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: '01',
    title: 'PROGRAMMING',
    descriptor: 'Foundational languages for systems, algorithms, and data querying.',
    items: ['Python', 'C', 'SQL'],
  },
  {
    index: '02',
    title: 'DATA & ANALYTICS',
    descriptor: 'Cleaning, structuring, analyzing, and visualizing real-world datasets.',
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Data Analysis', 'Data Visualization'],
  },
  {
    index: '03',
    title: 'AI & MACHINE LEARNING',
    descriptor: 'Building predictive models, sequence networks, and generative pipelines.',
    items: ['Machine Learning', 'Deep Learning', 'Generative AI'],
  },
  {
    index: '04',
    title: 'TOOLS',
    descriptor: 'Version control, collaborative workflows, and development environments.',
    items: ['GitHub', 'Git', 'Jupyter Notebook', 'VS Code'],
  },
  {
    index: '05',
    title: 'PROFESSIONAL SKILLS',
    descriptor: 'Cross-functional execution across technical teams, events, and strategy.',
    items: ['Leadership', 'Communication', 'Collaboration', 'Event Management', 'Problem-Solving'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    type: 'ACHIEVEMENT',
    title: '[ADD VERIFIED AWARD OR RECOGNITION]',
    organization: 'Competition / Institution Name',
    year: 'YYYY',
    placeholder: true,
    description:
      'Editable slot reserved for hackathon wins, academic honors, or leadership recognitions. Never fabricated.',
  },
  {
    index: '02',
    type: 'CERTIFICATION',
    title: '[ADD VERIFIED CERTIFICATION TITLE]',
    organization: 'Issuing Platform / Organization',
    year: 'YYYY',
    placeholder: true,
    description:
      'Editable slot reserved for completed AI, Data Science, or cloud certifications with credential IDs.',
  },
  {
    index: '03',
    type: 'ACTIVITY',
    title: 'IEEE SB MUJ · TEDxMUJ · Shiuli Foundation',
    organization: 'Manipal University Jaipur & Jaipur Ecosystem',
    year: '2024 – 2027',
    placeholder: false,
    description:
      'Active leadership and organizing involvement spanning student tech communities, flagship speaker events, startup ecosystems, and NGO outreach.',
  },
  {
    index: '04',
    type: 'ACTIVITY',
    title: '[ADD ADDITIONAL EXTRACURRICULAR / PUBLICATION]',
    organization: 'Journal / Club / Event Name',
    year: 'YYYY',
    placeholder: true,
    description:
      'Editable slot for research papers, speaking engagements, workshops conducted, or volunteering milestones.',
  },
];

export const MARQUEE_WORDS = [
  'PYTHON',
  'MACHINE LEARNING',
  'DEEP LEARNING',
  'GENERATIVE AI',
  'DATA ANALYTICS',
  'MEDIAPIPE',
  'LSTM',
  'SQL',
  'LEADERSHIP',
  'PROBLEM-SOLVING',
  'SYSTEMS THINKING',
  'CREATIVE DIRECTION',
];
