import profilePic from './Images/Aditya.jpeg';

export const IMAGES = {
  profile: profilePic,
  footer: "./ProjectImages/pfpchibi.jpg",
  placeholder: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80"
};

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/aditya-manoj-a-0a930b256/",
  github: "https://github.com/AdityaManoja",
  email: "mailto:adityamanoja@gmail.com",
  cv: "/cv.pdf"
};

export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  image: string;
  /** Further screens, shown in the popup under the description. */
  moreImages?: string[];
  link?: string;
  github?: string;
  isHandbook?: boolean;
  confidential?: boolean;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 24,
    title: "Hytz Scheduler — Content Planning & Team Dashboard",
    category: "Projects",
    year: "2026",
    description: "The internal scheduler the Hytz creative team plans and delivers client content on. A live task board groups work by day with clients, assignees, deadlines, statuses and approvals, next to a calendar, client pages and a workload view. The dashboard tracks completion, on-time delivery and re-edits over time, and videos are reviewed in the app with comments on the exact frame. Screens show sample data.",
    tags: ["React", "TypeScript", "Firebase", "Recharts", "Dashboard"],
    image: "./ProjectImages/HytzScheduler.png",
    moreImages: ["./ProjectImages/HytzScheduler-dashboard.png"],
    confidential: true
  },
  {
    id: 26,
    title: "Hytz Hiring — Applicant Tracking Board",
    category: "Projects",
    year: "2026",
    description: "Hiring pipeline that turns an inbox into a shared board. An automation reads applications from Gmail every five minutes, sorts them by role, files resumes and portfolios in Drive and updates the tracker sheet. The panel then reviews each candidate on a live board, with separate opinions, ratings and stages for every role applied for. Screens show sample data.",
    tags: ["JavaScript", "Firebase", "Google Apps Script", "Gmail API", "Automation"],
    image: "./ProjectImages/HytzHiring.png",
    confidential: true
  },
  {
    id: 23,
    title: "Hytz — Creative & Marketing Studio",
    category: "Projects",
    year: "2026",
    description: "High-performance digital presence and interactive web platform engineered entirely for an independent creative & marketing studio serving marquee clients including Netflix, Adani, ZEE5, JioHotstar, and Sony LIV. Features an interactive Three.js 3D client sphere, dynamic constellation service network, Framer Motion interactions, and sub-second edge PWA architecture.",
    tags: ["React", "Three.js", "Vite", "Framer", "PWA", "Tailwind CSS"],
    image: "./ProjectImages/Hytz.png",
    link: "https://hytz.co.in/"
  },
  {
    id: 25,
    title: "Job Kurian — Official Artist Platform",
    category: "Projects",
    year: "2026",
    description: "Official digital home and interactive discography for acclaimed singer-songwriter and playback artist Job Kurian. Engineered with an atmospheric dark editorial hero, custom CMS-driven music & discography archives, live booking flows for Job Kurian Live, and seamless streaming integrations.",
    tags: ["Framer", "React", "Custom CMS", "Motion", "Editorial"],
    image: "./ProjectImages/JobKurian.png",
    link: "https://www.jobkurian.com/"
  },
  {
    id: 8,
    title: "ThreadPath Collective",
    category: "Projects",
    year: "2025",
    description: "A full-featured e-commerce storefront for a sustainable cultural streetwear brand based in Canada. Integrates product catalogs, category filtering, and a modern UI that blends heritage textile aesthetics with contemporary web design.",
    tags: ["React", "Tailwind CSS", "AWS", "GCP", "Framer"],
    image: "./ProjectImages/Threadpath.png",
    link: "https://threadpathcollective.ca/"
  },
  {
    id: 21,
    title: "TerraCove — Independent Work Studio",
    category: "Projects",
    year: "2026",
    description: "A calm, all-in-one workspace for freelancers and independent studios, from the first brief to the final invoice. Brings clients, projects, tasks, notes and a calendar together with approvals, reports & invoicing, data connections, Google sign-in, an installable PWA shell and a sandboxed local demo workspace.",
    tags: ["PWA", "JavaScript", "Firebase", "HTML5", "CSS3"],
    image: "./ProjectImages/TerraCove.png",
    link: "https://terracove.web.app/"
  },
  {
    id: 27,
    title: "Monkey Business Productions — Film Studio Website",
    category: "Projects",
    year: "2026",
    description: "Website for the Malayalam film and series banner of director Ahammed Khabeer and producer Hassan Rasheed. Visitors scroll along a street of the studio's posters and pick one up to read its credits. It also takes consented sign-ups for film news over RCS messaging, and runs with no build step and no dependencies.",
    tags: ["HTML5", "CSS3", "JavaScript", "Firebase"],
    image: "./ProjectImages/MonkeyBusiness.png",
    link: "https://monkeybusinessproductions.in/"
  },
  {
    id: 28,
    title: "29 September Works — Content Studio Website",
    category: "Projects",
    year: "2026",
    description: "Website for an Indian content studio, launching soon. The page is framed like the woven border of a sari, with a single zari thread running through it and the studio's name set on a postage stamp. A fast static site in Astro, with Tamil letterforms as small accents.",
    tags: ["Astro", "TypeScript", "Motion", "Editorial"],
    image: "./ProjectImages/29September.png"
  },
  {
    id: 18,
    title: "Pixel Spaces — 3D Visualisation Studio",
    category: "Projects",
    year: "2026",
    description: "Bespoke high-performance web platform for an architectural visualisation and interior design studio operating across Kerala and Muscat. Engineered with an interactive HTML5 canvas pixel-resolve hero stage, CSS sticky stacking service decks, Sharp automated image optimization pipelines, and Firebase Firestore/Auth review moderation.",
    tags: ["React", "Vite", "Tailwind CSS", "Firebase", "Canvas"],
    image: "./ProjectImages/Pixel Spaces.png",
    link: "https://pixelspaces.web.app/"
  },
  {
    id: 11,
    title: "The Whisky Business",
    category: "Projects",
    year: "2025",
    description: "An artisanal coffee and cookie brand web platform featuring an extensive digital customer loyalty program, interactive menu showcases, and seamless reward redemption for visitors at Sobha City Mall, Thrissur.",
    tags: ["React", "Tailwind CSS", "AWS", "GCP", "Framer"],
    image: "./ProjectImages/Whisky.png",
    link: "https://thewhiskybusiness.in/"
  },
  {
    id: 22,
    title: "Levern — Gamified Quest & Habit Tracker",
    category: "Projects",
    year: "2026",
    description: "A mobile-first to-do list that feels like a game. Quests are ranked across six priority tiers and earn EXP, streaks and seasonal ranks, with daily targets, a Pomodoro focus timer, a month/week quest calendar, smart reminders, a leaderboard, Google sync across devices and Mochi, an animated companion.",
    tags: ["PWA", "JavaScript", "Firebase", "HTML5", "CSS3"],
    image: "./ProjectImages/Levern.png",
    link: "https://getlevern.web.app/"
  },
  {
    id: 13,
    title: "IndZita Biotech",
    category: "Projects",
    year: "2026",
    description: "Dual-engine 3D molecular visualization suite and interactive computational biology platform. Features Catmull-Rom spline interpolation and Euler kinematics on HTML5 Canvas alongside Spline 3D runtimes, a Hooke's-law spring-damped ASCII genomic canvas locked at 60 FPS, interactive real-time thermal PCR Virtual Lab simulation, and sub-second edge delivery via Vite + Firebase.",
    tags: ["Canvas", "React", "TypeScript", "Vite", "Firebase"],
    image: "./ProjectImages/Indzita.png",
    link: "https://indzitabio.web.app/"
  },
  {
    id: 14,
    title: "SBAFA Financial Enclave",
    category: "Projects",
    year: "2026",
    description: "Zero-knowledge, offline-first personal financial enclave PWA. Features Dexie.js (IndexedDB) local persistence with reactive Firebase Firestore bi-directional sync for 1,000+ ledger records, an on-device sandboxed PDF statement ingestion engine (pdfjs-dist & regex OCR for HDFC/Federal/SBI), automated OAuth2 Gmail pipeline, WebAuthn biometric passkeys, and native iOS segmented glassmorphic design.",
    tags: ["PWA", "IndexedDB", "Firebase", "TypeScript", "HTML5"],
    image: "./ProjectImages/SBAFA.png",
    link: "https://sbafa-ft.web.app/landing"
  },
  {
    id: 16,
    title: "ALFRED — MARK-VIII (Wayne Protocol Edition)",
    category: "Projects",
    year: "2026",
    description: "Autonomous multimodal AI desktop assistant & tactical terminal built for complete digital sovereignty. Features native bidirectional audio streaming (Gemini 3.1 Flash Live & local Ollama/LM Studio), real-time RapidOCR visual grounding (<150ms), 30+ auto-discovered OS automation tools, encrypted AES-256 mobile remote telemetry, and tactical PyQt6 HUD.",
    tags: ["Python", "PyQt6", "Gemini Live", "Local LLMs", "PyTorch"],
    image: "./ProjectImages/Alfred.png",
    link: "https://github.com/AdityaManojA/ALFRED-MK"
  },
  {
    id: 1,
    title: "GLIA — High-Throughput Event OS & PWA",
    category: "Projects",
    year: "2025",
    description: "Mission-critical, offline-first Progressive Web Application (PWA) engineered to withstand high-concurrency event operations with zero downtime. Orchestrated 1.2M+ real-time Firebase Firestore reads, 2,275+ cryptographic QR food coupon validations, bi-directional reactive synchronization, and live multi-track venue logistics for international delegates from MIT, Cambridge, and RIKEN.",
    tags: ["React", "Firebase", "PWA", "Google Maps API"],
    image: "./ProjectImages/GLIA.png",
    link: "https://glia-app-a6d84.web.app/"
  },
  {
    id: 100,
    title: "The DevOps, SRE & Cloud Infrastructure Handbook",
    category: "Projects",
    year: "2026",
    description: "An exhaustive technical engineering reference authored by Aditya Manoj. Bridges bare-metal silicon (IPMI, RAID, BIOS/C-states), Cisco networking (VLANs, LACP), and Linux kernel internals (clone, namespaces, cgroups, OverlayFS) with Kubernetes control plane orchestration, Prometheus-Loki-Grafana observability, and 20 low-level interview deep-dives.",
    tags: ["Kubernetes", "SRE", "Linux Kernel", "Terraform", "Prometheus", "Cisco"],
    image: "./ProjectImages/handbook-graphic.svg",
    link: "#handbook",
    isHandbook: true
  },
  {
    id: 12,
    title: "Prompt-Ops Blueprints & AI Dataset Engine",
    category: "CS Projects",
    year: "2026",
    description: "Comprehensive repository of daily-trained AI datasets, fine-tuning blueprints, and token-optimized pipelines ready for immediate zero-shot, few-shot, and fine-tuning workloads across open-source and proprietary foundation models.",
    tags: ["Python", "PyTorch", "AI Acceleration", "GitHub Actions"],
    image: "./ProjectImages/Promptops.png",
    link: "https://github.com/AdityaManojA/prompt-ops-blueprints"
  },
  {
    id: 2,
    title: "Retro QR Crafter",
    category: "CS Projects",
    year: "2025",
    description: "A fun, 8-bit themed web utility for bulk generating and scanning QR codes. Features Excel file processing and dual-mode camera/file scanning.",
    tags: ["JavaScript", "Tailwind CSS", "HTML5", "Netlify"],
    image: "./ProjectImages/Qrgen.png",
    link: "https://text-based-qr.netlify.app/"
  },
  {
    id: 5,
    title: "CSV to JSON Converter",
    category: "CS Projects",
    year: "2025",
    description: "A serverless web utility designed for developers to seamlessly parse structured CSV data into formatted JSON. Features custom delimiters, regex parsing logic, and dark mode UI.",
    tags: ["JavaScript", "HTML", "Tailwind CSS", "Netlify"],
    image: "./ProjectImages/CsvtoJson.png",
    link: "https://csv-to-jsonconv.netlify.app/"
  },
  {
    id: 29,
    title: "Ship or Hold — Launch Checks for Claude",
    category: "CS Projects",
    year: "2026",
    description: "Sixty-seven open-source Claude skills that tell a founder whether to ship or hold: is this a business, and does the product work. Every check records its evidence, a small Python tool computes the verdict from it, and a four-seat board debates the result and votes.",
    tags: ["Python", "Claude Code", "AI Agents", "Open Source"],
    image: "./ProjectImages/ShipOrHold.png",
    link: "https://github.com/AdityaManojA/ship-or-hold"
  },
  {
    id: 30,
    title: "SEO Ranker — Open-Source SEO Toolkit",
    category: "CS Projects",
    year: "2026",
    description: "An SEO toolkit for any website, covering classic, AI and local search. The audit engine is plain Python with no dependencies or API keys: it crawls a site, runs 66 checks and returns a score anyone can reproduce, with the evidence behind each finding. 22 agent skills add the judgement a script cannot.",
    tags: ["Python", "SEO", "AI Search", "Open Source"],
    image: "./ProjectImages/SeoRanker.png",
    link: "https://github.com/AdityaManojA/Seo-Ranker-Open-Source"
  }
];

