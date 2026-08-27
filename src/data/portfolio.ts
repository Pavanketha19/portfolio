export interface Project {
  id: string;
  name: string;
  subtitle?: string;
  description: string;
  longDescription?: string;
  featured: boolean;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  image: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface TimelineItem {
  id: string;
  type: 'education' | 'experience' | 'hackathon' | 'expo' | 'achievement';
  title: string;
  organization: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  verificationUrl: string;
}

export const HERO_DATA = {
  name: "Purna Pavan",
  role: "Developer • Builder • AI Enthusiast",
  bio: "I design and build fast, reliable web applications and intelligent AI experiences with a focus on clean architecture, minimal design, and seamless performance.",
  primaryCTA: {
    label: "View Projects",
    href: "#projects",
  },
  secondaryCTA: {
    label: "Contact Me",
    href: "#contact",
  },
  socials: {
    github: "https://github.com/purnapavanketa",
    linkedin: "https://linkedin.com/in/purnapavanketa",
    email: "purnapavanketa@gmail.com",
  },
};

export const ABOUT_DATA = {
  title: "About Me",
  paragraphs: [
    {
      label: "What I Build",
      text: "Full-stack web applications that solve real-world problems. I prioritize clean user interfaces, intuitive user flows, and maintainable, robust codebases.",
    },
    {
      label: "Tech Stack",
      text: "Modern JavaScript & TypeScript ecosystems: React, Next.js, Node.js, Express, Tailwind CSS, Supabase, PostgreSQL, and MongoDB.",
    },
    {
      label: "AI & Modern Web",
      text: "Fascinated by the intersection of LLMs, Generative AI, and web engineering. I actively explore prompt engineering and AI-augmented developer tools to build smarter web products.",
    },
    {
      label: "Problem Solving",
      text: "Less, but better. I eliminate redundant clutter, break down complex logic into clear components, and build with scalability and accessibility first.",
    },
  ],
};

export const SKILLS_DATA: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js"],
  },
  {
    category: "Database",
    skills: ["MongoDB", "PostgreSQL", "Supabase"],
  },
  {
    category: "Tools",
    skills: ["Git", "GitHub", "Vercel"],
  },
  {
    category: "Interests",
    skills: ["AI", "Generative AI", "Prompt Engineering"],
  },
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "roomster",
    name: "Roomster / RoomNearMe",
    subtitle: "Featured Project",
    description: "A location-aware room and flatmate finder connecting students and professionals with verified spaces.",
    longDescription: "Built to solve the hassle of urban housing, Roomster enables users to discover verified rooms nearby, filter listings by budget and amenities, communicate via real-time messaging, and match with compatible flatmates.",
    featured: true,
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Node.js"],
    githubUrl: "https://github.com/purnapavanketa/roomster",
    liveUrl: "https://roomster-app.vercel.app",
    image: "/images/projects/roomster.svg",
  },
  {
    id: "ai-prompt-studio",
    name: "AI Prompt Studio",
    subtitle: "AI Sandbox & Optimizer",
    description: "Generative AI prompt optimization sandbox and structured prompt management workspace.",
    longDescription: "An interactive web app for designing, benchmarking, and versioning prompts for LLMs with custom variable templates and token efficiency analysis.",
    featured: false,
    tags: ["React", "TypeScript", "Express.js", "OpenAI API", "Tailwind CSS"],
    githubUrl: "https://github.com/purnapavanketa/ai-prompt-studio",
    liveUrl: "https://ai-prompt-studio.vercel.app",
    image: "/images/projects/prompt-studio.svg",
  },
  {
    id: "devsync",
    name: "DevSync Platform",
    subtitle: "Collaborative Snippets",
    description: "Real-time collaborative code snippet manager and document workspace for developer teams.",
    longDescription: "Enables instant code sharing, syntax highlighting, versioned history, and live peer editing using WebSockets and Supabase real-time subscriptions.",
    featured: false,
    tags: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "WebSockets"],
    githubUrl: "https://github.com/purnapavanketa/devsync",
    liveUrl: "https://devsync-hub.vercel.app",
    image: "/images/projects/devsync.svg",
  },
  {
    id: "smart-expense",
    name: "SmartExpense Tracker",
    subtitle: "Financial Dashboard",
    description: "Minimalist personal finance analytics dashboard with automated spending categorization.",
    longDescription: "A sleek, distraction-free money tracker featuring dynamic chart visualization, monthly budget insights, and CSV export functionality.",
    featured: false,
    tags: ["React", "TypeScript", "PostgreSQL", "Node.js", "Tailwind CSS"],
    githubUrl: "https://github.com/purnapavanketa/smartexpense",
    liveUrl: "https://smartexpense.vercel.app",
    image: "/images/projects/smartexpense.svg",
  },
];

export const TIMELINE_DATA: TimelineItem[] = [
  {
    id: "t1",
    type: "education",
    title: "B.Tech in Computer Science & Engineering",
    organization: "University College of Engineering",
    period: "2022 — 2026",
    description: "Specializing in Software Engineering, Web Technologies, and Artificial Intelligence. Active member of technical coding clubs.",
    highlights: ["Focus on Data Structures, Web Systems & Modern AI", "Consistently high academic standing"],
  },
  {
    id: "t2",
    type: "experience",
    title: "Full Stack Developer Intern",
    organization: "Tech Innovation Labs",
    period: "2024 — Present",
    description: "Developing responsive frontend modules with React & Next.js, building RESTful API endpoints, and improving client application load times.",
    highlights: ["Built key dashboard workflows", "Optimized API responses and reduced load latency by 30%"],
  },
  {
    id: "t3",
    type: "expo",
    title: "Project Expo Spotlight — Roomster",
    organization: "Annual Tech Expo",
    period: "2025",
    description: "Presented Roomster / RoomNearMe platform to academic panels and industry guests, demonstrating real-time geolocation housing search.",
    highlights: ["Awarded Best Consumer Web Application", "Demonstrated live database synchronization and interactive map search"],
  },
  {
    id: "t4",
    type: "hackathon",
    title: "State Level Developer Hackathon",
    organization: "Regional DevCon",
    period: "2024",
    description: "Co-built an AI-powered emergency request routing dashboard within 24 hours.",
    highlights: ["Top 3 Finalist out of 80+ competing teams", "Implemented live WebSocket updates and prompt routing"],
  },
  {
    id: "t5",
    type: "achievement",
    title: "Open Source & Developer Community",
    organization: "GitHub Ecosystem",
    period: "2023 — Present",
    description: "Active contributor to open-source UI libraries, documentation, and web performance utilities.",
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "c1",
    title: "Meta Front-End Developer Professional Certificate",
    issuer: "Meta / Coursera",
    year: "2024",
    verificationUrl: "https://coursera.org/verify/meta-frontend-purna-pavan",
  },
  {
    id: "c2",
    title: "JavaScript Algorithms and Data Structures",
    issuer: "freeCodeCamp",
    year: "2024",
    verificationUrl: "https://freecodecamp.org/certification/purnapavanketa/javascript-algorithms-and-data-structures",
  },
  {
    id: "c3",
    title: "Prompt Engineering for Developers",
    issuer: "DeepLearning.AI",
    year: "2024",
    verificationUrl: "https://deeplearning.ai/verify/prompt-engineering-purna",
  },
  {
    id: "c4",
    title: "Full Stack Web Development with Node.js & React",
    issuer: "Udemy Certified",
    year: "2023",
    verificationUrl: "https://udemy.com/certificate/UC-fullstack-purna-pavan",
  },
];
