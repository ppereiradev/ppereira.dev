// Single source of truth for the site's content.
// Sources: LinkedIn (linkedin.com/in/ppereiradev) and Lattes (lattes.cnpq.br/7559988987817463).
// Last synced: December 2026.

export const profile = {
  name: "Paulo Pereira",
  fullName: "Paulo Roberto Pereira da Silva",
  title: "Ph.D. in Computer Science",
  headline: "Research Professor at IFPB · Senior Software Engineer · Data Engineer",
  location: "Pernambuco · Paraíba, Brazil",
  email: "ppereira.dev@gmail.com",
  summary:
    "Research professor at the Federal Institute of Paraíba (IFPB) and senior software engineer building APIs for nationwide public policy platforms. Ph.D. in Computer Science from UFPE, with research on availability and performance modeling of edge, fog and cloud systems.",
  interests: [
    "Software Engineering",
    "Data Engineering",
    "Cloud · Fog · Edge Computing",
    "Performance & Dependability Modeling",
    "Artificial Intelligence",
  ],
};

export const links = {
  github: "https://github.com/ppereiradev",
  linkedin: "https://www.linkedin.com/in/ppereiradev",
  scholar: "https://scholar.google.com/citations?user=mREVZ3wAAAAJ",
  lattes: "http://lattes.cnpq.br/7559988987817463",
};

// Google Scholar figures, checked in December 2026.
export const stats = [
  { value: "26", label: "publications" },
  { value: "650+", label: "citations" },
  { value: "17", label: "h-index" },
  { value: "10+", label: "years building software" },
];

export type Role = {
  title: string;
  period: string;
  description?: string;
  tags?: string[];
};

export type Job = {
  org: string;
  place: string;
  url?: string;
  roles: Role[];
};

export const experience: Job[] = [
  {
    org: "Instituto Federal da Paraíba (IFPB)",
    place: "Monteiro, Paraíba · On-site",
    url: "https://www.ifpb.edu.br",
    roles: [
      {
        title: "Education Coordinator",
        period: "Nov 2025 — Present",
      },
      {
        title: "Research Council Member",
        period: "Mar 2025 — Dec 2025",
        description: "Member of the institutional research council (João Pessoa).",
      },
      {
        title: "Professor (EBTT)",
        period: "Aug 2023 — Present",
        description:
          "Teaching software engineering, software testing, data structures and web development in the Systems Analysis and Development program. Advising undergraduate theses and coordinating the research project on building technologies.",
        tags: ["Java", "Spring Boot", "Next.js", "Testing", "Docker"],
      },
    ],
  },
  {
    org: "Núcleo de Excelência em Tecnologias Sociais (NEES / UFAL)",
    place: "Remote",
    url: "https://nees.ufal.br",
    roles: [
      {
        title: "Senior Software Engineer — CultBR",
        period: "May 2026 — Present",
        description:
          "Technical lead for the backend of the Ministry of Culture platform that runs the Aldir Blanc National Policy (PNAB): cells, areas, groups, users, permissions and audit trail, with Gov.br authentication.",
        tags: ["FastAPI", "PostgreSQL", "Redis"],
      },
      {
        title: "Researcher — Gestão Presente na Escola",
        period: "Dec 2025 — Present",
        description:
          "Architecture, research and API development for the MEC tool that centralizes enrollment, attendance and grades for public schools.",
        tags: ["FastAPI", "SQL", "Data"],
      },
      {
        title: "Senior Software Engineer — Pé-de-Meia",
        period: "Mar 2025 — Present",
        description:
          "Technical lead in the APIs of the federal financial-educational incentive program for public high school students: refactoring critical modules, service and repository layers, complex SQL and integration with institutional databases.",
        tags: ["FastAPI", "PostgreSQL", "Architecture"],
      },
    ],
  },
  {
    org: "BCC Coworking",
    place: "Garanhuns, Pernambuco · Remote",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Apr 2026 — Present",
        description:
          "Backend architecture for the Integrated Regulation Platform of ARPE (Pernambuco Regulation Agency): scalable REST APIs, CI/CD pipelines and production environments.",
        tags: ["Spring Boot", "CI/CD", "Docker"],
      },
    ],
  },
  {
    org: "Universidade Federal de Pernambuco (UFPE) — MoDCS Research Group",
    place: "Recife, Pernambuco",
    url: "https://www.modcs.org",
    roles: [
      {
        title: "Collaborating Researcher",
        period: "May 2023 — Present",
        description: "Research on availability and performance modeling of distributed systems.",
      },
      {
        title: "System Developer",
        period: "2017 — 2023",
        description: "Maintained and developed new features for the Mercury modeling tool.",
        tags: ["Java", "Analytical Modeling", "Simulation"],
      },
    ],
  },
  {
    org: "Embraer",
    place: "Recife, Pernambuco · Remote · Contract",
    roles: [
      {
        title: "Course Instructor Assistant",
        period: "2022 · Aug 2024 — Sep 2024",
        description:
          "Teaching assistant in two editions (2022 and 2024) of the Specialization in Embedded Software for the Aeronautics Industry (Embraer & UFPE), teaching error detection and correction algorithms to Embraer engineers.",
        tags: ["Python", "Algorithms", "Public Speaking"],
      },
    ],
  },
  {
    org: "Universidade Federal Rural de Pernambuco (UFRPE)",
    place: "Recife, Pernambuco",
    roles: [
      {
        title: "IT Analyst — Smart City Specialist",
        period: "Oct 2020 — Aug 2023",
        description:
          "Planned and developed smart campus and smart city projects using IoT and AI, plus internal dashboards.",
        tags: ["Python", "Django", "IoT (Dojot, Fiware)", "Deep Learning"],
      },
      {
        title: "Teaching Assistant",
        period: "2013 · 2016 — 2017",
        description: "Computer Networks (2013) and Distributed Systems (2016–2017).",
      },
    ],
  },
  {
    org: "Time Jr",
    place: "Garanhuns, Pernambuco",
    roles: [
      {
        title: "System Developer & Marketing Director",
        period: "2012 — 2014",
        description:
          "Junior company promoting technology in the Agreste region: web and desktop systems, and a PHP web development course (2013).",
        tags: ["Java", "PHP", "SQL", "JavaScript"],
      },
    ],
  },
];