export const GALLERY_DATA = [
  { 
    id: 1, 
    title: "Neon Cyberpunk City", 
    type: "3D Render", 
    image: "./ProjectImages/g2.jpg" 
  },
  { 
    id: 2, 
    title: "Abstract Fluid Simulation", 
    type: "3D Render", 
    image: "./ProjectImages/g3.jpg" 
  },
  { 
    id: 3, 
    title: "Minimalist Architecture", 
    type: "3D Render", 
    image: "./ProjectImages/g4.jpg" 
  },
  { 
    id: 4, 
    title: "Cinematic Event Reel", 
    type: "Video Edit", 
    image: "./ProjectImages/g5.jpg" 
  },
  { 
    id: 5, 
    title: "Product Visualization", 
    type: "3D Render", 
    image: "./ProjectImages/g6.jpg" 
  },
  { 
    id: 6, 
    title: "Gaming Assets", 
    type: "3D Modeling", 
    image: "./ProjectImages/g7.jpg" 
  },
];

export const TIMELINE_DATA = [
  { 
    year: "2025 – 2026", 
    title: "Lead Architect & AI Systems Engineer", 
    company: "ALFRED Tactical Terminal",
    description: "Architected ALFRED Mark-VIII, an autonomous multimodal voice, vision, and system-control desktop executive assistant operating on dual-backend sovereignty (Google Gemini 3.1 Flash Live & local Ollama/LM Studio/vLLM). Engineered high-framerate PyQt6 tactical HUD (22ms frame locked), Sentry Mode v2 dual-mode surveillance engine with numeric privacy ledger, custom OpenWakeWord ONNX acoustic model training, and 30+ auto-discovered OS automation tools.", 
    location: "Open Source / Autonomous Systems",
    type: "work" as const
  },
  { 
    year: "Jan 2026 – Present", 
    title: "Full-Stack PWA & Security Systems Engineer", 
    company: "SBAFA Financial Enclave",
    description: "Architected a zero-knowledge, offline-first PWA for SBAFA Financial Enclave utilizing Dexie.js (IndexedDB) and Firebase Firestore, orchestrating bi-directional reactive synchronization and conflict-free cross-device data reconciliation for 1,000+ ledger records. Engineered an on-device sandboxed PDF statement ingestion engine (pdfjs-dist & regex OCR for HDFC/Federal/SBI) and automated weekly OAuth2 Gmail pipeline with WebAuthn biometric passkeys.", 
    location: "Remote",
    type: "work" as const
  },
  { 
    year: "Jul 2026 – Sep 2026", 
    title: "Lead Frontend & Graphics Engineer", 
    company: "IndZita Biotech",
    description: "Architected a dual-engine 3D molecular visualization suite implementing Catmull-Rom spline interpolation & spherical Euler kinematics on HTML5 Canvas alongside Spline 3D runtimes. Synthesized a Hooke's-law spring-damped ASCII genomic canvas locked at 60 FPS and engineered a real-time thermal PCR Virtual Lab simulator, deployed via Vite and Firebase Hosting.", 
    location: "Remote",
    type: "work" as const
  },
  { 
    year: "Apr 2026 – Jun 2026", 
    title: "Frontend & DevOps Engineer (Contract)", 
    company: "Threadpath Collective",
    description: "Engineered responsive inventory tracking interface using React and Framer Motion with dynamic coordinate layouts. Managed production deployments using AWS Cloud Functions and Amazon CloudFront (CDN) for low-latency global delivery.", 
    location: "Remote",
    type: "work" as const
  },
  { 
    year: "Jan 2025 – Aug 2025", 
    title: "Product Development Engineer", 
    company: "Lascade",
    description: "Engineered consumer mobile applications across Android and iOS, software design, and full-stack systems at Lascade—developing the 'Travel Animator' 3D route animation platform (1M+ users).", 
    location: "Kochi, Kerala, India (On-site)",
    type: "work" as const
  },
  { 
    year: "Aug 2024 – Jan 2025", 
    title: "Lead Developer (Technical Trainee)", 
    company: "Rajiv Gandhi Centre for Biotechnology",
    description: "Built and deployed a high-performance Progressive Web App (PWA) managing on-ground logistics for international neuroscience conference. Automated workflows handling 1.2M Firestore reads and 2,275+ authenticated coupon scans with zero manual errors at 100% uptime.", 
    location: "Thiruvananthapuram, India",
    type: "work" as const
  },
  { 
    year: "Mar 2024 – Sep 2024", 
    title: "Software Engineering Intern", 
    company: "Flipkart",
    description: "Earned 6-month internship through a hackathon placement. Contributed to full-stack features on the Flipkart consumer app across frontend and backend layers. Deployed and managed services on Microsoft Azure and Google Cloud Platform (GCP).", 
    location: "Bengaluru, India",
    type: "work" as const
  },
  { 
    year: "Sep 2023 – Mar 2024", 
    title: "Cloud Operations Intern", 
    company: "Codelattice Digital Solutions",
    description: "Hands-on cloud operations managing AWS core services (EC2, RDS, S3, CloudWatch) for provisioning and monitoring workloads. Wrote Bash and Python scripts for operational automation across Unix-based environments and supported MERN-stack apps.", 
    location: "Calicut, India",
    type: "work" as const
  },
  { 
    year: "2020 – 2024", 
    title: "B.Tech, Computer Science & Engineering", 
    company: "Jyothi Engineering College",
    description: "Graduated with strong foundations in full-stack software development, cloud infrastructure, DevOps pipelines, and applied AI systems.", 
    location: "Thrissur, Kerala",
    type: "education" as const
  },
];

