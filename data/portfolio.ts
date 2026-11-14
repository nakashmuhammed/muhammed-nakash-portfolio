export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: "Client Work" | "Full-Stack" | "Enterprise" | "Healthcare" | "Web Development" | "Academic";
  description: string;
  impact: string;
  highlights: string[];
  tech: string[];
  image?: string;
  live?: string;
  github?: string;
  featured?: boolean;
  role: string;
  accent: "emerald" | "indigo" | "amber" | "cyan" | "blue" | "purple";
  metrics?: { label: string; value: string }[];
}

export const profile = {
  name: "Muhammed Nakash Latheef",
  shortName: "Muhammed Nakash",
  role: "Software Developer",
  status: "Available for Full-time Roles in UAE",
  location: "Dubai, United Arab Emirates",
  nationality: "Indian",
  visaStatus: "Visit / Immediate Joiner",
  email: "m.nakash.latheef@gmail.com",
  phone: "+971 52 116 2939",
  whatsapp: "https://wa.me/971521162939",
  linkedin: "https://www.linkedin.com/in/muhammed-nakash-latheef",
  github: "https://github.com/nakashmuhammed",
  website: "https://muhammed-nakash-portfolio.vercel.app",
  cv: "/resume/Muhammed_Nakash_Latheef_CV.pdf",
  bio: "BCA graduate and Junior Software Developer with full-stack internship experience and a production UAE freelance delivery. Skilled in building responsive web applications and REST APIs across React, Next.js, Node.js, Express, and PostgreSQL.",
  about:
    "I am a Dubai-based software developer who transforms real business requirements into clean, dependable web applications. My experience ranges from developing deal management modules and AI bots for a live CRM platform to architecting FINORA — a custom financial ledger & due management application delivered for a UAE typing center. With a solid foundation in modern JavaScript, TypeScript, and the MERN stack, I build with attention to clean code, responsive UX, and reliable data persistence.",
  stats: [
    { value: "1+", label: "Years Experience" },
    { value: "5", label: "Shipped Projects" },
    { value: "MERN", label: "Core Stack" },
    { value: "Dubai", label: "Immediate Onsite Availability" },
  ],
};