// Curated "Currently" cards on the home page (the first one is featured).
export const currently: { title: string; org: string; period: string; description?: string; badge?: string }[] = [
  {
    title: "Senior Software Engineer — Pé-de-Meia",
    org: "NEES / UFAL · Federal Government of Brazil",
    period: "Mar 2025 — Present",
    badge: "Main project",
    description:
      "Technical lead in the APIs of the federal financial-educational incentive program that works as savings for millions of public high school students, keeping them in school.",
  },
  {
    title: "Professor & Education Coordinator",
    org: "Instituto Federal da Paraíba (IFPB)",
    period: "Aug 2023 — Present",
  },
  {
    title: "Senior Software Engineer — CultBR",
    org: "NEES / UFAL · Ministry of Culture",
    period: "May 2026 — Present",
  },
  {
    title: "Researcher — Gestão Presente na Escola",
    org: "NEES / UFAL · Ministry of Education",
    period: "Dec 2025 — Present",
  },
  {
    title: "Senior Software Engineer — ARPE Regulation Platform",
    org: "BCC Coworking",
    period: "Apr 2026 — Present",
  },
];

// Education highlights on the home page.
export const educationHighlights = [
  {
    degree: "Ph.D. in Computer Science",
    school: "Universidade Federal de Pernambuco (CIn/UFPE)",
    period: "2019 — 2023",
    note: "Availability & performability models for the edge–fog–cloud continuum",
  },
  {
    degree: "M.Sc. in Computer Science",
    school: "Universidade Federal de Pernambuco (CIn/UFPE)",
    period: "2017 — 2019",
    note: "Hybrid auto-scaling of VMs with time series and thresholds",
  },
  {
    degree: "Exchange Program — Computer Science",
    school: "State University of New York at Oswego (SUNY Oswego), USA",
    period: "2014 — 2016",
    note: "A year and a half studying Computer Science in the United States",
  },
];

export type Degree = {
  degree: string;
  school: string;
  period: string;
  details?: string[];
};

