export interface ProjectItem {
  id: string
  title: string
  category: string
  subtitle: string
  oneLiner: string
  description: string
  problem: string
  solution: string
  architecture: string
  contribution: string
  highlights: string[]
  coverImage: string
  screenshotImage: string
  icon: string
  tech: string[]
  github: string
  demo?: string
  featured: boolean
  accentRgb: string
  accentColor: string
}

export interface SkillCategory {
  category: string
  description: string
  skills: { name: string; tag?: string }[]
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  current?: boolean
  description: string
  highlight?: string
  bullets: string[]
  tags: string[]
}

export const portfolio = {
  name: 'Kishore S',
  fullName: 'Kishore Saravanan',
  roles: ['Full Stack Developer', 'AI Engineer'],
  tagline: 'Full Stack Developer building practical AI applications & scalable systems.',
  location: 'Chennai, Tamil Nadu, India',
  availability: 'Open to Opportunities',
  email: 'kishore2005a34@gmail.com',
  github: 'https://github.com/Kishore-Procode',
  linkedin: 'https://www.linkedin.com/in/kishoreprocode/',
  resumeUrl: '/Kishore_S_Resume.pdf',
  summary:
    'Full Stack Developer and Computer Science Engineering student from Chennai, specializing in building responsive web applications with React, Next.js, and TypeScript, backed by robust REST APIs in FastAPI and Node.js. Focused on practical AI solutions—including on-device LLMs, multi-agent evaluation workflows, and privacy-first local NLP.',
  philosophy: 'Build useful things. Learn continuously. Improve through practice.',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Agni College of Technology',
    period: 'Aug 2023 – 2027',
    location: 'Chennai, India',
    cgpa: '7.52',
  },
  hsc: {
    school: 'V.O.C Vidyalaya Matric. Hr. Sec. School',
    period: 'May 2023',
    location: 'Chennai, India',
  },
  experience: [
    {
      role: 'Full Stack Developer',
      company: 'CONPRG Technologies',
      period: 'June 2024 – June 2026',
      location: 'Chennai, India',
      current: false,
      description:
        'Engineered responsive web applications, integrated REST APIs, and optimized frontend asset pipelines.',
      highlight: '45% reduction in website load times.',
      bullets: [
        'Built responsive web interfaces and reusable component systems using React and Tailwind CSS.',
        'Engineered REST APIs using FastAPI and Node.js with structured data validation.',
        'Refactored frontend asset bundling and caching, reducing website load times by 45%.',
      ],
      tags: ['React', 'Tailwind CSS', 'FastAPI', 'Node.js', 'CI/CD'],
    },
    {
      role: 'Search Engine Development',
      company: 'ENCRYPTA',
      period: 'Current',
      location: 'Initiative',
      current: true,
      description: 'Contributing to search engine indexing and information retrieval pipelines.',
      bullets: [
        'Developing search engine indexing pipelines and service architectures.',
        'Optimizing query evaluation workflows and retrieval algorithms for efficiency.',
      ],
      tags: ['Search Systems', 'Information Retrieval', 'System Architecture', 'Backend Engineering'],
    },
  ] as ExperienceItem[],
  achievements: [
    {
      title: 'Neurothon 2026 Finalist',
      desc: 'Selected among top finalist teams for developing innovative healthcare triage technology.',
    },
    {
      title: 'VIT 2026 Shortlist',
      desc: 'Shortlisted in competitive technical rounds for applied engineering and software architecture.',
    },
    {
      title: 'VibeWithSingularity 2026 Shortlist',
      desc: 'Recognized for offline-first AI workplace hub prototype running local on-device inference.',
    },
    {
      title: 'Web Performance Optimization',
      desc: 'Achieved a resume-reported 45% load time improvement via asset tuning and caching.',
    },
    {
      title: 'Local Test Server Hosting',
      desc: 'Repurposed dedicated local test hardware over LAN for testing full-stack APIs and database services with high uptime.',
    },
  ],
  certifications: [
    { name: 'Python Programming', issuer: 'Coursera', credentialType: 'Course Certificate' },
    { name: 'React.js', issuer: 'Simplilearn', credentialType: 'Skill Certification' },
    { name: 'Java Basics', issuer: 'Skillrack', credentialType: 'Coding Assessment' },
    { name: 'SQL', issuer: 'Skillrack', credentialType: 'Database Assessment' },
    { name: 'Design Thinking', issuer: 'Infosys Springboard', credentialType: 'Professional Course' },
    { name: 'Claude AI', issuer: 'Outskill', credentialType: 'Applied AI Workshop' },
    { name: 'AIML Programme (2026)', issuer: 'TNS Foundation', credentialType: 'Foundational Training' },
    { name: 'Full Stack Development – React.js (2024)', issuer: 'Udemy', credentialType: 'Comprehensive Course' },
  ],
  skills: [
    {
      category: 'Frontend',
      description: 'Responsive, accessible, and high-performance user interfaces',
      skills: [
        { name: 'HTML' },
        { name: 'CSS' },
        { name: 'JavaScript' },
        { name: 'TypeScript' },
        { name: 'React.js' },
        { name: 'Tailwind CSS' },
      ],
    },
    {
      category: 'Backend',
      description: 'Robust server architecture and scalable REST APIs',
      skills: [
        { name: 'Node.js' },
        { name: 'Express.js' },
        { name: 'FastAPI' },
        { name: '.NET Core' },
        { name: 'REST API Development' },
      ],
    },
    {
      category: 'Programming & Databases',
      description: 'Core programming languages and relational data stores',
      skills: [
        { name: 'Python' },
        { name: 'Java (Basics)' },
        { name: 'SQL' },
        { name: 'MySQL' },
        { name: 'PostgreSQL' },
      ],
    },
    {
      category: 'AI & Machine Learning',
      description: 'Intelligent systems, on-device models, and NLP pipelines',
      skills: [
        { name: 'Generative AI' },
        { name: 'Large Language Models' },
        { name: 'Prompt Engineering' },
        { name: 'Pandas' },
        { name: 'NumPy' },
        { name: 'Scikit-learn' },
        { name: 'Deep Learning Fundamentals' },
      ],
    },
    {
      category: 'Developer Tools',
      description: 'DevOps, CI/CD automation, API testing, and collaborative tooling',
      skills: [
        { name: 'Git' },
        { name: 'GitHub' },
        { name: 'GitLab' },
        { name: 'CI/CD' },
        { name: 'Postman' },
        { name: 'Figma' },
        { name: 'Linux' },
      ],
    },
  ] as SkillCategory[],
  projects: [
    {
      id: 'neurotriage',
      title: 'NeuroTriage',
      category: 'AI · Healthcare · Progressive Web App',
      subtitle: 'Mobile-first, multilingual triage with offline rule-based fallback',
      oneLiner:
        'A mobile-first health triage PWA delivering voice-enabled symptom guidance in 4 Indian languages with on-device offline rule fallback.',
      description:
        'NeuroTriage is a mobile-first progressive web application built to assist community health workers and rural patients with preliminary health assessment, voice intake in regional languages, and offline emergency guidance.',
      problem:
        'Rural communities often face critical healthcare bottlenecks: severe doctor shortages, language barriers, and unstable cellular connectivity that breaks cloud-dependent health apps during emergencies.',
      solution:
        'Engineered a hybrid triage workflow that utilizes Google Gemini AI when connected, and automatically falls back to an offline deterministic rule-based knowledge base when offline. Integrated speech-to-text intake supporting English, Hindi, Tamil, and Telugu.',
      architecture:
        'Built with React, TypeScript, and Vite configured as a PWA. State is coordinated via Zustand across role-based portals (Patient, Doctor, Health Worker). Supabase edge functions proxy Gemini API interactions with battery-aware model scaling, while local browser storage powers offline symptom matching.',
      contribution:
        'Architected the client-side state machine in Zustand, implemented the offline triage rule engine fallback, integrated multi-lingual voice intake, and built the responsive mobile role dashboards.',
      highlights: [
        'Dedicated role-based portals for Patients, Doctors, and Community Health Workers',
        'Hybrid AI triage backed by deterministic local rules when network connectivity drops',
        'Voice symptom intake supporting English, Hindi, Tamil, and Telugu',
        'Battery-level detection adjusting AI workload, plus one-tap emergency SOS protocol',
      ],
      coverImage: '/portfolio/projects/neurotriage-cover.webp',
      screenshotImage: '/portfolio/projects/neurotriage-screenshot.webp',
      icon: '/portfolio/icons/neurotriage.svg',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Google Gemini AI', 'Zustand', 'PWA'],
      github: 'https://github.com/Kishore-Procode/NeuroTriage',
      featured: true,
      accentRgb: '34,211,238',
      accentColor: '#22D3EE',
    },
    {
      id: 'vibework',
      title: 'VibeWork',
      category: 'Full Stack · AI · Productivity',
      subtitle: 'Offline-first workplace hub with private on-device LLM inference',
      oneLiner:
        'An offline-first team productivity platform combining Kanban tasking, daily logs, and role-filtered dashboards powered by private on-device LLMs.',
      description:
        'VibeWork is an offline-first team operations hub designed for teams requiring task coordination, work logging, and AI assistance without transmitting proprietary company data to external cloud inference APIs.',
      problem:
        'Modern productivity tools rely heavily on external cloud APIs, causing latency issues in field operations and creating data privacy concerns when employees paste internal logs and notes into third-party LLMs.',
      solution:
        'Built a complete workplace operations platform running local on-device LLM inference via the RunAnywhere SDK. Implemented role-aware dashboards (employee, lead, manager, HR, field worker) with deterministic fallbacks when hardware acceleration is unavailable.',
      architecture:
        'React frontend bundled with Vite and Tailwind CSS. Client state and offline persistence are managed through a local browser storage abstraction and Zustand middleware. On-device models run locally with graceful fallback mocks, ensuring zero operational downtime.',
      contribution:
        'Designed the entire full-stack application architecture, implemented role-filtered navigation and workflows, built the local persistence layer, and integrated on-device LLM execution.',
      highlights: [
        'Zero cloud dependency for inference — runs locally on device via RunAnywhere SDK',
        'Role-aware operational dashboards for Employees, Leads, Managers, HR, and Field Workers',
        'Built-in task Kanban, daily work logger, knowledge vault, code review helper, and risk predictor',
        'Local storage persistence with deterministic fallback responses ensuring 100% offline usability',
      ],
      coverImage: '/portfolio/projects/vibework-cover.webp',
      screenshotImage: '/portfolio/projects/vibework-screenshot.webp',
      icon: '/portfolio/icons/vibework.svg',
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'RunAnywhere SDK', 'Zustand', 'shadcn/ui'],
      github: 'https://github.com/Kishore-Procode/SingularityHack',
      demo: 'https://singularity-hack.vercel.app',
      featured: true,
      accentRgb: '167,139,250',
      accentColor: '#A78BFA',
    },
    {
      id: 'claimagent',
      title: 'ClaimAgent',
      category: 'AI Agents · Automation · Insurance Tech',
      subtitle: 'AI-powered forensic claims investigation pipeline',
      oneLiner:
        'A multi-agent forensic claims investigation pipeline that evaluates claim descriptions against visual damage photos via Vision-Language Models.',
      description:
        'VisionClaim Investigator is an automated insurance claim assessment system that processes claimant conversations and submitted visual evidence through a sequence of specialized AI agents to generate structured, auditable verdicts.',
      problem:
        'Traditional damage claim review relies on manual adjuster inspection or simple one-shot classifiers, leading to high processing backlogs, human inconsistency, and vulnerability to photographic fraud.',
      solution:
        'Developed a modular multi-agent reasoning chain where each agent performs a verifiable step: extracting claimed damage, generating a visual evidence checklist, analyzing image severity via VLM, cross-referencing coverage, and running a self-critique pass.',
      architecture:
        'FastAPI backend written in Python coordinating specialized agent classes. Employs OpenRouter VLM endpoints for multi-modal reasoning. Streams step-by-step progress to a real-time web dashboard over WebSockets, displaying an Evidence Board and diagnostic console.',
      contribution:
        'Implemented the multi-agent pipeline orchestration in Python, built the WebSocket real-time communication channel, integrated VLM visual reasoning, and created the interactive inspection dashboard.',
      highlights: [
        '7-stage agent pipeline: Extractor, Evidence Checklist, Image Analyzer, Coverage, History, Contradiction, and Verdict',
        'Secondary integrity checks: EXIF metadata validation, perceptual image hashing, and automated self-critique',
        'Real-time WebSocket streaming dashboard monitoring individual agent tokens, latency, and outputs',
      ],
      coverImage: '/portfolio/projects/claimagent-cover.webp',
      screenshotImage: '/portfolio/projects/claimagent-screenshot.webp',
      icon: '/portfolio/icons/claimagent.svg',
      tech: ['Python', 'FastAPI', 'WebSockets', 'OpenRouter VLM', 'Computer Vision'],
      github: 'https://github.com/Kishore-Procode/ClaimAgent',
      featured: false,
      accentRgb: '129,140,248',
      accentColor: '#818CF8',
    },
    {
      id: 'local-resume-checker',
      title: 'Local Resume Checker',
      category: 'Python · NLP · Career Technology',
      subtitle: 'Privacy-focused local resume & job match analyzer',
      oneLiner:
        'A 100% private resume and job description analyzer performing skill extraction and semantic embedding alignment entirely on the user\'s local machine.',
      description:
        'A privacy-first desktop web tool that analyzes resumes against job descriptions using local NLP parsing, skill taxonomy extraction, and semantic embeddings without sending private career data to cloud LLM APIs.',
      problem:
        'Job seekers frequently upload confidential resumes containing contact info and employment history to online ATS checkers, risking unconsented data scraping and third-party storage.',
      solution:
        'Constructed an on-device Python NLP pipeline that extracts hard/soft skills using taxonomy-driven matching, parses PDF/DOCX files locally, and calculates semantic contextual similarity using open-source sentence-transformers.',
      architecture:
        'Python FastAPI backend running locally alongside a React/Vite frontend with Tailwind CSS and Recharts. Text parsing uses PyMuPDF and python-docx; NLP relies on spaCy and RapidFuzz; embeddings are computed with sentence-transformers (all-MiniLM-L6-v2) and scikit-learn cosine similarity.',
      contribution:
        'Built the FastAPI document processing endpoints, implemented the 8-factor weighted scoring algorithm, integrated local transformer embeddings, and designed the React analytical report dashboard.',
      highlights: [
        '100% private and offline execution — no candidate data leaves the local machine',
        'Semantic contextual alignment using sentence-transformers (all-MiniLM-L6-v2) and spaCy skill taxonomy',
        '8-factor weighted scoring covering keyword overlap, format readability, and action verb density',
      ],
      coverImage: '/portfolio/projects/local-resume-checker-cover.webp',
      screenshotImage: '/portfolio/projects/local-resume-checker-screenshot.webp',
      icon: '/portfolio/icons/local-resume-checker.svg',
      tech: ['Python', 'FastAPI', 'spaCy', 'Sentence Transformers', 'React', 'Tailwind CSS'],
      github: 'https://github.com/Kishore-Procode/Local_Resume_Checker',
      featured: false,
      accentRgb: '56,189,248',
      accentColor: '#38BDF8',
    },
    {
      id: 'agnis-capsule',
      title: "Agni's Capsule",
      category: 'Web Development · Privacy · Digital Time Capsule',
      subtitle: 'Encrypted digital time capsule & batch memory ledger',
      oneLiner:
        'A digital time capsule and batch memory ledger for the B.Tech CSE Batch of 2027 with client-side Web Crypto encryption and scheduled delivery.',
      description:
        'A digital time capsule and cohort memory ledger platform enabling engineering classmates to record, encrypt, and schedule personal messages and memories for future graduation delivery.',
      problem:
        'College batches lack secure, dedicated platforms to preserve shared hackathon memories, personal milestones, and sealed letters for long horizons without trusting unencrypted centralized databases.',
      solution:
        'Designed an archival web application integrating client-side AES-256-GCM encryption via the Web Crypto API, sovereign Google Drive storage, and an outbox dispatch engine that keeps messages sealed until designated dates.',
      architecture:
        'React frontend built with TypeScript and Tailwind CSS paired with a FastAPI and PostgreSQL backend. Content encryption occurs in the browser using Web Crypto AES-GCM before transport; the backend schedules delivery via an idempotent transactional outbox worker.',
      contribution:
        'Developed client-side encryption flows, designed the batch ledger UI screens, implemented Google Drive integration handlers, and built the FastAPI backend delivery scheduler.',
      highlights: [
        'Client-side AES-256-GCM encryption using browser Web Crypto API before database persistence',
        'Transactional outbox delivery engine ensuring idempotent dispatch and failure recovery',
        'B.Tech CSE Batch of 2027 memory ledger with sovereign Google Drive attachment integration',
      ],
      coverImage: '/portfolio/projects/agnis-capsule-cover.webp',
      screenshotImage: '/portfolio/projects/agnis-capsule-screenshot.webp',
      icon: '/portfolio/icons/agnis-capsule.svg',
      tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Web Crypto API'],
      github: 'https://github.com/Kishore-Procode/Agni-s_Capsule',
      featured: false,
      accentRgb: '244,114,182',
      accentColor: '#F472B6',
    },
  ] as ProjectItem[],
}