export const skillsByCategory = [
  {
    category: "Frontend Development",
    description: "Creating responsive, accessible, and reactive user interfaces",
    skills: [
      { name: "React.js", level: "Advanced", icon: "react" },
      { name: "Next.js (App Router)", level: "Proficient", icon: "nextjs" },
      { name: "TypeScript", level: "Proficient", icon: "typescript" },
      { name: "JavaScript (ES6+)", level: "Advanced", icon: "javascript" },
      { name: "Tailwind CSS", level: "Advanced", icon: "tailwind" },
      { name: "Redux Toolkit", level: "Intermediate", icon: "redux" },
      { name: "HTML5 & Semantic UI", level: "Advanced", icon: "html" },
      { name: "CSS3 & Animations", level: "Advanced", icon: "css" },
    ],
  },
  {
    category: "Backend & Databases",
    description: "Architecting secure RESTful services and database schemas",
    skills: [
      { name: "Node.js", level: "Proficient", icon: "nodejs" },
      { name: "Express.js", level: "Proficient", icon: "express" },
      { name: "PostgreSQL", level: "Proficient", icon: "postgresql" },
      { name: "MongoDB", level: "Proficient", icon: "mongodb" },
      { name: "RESTful APIs", level: "Advanced", icon: "api" },
      { name: "Supabase & Auth", level: "Proficient", icon: "supabase" },
      { name: "JWT Authentication", level: "Proficient", icon: "jwt" },
      { name: "RDBMS Architecture", level: "Intermediate", icon: "database" },
    ],
  },
  {
    category: "DevOps, Tools & Workflow",
    description: "Modern developer environment, version control, and deployment",
    skills: [
      { name: "Git & GitHub", level: "Advanced", icon: "git" },
      { name: "Vercel Deployment", level: "Proficient", icon: "vercel" },
      { name: "Postman API Testing", level: "Proficient", icon: "postman" },
      { name: "Vite Bundler", level: "Advanced", icon: "vite" },
      { name: "VS Code", level: "Advanced", icon: "vscode" },
      { name: "Axios & Fetch API", level: "Advanced", icon: "axios" },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "finora",
    number: "01",
    title: "FINORA — Finance & Due Management",
    subtitle: "UAE Client Production Application",
    category: "Client Work",
    featured: true,
    accent: "emerald",
    role: "Sole Full-Stack Developer (Freelance)",
    description:
      "A complete production web application engineered for a UAE-based typing center in Dubai. Replaced manual spreadsheet record-keeping with an automated financial tracking system that monitors customer debts, transactions, repayments, and live collection balances.",
    impact:
      "Automated financial audits and reduced daily bookkeeping reconciliation time from 2 hours to under 10 minutes with instant debt settlement tracking.",
    highlights: [
      "Customer ledger with active debt status, repayment tracking, and overdue reminders",
      "Dynamic visual analytics with monthly collection breakdowns and balance charts",
      "Secure role-based access powered by Supabase Authentication and row-level security",
      "Persistent cloud database on PostgreSQL with automated transactional integrity",
    ],
    tech: ["React", "Vite", "JavaScript", "Tailwind CSS", "Supabase", "PostgreSQL", "GitHub", "Vercel"],
    github: "https://github.com/nakashmuhammed",
    metrics: [
      { label: "Bookkeeping Time", value: "-90%" },
      { label: "Data Accuracy", value: "100%" },
      { label: "Deployment", value: "Production" },
    ],
  },
  {
    id: "crm-ai",
    number: "02",
    title: "CRM Suite with AI Assistant Bot",
    subtitle: "Enterprise Customer Relationship Management",
    category: "Enterprise",
    featured: true,
    accent: "indigo",
    role: "Full-Stack Developer Intern",
    image: "/projects/crm.png",
    description:
      "A modular enterprise CRM application built during internship at Upcode Software Labs. Designed to streamline lead conversions, manage active deals pipelines, track client communications, and provide real-time AI conversational assistance directly inside the CRM dashboard.",
    impact:
      "Engineered the core Deals Management module and integrated the CRM AI bot for contextual lead and sales queries.",
    highlights: [
      "Built interactive Deals Management module with drag-and-drop pipeline stages",
      "Integrated conversational CRM AI Bot capable of answering inquiries about deal metrics",
      "Developed reusable UI component library in React, Next.js, and Tailwind CSS",
      "Created and connected secure Node.js REST API endpoints with PostgreSQL persistence",
    ],
    tech: ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "Tailwind CSS", "REST APIs"],
    live: "https://crm-software-frontend-one.vercel.app/dashboard",
    github: "https://github.com/nakashmuhammed",
    metrics: [
      { label: "Pipeline Stages", value: "Multi-tier" },
      { label: "AI Bot", value: "Integrated" },
      { label: "Stack", value: "Next.js/Node" },
    ],
  },
  {
    id: "ecommerce-nextjs",
    number: "03",
    title: "E-Commerce Web Application",
    subtitle: "Modern Full-Stack Shopping Experience",
    category: "Web Development",
    featured: false,
    accent: "blue",
    role: "Full-Stack Developer (Personal Project)",
    image: "/projects/nextjsfrontend.png",
    description:
      "A modern, responsive e-commerce web application engineered with Next.js and TypeScript. Features end-to-end product catalog browsing, dynamic category filtering, instant search, state-managed shopping cart, and seamless checkout workflows.",
    impact:
      "Delivered optimized sub-second page transitions and responsive user interactions using Next.js App Router and Redux Toolkit state management.",
    highlights: [
      "Dynamic product catalog with real-time category filtering, search, and sorting",
      "Persistent cart management with Redux Toolkit for seamless multi-device shopping state",
      "Responsive, mobile-first design implemented with Tailwind CSS utility architecture",
      "Type-safe component system built on React 19, Next.js, and TypeScript",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux Toolkit"],
    live: "https://ecart-nextjs.vercel.app/",
    github: "https://github.com/nakashmuhammed/ecommerce-backend",
    metrics: [
      { label: "Framework", value: "Next.js" },
      { label: "Type Safety", value: "TypeScript" },
      { label: "State", value: "Redux Toolkit" },
    ],
  },
  {
    id: "solar-storm",
    number: "04",
    title: "Solar Storm Prediction Analysis",
    subtitle: "BCA Academic Machine Learning Project",
    category: "Academic",
    featured: false,
    accent: "amber",
    role: "Machine Learning Researcher (BCA Academic)",
    image: "/projects/solar.png",
    description:
      "A machine learning-based academic research project for BCA analyzing space weather and solar activity to predict potential geomagnetic solar storms. Utilizes historical satellite and solar datasets to classify storm intensity and forecast space weather anomalies.",
    impact:
      "Trained and evaluated predictive Random Forest models on multi-source space weather data, achieving high accuracy in solar storm disturbance classification.",
    highlights: [
      "Processed multi-source datasets: solar_wind.csv, satellite_pos.csv, sunspots.csv, and labels.csv",
      "Conducted extensive data cleaning, missing value interpolation, and time-series alignment",
      "Engineered key physical features including solar wind velocity, magnetic field vectoring, and sunspot counts",
      "Trained and validated Random Forest classifier for robust space weather anomaly prediction",
      "Visualized predictive metrics, confusion matrices, and correlation heatmaps with Matplotlib",
    ],
    tech: [
      "Python",
      "Machine Learning",
      "Random Forest",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
    github: "https://github.com/nakashmuhammed/solar-storm-prediction--analysis",
    metrics: [
      { label: "Algorithm", value: "Random Forest" },
      { label: "Datasets", value: "4 Sources" },
      { label: "Academic", value: "BCA Capstone" },
    ],
  },
  {
    id: "hospital-system",
    number: "05",
    title: "CareConnect — Hospital Management System",
    subtitle: "Multi-Portal Healthcare Management",
    category: "Healthcare",
    featured: false,
    accent: "cyan",
    role: "Full-Stack Developer",
    description:
      "A comprehensive hospital administration system with distinct role-based access for Patients, Doctors, and Hospital Administrators. Facilitates online appointment bookings, doctor schedule management, medical record storage, and admission logs.",
    impact:
      "Provided an intuitive appointment scheduling workflow eliminating doctor double-bookings and centralizing patient records.",
    highlights: [
      "Role-based authentication & authorization protecting patient health data",
      "Doctor dashboard for managing consultation slots, prescriptions, and status",
      "Patient booking portal with instant status confirmation and medical history",
      "RESTful backend built on Node.js & Express connected to MongoDB clusters",
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT Auth", "REST APIs"],
    github: "https://github.com/nakashmuhammed/CareConnect",
    metrics: [
      { label: "Portals", value: "3 Roles" },
      { label: "DB Engine", value: "MongoDB" },
      { label: "Security", value: "JWT Protected" },
    ],
  },
];

export const experience = [
  {
    role: "Freelance Full-Stack Developer",
    company: "UAE Typing Center",
    type: "Client Project",
    location: "Dubai, UAE",
    period: "Oct 2026 — Nov 2026",
    summary:
      "Commissioned by a Dubai-based typing center to architect and deliver FINORA, a custom full-stack finance and due management platform replacing manual spreadsheets.",
    achievements: [
      "Designed database schema in PostgreSQL and integrated Supabase for secure cloud authentication and session handling.",
      "Developed dynamic dashboards featuring monthly collection analytics, repayment charts, and customer debt summaries.",
      "Delivered responsive, clean user interfaces with Tailwind CSS and React/Vite, achieving sub-second load times.",
      "Configured CI/CD deployment pipelines on Vercel with version-controlled Git workflows.",
    ],
    badges: ["React", "Tailwind CSS", "PostgreSQL", "Supabase", "Vercel"],
  },
  {
    role: "Software Developer Intern",
    company: "Upcode Software Labs L.L.P",
    type: "Full-time Internship",
    location: "Kannur, Kerala, India",
    period: "Oct 2025 — Oct 2026",
    summary:
      "Year-long full-stack engineering internship working on production web applications, enterprise CRM features, reusable component systems, and RESTful APIs.",
    achievements: [
      "Spearheaded development of the Deals Management module, streamlining customer sales pipelines and stage tracking.",
      "Contributed to the development and integration of the CRM AI Bot for contextual automated responses.",
      "Engineered responsive, accessible front-end screens in React and Next.js with reusable Tailwind CSS UI components.",
      "Collaborated on Node.js backend controllers and PostgreSQL query optimization to enhance API response times.",
      "Participated in agile sprints, code reviews, debugging sessions, and performance profiling.",
    ],
    badges: ["React", "Next.js", "Node.js", "Express", "PostgreSQL", "AI Bot"],
  },
];

export const education = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Bangalore North University",
  location: "Bangalore, India",
  period: "2022 — 2025",
  highlights:
    "Core coursework in Data Structures, Object-Oriented Programming, Database Management Systems (RDBMS), Web Technologies, and Software Engineering Principles.",
};

export const certifications = [
  {
    title: "Software Developer Internship Certification",
    issuer: "Upcode Software Labs L.L.P",
    period: "2025 — 2026",
    description: "Formal certification recognizing 1 year of production engineering on CRM systems, full-stack architecture, and teamwork.",
  },
  {
    title: "HackSprint 2025 Participant",
    issuer: "Upcode Software Labs",
    period: "2025",
    description: "Rapid software prototyping hackathon focused on modern web applications and collaborative problem solving under time constraints.",
  },
];

export const valueProps = [
  {
    title: "Production Experience",
    description: "Delivered a live UAE client app and contributed to an enterprise CRM with real paying users.",
    icon: "briefcase",
  },
  {
    title: "Full-Stack Versatility",
    description: "From pixel-perfect responsive React/Next.js interfaces to robust Node/Express/PostgreSQL backends.",
    icon: "code",
  },
  {
    title: "Dubai Based & Ready",
    description: "Currently in Dubai with visit visa ready for immediate in-person interviews and prompt onboarding.",
    icon: "pin",
  },
  {
    title: "Agile & Growth Mindset",
    description: "Quick to absorb new tools, frameworks, and patterns; proactive in debugging and optimizing performance.",
    icon: "zap",
  },
];