export const education: Degree[] = [
  {
    degree: "Ph.D. in Computer Science",
    school: "Universidade Federal de Pernambuco (CIn/UFPE)",
    period: "2019 — 2023",
    details: [
      "Thesis: Edge-Fog-Cloud Continuum Applications: Analytical and Hierarchical Models for Availability and Performability Evaluation",
      "Advisor: Paulo Maciel · Co-advisor: Jean Araújo · FACEPE scholarship",
    ],
  },
  {
    degree: "Specialization in Artificial Intelligence",
    school: "Universidade Federal Rural de Pernambuco (UFRPE)",
    period: "2020 — 2021",
  },
  {
    degree: "M.Sc. in Computer Science",
    school: "Universidade Federal de Pernambuco (CIn/UFPE)",
    period: "2017 — 2019",
    details: [
      "Dissertation: A Hybrid Strategy for Auto-scaling of VMs: An Approach Based on Time Series and Thresholds",
      "Advisor: Paulo Maciel · Co-advisor: Jean Araújo · CAPES scholarship",
    ],
  },
  {
    degree: "Exchange Program — Computer Science",
    school: "State University of New York at Oswego (SUNY)",
    period: "2014 — 2016",
    details: ["Computer Science courses and Intensive English Program"],
  },
  {
    degree: "B.Sc. in Computer Science",
    school: "Universidade Federal Rural de Pernambuco (UFRPE)",
    period: "2010 — 2016",
    details: [
      "Thesis: Resource Utilization Prediction Using Time Series · CNPq scholarship",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Backend", items: ["Python", "FastAPI", "Django", "Java", "Spring Boot", "REST APIs"] },
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind CSS"] },
  { group: "Data", items: ["SQL", "PostgreSQL", "Redis", "Apache Airflow", "Apache Spark", "Pandas"] },
  { group: "DevOps & Cloud", items: ["Docker", "CI/CD", "Linux", "Google Cloud", "Git"] },
  { group: "AI", items: ["Machine Learning", "Deep Learning", "Computer Vision", "Time Series Forecasting"] },
  {
    group: "Research",
    items: ["Markov Chains", "Stochastic Petri Nets", "RBD", "Availability Modeling", "Performance Evaluation"],
  },
  { group: "Languages", items: ["Portuguese (native)", "English (fluent)", "Spanish (basic)"] },
];

export const certifications = [
  { name: "LFD121: Developing Secure Software", issuer: "The Linux Foundation", date: "2026" },
  { name: "SKF100: Understanding the OWASP Top 10 Security Threats", issuer: "The Linux Foundation", date: "2026" },
  { name: "Perform Foundational Infrastructure Tasks in Google Cloud", issuer: "Google Cloud", date: "2023" },
  { name: "Create and Manage Cloud Resources", issuer: "Google Cloud", date: "2023" },
  { name: "Google Cloud Computing Foundations", issuer: "Google Cloud", date: "2023" },
  { name: "Deep Learning, Keras, PyTorch & OpenCV courses", issuer: "LinkedIn Learning", date: "2019" },
];

export type Project = {
  name: string;
  description: string;
  tags: string[];
  repo?: string;
  url?: string;
  paper?: string;
  status?: string;
};

export const professionalProjects: Project[] = [
  {
    name: "CultBR",
    description:
      "Ministry of Culture platform for the Aldir Blanc National Policy: registry of federal entities, action plans and execution reports of cultural funding.",
    tags: ["FastAPI", "PostgreSQL", "Redis"],
    status: "NEES/UFAL · 2026 — ongoing",
  },
  {
    name: "Integrated Regulation Platform — ARPE",
    description:
      "Backend architecture for the platform that supports public service regulation processes in the State of Pernambuco.",
    tags: ["Spring Boot", "CI/CD"],
    status: "2026 — ongoing",
  },
  {
    name: "Gestão Presente na Escola",
    description:
      "Free MEC tool to modernize public school management, centralizing enrollment, attendance and grades.",
    tags: ["FastAPI", "SQL"],
    status: "NEES/UFAL · 2025 — ongoing",
  },
  {
    name: "Pé-de-Meia",
    description:
      "Federal financial-educational incentive program that works as savings to keep public high school students in school.",
    tags: ["FastAPI", "PostgreSQL"],
    status: "NEES/UFAL · 2024 — ongoing",
  },
  {
    name: "Building Technologies Research Center",
    description: "Research project at IFPB Monteiro (Núcleo de Estudos em Tecnologias de Edificações). Coordinator.",
    tags: ["Research", "IFPB"],
    status: "2024 — ongoing",
  },
];

export const openSourceProjects: Project[] = [
  {
    name: "ORBE-IF",
    description:
      "Class timetabling for Federal Institute campuses: drag-and-drop grid with clash blocking, PDF/XLSX export and automatic generation with OR-Tools CP-SAT. Born at IFPB Monteiro.",
    tags: ["Next.js", "FastAPI", "OR-Tools"],
    repo: "https://github.com/ppereiradev/orbe-if",
  },
  {
    name: "Hybrid Auto-scaling",
    description:
      "Horizontal auto-scaling of VMs combining thresholds with Drift, SES, Holt, Holt-Winters and ARIMA forecasts. Published at IEEE SMC 2019.",
    tags: ["R", "Time Series", "Cloud"],
    repo: "https://github.com/ppereiradev/hybrid-autoscaling",
    paper: "/publications#hybrid-autoscaling",
  },
  {
    name: "Predictor",
    description:
      "Forecasting tool that predicts software aging to schedule rejuvenation. Published at IEEE IPCCC 2018.",
    tags: ["Shell", "Time Series"],
    repo: "https://github.com/ppereiradev/predictor",
    paper: "/publications#predictor",
  },
  {
    name: "Fault Injection Simulator",
    description: "Accelerates the failure process to test the availability of cloud, fog and edge environments.",
    tags: ["Python", "Dependability"],
    repo: "https://github.com/ppereiradev/fault-injection-simulator",
  },
  {
    name: "Error Detection & Correction",
    description: "From-scratch implementations of error detection and correction algorithms, used in the Embraer course.",
    tags: ["Python", "Algorithms"],
    repo: "https://github.com/ppereiradev/error-detection-and-correction",
  },
  {
    name: "Tug of War IFPB",
    description: "Real-time educational game for school breaks: two teams compete by answering questions.",
    tags: ["TypeScript", "Real-time"],
    repo: "https://github.com/ppereiradev/tug-of-war-ifpb",
  },
  {
    name: "Instagram Clone",
    description:
      "Teaching project used in Software Testing classes: Spring Boot, MariaDB and Next.js with Tailwind, all in Docker.",
    tags: ["Java", "Spring Boot", "Next.js"],
    repo: "https://github.com/ppereiradev/instagram-clone",
  },
  {
    name: "Airflow Data Pipelines",
    description: "Data engineering project orchestrating pipelines with Apache Airflow.",
    tags: ["Python", "Airflow"],
    repo: "https://github.com/ppereiradev/data-engineering-airflow-project",
  },
  {
    name: "Playing Games with Hand Tracking",
    description: "Control games with hand gestures through the webcam.",
    tags: ["Python", "OpenCV", "Computer Vision"],
    repo: "https://github.com/ppereiradev/playing_game_hand_tracking",
  },
  {
    name: "Live Math Handwriting OCR",
    description: "Reads handwritten equations from the webcam and plots them.",
    tags: ["Python", "OCR", "Computer Vision"],
    repo: "https://github.com/ppereiradev/live-math-handwriting-ocr",
  },
  {
    name: "ParkSim",
    description: "Counts parking spots on the streets from images.",
    tags: ["Python", "Computer Vision"],
    repo: "https://github.com/ppereiradev/parksim",
  },
  {
    name: "Memory Leak Simulator",
    description: "Simulates memory leaks and kills itself after a resident memory limit is reached.",
    tags: ["Python"],
    repo: "https://github.com/ppereiradev/memoryleaksimulator",
  },
];

export const photos = [
  { src: "/img/about_3.jpg", alt: "Traveling" },
  { src: "/img/about_2.jpg", alt: "Traveling" },
  { src: "/img/about_1.jpg", alt: "Traveling" },
];