export const SERVICES_DATA = [
  { 
    title: "Full-Stack Web & Applications", 
    description: "End-to-end custom web and mobile applications using React, Next.js, TypeScript, Node.js, Python, FastAPI, and responsive modern CSS. Architecture built for speed, security, and developer ergonomics.", 
    icon: "code" 
  },
  { 
    title: "High-Throughput PWAs & Real-Time Sync", 
    description: "Offline-first Progressive Web Apps capable of handling millions of real-time database reads (Firebase Firestore, Dexie.js IndexedDB), cryptographic QR verification, and zero-downtime operations.", 
    icon: "zap" 
  },
  { 
    title: "Interactive Frontend & 3D Web", 
    description: "Math-driven 2D/3D visual experiences on HTML5 Canvas and Spline 3D runtimes. Catmull-Rom spline interpolation, Euler kinematics, physics-based spring simulations, and smooth 60 FPS mobile rendering.", 
    icon: "terminal" 
  },
  { 
    title: "Cloud-Native Infrastructure & APIs", 
    description: "Robust backend APIs and microservices deployed across AWS, GCP, and Azure. Containerization with Docker and Kubernetes, Helm charts, and GitOps deployments for high availability.", 
    icon: "kubernetes" 
  },
  { 
    title: "Applied AI & Model Integration", 
    description: "Training and fine-tuning AI models, token-optimized pipelines, and dataset engineering (Prompt-Ops Blueprints). Seamlessly integrating model inference into real-world full-stack products.", 
    icon: "cpu" 
  },
  { 
    title: "High Availability & Systems Engineering", 
    description: "Resilient backend services, zero-downtime rolling deployments, multi-cloud automated failover, load balancing (ALB/NLB), and edge caching via global CDNs.", 
    icon: "server" 
  },
  { 
    title: "Production Observability & Metrics", 
    description: "Unified telemetry and monitoring with Prometheus, Grafana, and Loki. Distributed tracing, error budgets, and health check pipelines ensuring optimal application performance.", 
    icon: "chart" 
  },
  { 
    title: "Networking & Edge Delivery", 
    description: "Enterprise L2/L3 routing, 802.1Q VLAN segmentation, network security, reverse proxies (NGINX/Apache), and CloudFront edge caching for sub-second global asset delivery.", 
    icon: "network" 
  },
  { 
    title: "Autonomous AI Agents & Tactical Systems", 
    description: "Architecting autonomous multimodal desktop agents with bidirectional streaming audio/vision (Gemini Flash Live), offline open-weight LLMs (Ollama, LM Studio, vLLM), OpenWakeWord ONNX transfer training, deep OS automation, and encrypted AES-256 mobile remote telemetry.", 
    icon: "terminal" 
  }
];

export const SKILLS_DATA = [
  {
    title: "Autonomous AI & Multimodal Agents",
    skills: [
      { name: "PyQt6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/qt/qt-original.svg" },
      { name: "Gemini Live", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" },
      { name: "Local LLMs", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/ollama.svg" },
      { name: "ONNX Runtime", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/onnx.svg" },
      { name: "OpenWakeWord", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "RapidOCR", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" }
    ]
  },
  {
    title: "Frontend & Web",
    skills: [
      { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Next.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
      { name: "HTML5", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "CSS3", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
      { name: "Tailwind CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "Three.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/threejs/threejs-original.svg" },
      { name: "Canvas", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" }
    ]
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "FastAPI", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Django", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg" },
      { name: "Express", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "IndexedDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
      { name: "Dexie.js", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "MongoDB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
      { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
      { name: "Firestore", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" }
    ]
  },
  {
    title: "Programming Languages",
    skills: [
      { name: "TypeScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
      { name: "Go", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg" },
      { name: "C++", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
      { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
      { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "C#", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" }
    ]
  },
  {
    title: "Mobile & Frameworks",
    skills: [
      { name: "React Native", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "Flutter", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg" },
      { name: "Android", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg" },
      { name: "iOS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" },
      { name: "PWA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg" },
      { name: "Flask", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" }
    ]
  },
  {
    title: "Cloud Hyperscalers",
    skills: [
      { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "Azure", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" },
      { name: "Google Cloud (GCP)", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg" },
      { name: "Firebase", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg" },
      { name: "Vercel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg" }
    ]
  },
  {
    title: "Cloud Native & Containers",
    skills: [
      { name: "Kubernetes", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
      { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "containerd", icon: "https://raw.githubusercontent.com/cncf/artwork/master/projects/containerd/icon/color/containerd-icon-color.svg" },
      { name: "Helm", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/helm/helm-original.svg" },
      { name: "ArgoCD", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/argocd/argocd-plain.svg" },
      { name: "Cilium / eBPF", icon: "https://raw.githubusercontent.com/cilium/cilium/main/Documentation/images/logo-solo.svg" }
    ]
  },
  {
    title: "Infrastructure as Code & CI/CD",
    skills: [
      { name: "Terraform", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
      { name: "Ansible", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ansible/ansible-original.svg" },
      { name: "Bash Scripting", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg" },
      { name: "GitHub Actions", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "Apache", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apache/apache-original.svg" },
      { name: "NGINX", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" }
    ]
  },
  {
    title: "SRE & Observability",
    skills: [
      { name: "Prometheus", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg" },
      { name: "Grafana", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" },
      { name: "Grafana Loki", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" },
      { name: "OpenTelemetry", icon: "https://raw.githubusercontent.com/cncf/artwork/master/projects/opentelemetry/icon/color/opentelemetry-icon-color.svg" },
      { name: "SLIs / SLOs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/networkx/networkx-original.svg" }
    ]
  },
  {
    title: "GPU Acceleration & AI Stacks",
    skills: [
      { name: "NVIDIA Container Toolkit", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/nvidia.svg" },
      { name: "CUDA", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/nvidia.svg" },
      { name: "PyTorch", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg" },
      { name: "TensorFlow", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg" },
      { name: "OpenCV", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg" }
    ]
  },
  {
    title: "Systems, Linux & Hardware",
    skills: [
      { name: "Linux Kernel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg" },
      { name: "Ubuntu Server", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ubuntu/ubuntu-plain.svg" },
      { name: "SUSE SLES / MicroOS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/suse/suse-original.svg" },
      { name: "IPMI / iDRAC / iLO", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/embeddedc/embeddedc-original.svg" },
      { name: "RAID & ZFS Storage", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/networkx/networkx-original.svg" },
      { name: "VRRP Quorum HA", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/networkx/networkx-original.svg" }
    ]
  },
  {
    title: "Enterprise Networking & Edge",
    skills: [
      { name: "Cisco Networking", icon: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/cisco.svg" },
      { name: "802.1Q VLANs", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/networkx/networkx-original.svg" },
      { name: "LACP EtherChannel", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/networkx/networkx-original.svg" },
      { name: "AWS ALB / NLB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "CloudFront CDN", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
      { name: "CoreDNS", icon: "https://raw.githubusercontent.com/cncf/artwork/master/projects/coredns/icon/color/coredns-icon-color.svg" }
    ]
  },
  {
    title: "Design & Creative",
    skills: [
      { name: "Figma", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" },
      { name: "Framer", icon: "https://www.vectorlogo.zone/logos/framer/framer-icon.svg" },
      { name: "Blender 3D", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/blender/blender-original.svg" },
      { name: "Photoshop", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/photoshop/photoshop-plain.svg" },
      { name: "Adobe Illustrator", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/illustrator/illustrator-plain.svg" },
      { name: "After Effects", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/aftereffects/aftereffects-original.svg" },
      { name: "Premiere Pro", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/premierepro/premierepro-original.svg" },
      { name: "SketchUp", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sketchup/sketchup-original.svg" }
    ]
  },
  {
    title: "Tools & Ecosystem",
    skills: [
      { name: "Git", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
      { name: "GitHub", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "VS Code", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
      { name: "Unity", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/unity/unity-original.svg" },
      { name: "IoT & Hardware", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" },
      { name: "Google Maps API", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" }
    ]
  }
];