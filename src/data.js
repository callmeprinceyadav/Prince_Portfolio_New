// All portfolio content lives here. Keep claims accurate — the résumé holds the details.
import Profile from "./assets/Profile.jpg";
import Resume from "./assets/resume.pdf";
import Myntra from "./assets/myntaclone.webp";
import BlueFly from "./assets/blue.webp";
import Travel from "./assets/Travel.webp";
import ScorEazy from "./assets/ScorEazy.webp";

export const PROFILE = {
  name: "Prince Kumar",
  headline: "Software Engineer — Cloud & Backend Infrastructure | AWS · Docker · Linux · CI/CD · AI/ML Model Deployment",
  roles: ["Cloud & Backend Infrastructure", "AI/ML Model Deployment", "AWS · Docker · CI/CD"],
  company: "Louie Voice (Visio Apps Pvt Ltd)",
  tagline:
    "I run cloud and backend infrastructure on AWS and deploy AI/ML models — including GPU-based inference workloads — with Docker, Linux and CI/CD. Earlier I built full-stack apps with React and Node.js.",
  location: "Patna, India",
  email: "pkryadav9304@gmail.com",
  photo: Profile,
  resume: Resume,
};

export const GITHUB_USER = "callmeprinceyadav";

export const SOCIAL = [
  { label: "GitHub", href: "https://github.com/callmeprinceyadav", handle: "callmeprinceyadav" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/callmeprinceyadav", handle: "in/callmeprinceyadav" },
  { label: "Instagram", href: "https://www.instagram.com/callmeprinceyadav", handle: "@callmeprinceyadav" },
];

export const HERO_STATS = [
  { value: "AWS", label: "EC2 · VPC · Auto Scaling" },
  { value: "AI/ML", label: "model deployment & GPU inference" },
  { value: "20%", label: "faster API responses" },
];

export const ABOUT_TEXT = [
  "I'm a Software Engineer at Louie Voice (Visio Apps Pvt Ltd), working on cloud and backend infrastructure for a production platform.",
  "Day to day I manage AWS — EC2, S3, IAM, VPC, API Gateway, load balancers and Auto Scaling — deploy and test AI/ML models including GPU-based inference workloads with Docker and CI/CD, and monitor latency, concurrency and resource utilisation with CloudWatch and load testing.",
  "Before this I worked as a Full Stack Developer Intern at FloNeo, where I improved API response time by 20%, and I've built full-stack apps with React, Node.js and MongoDB — so I understand the applications I deploy end to end.",
];

export const FACTS = [
  ["role", "Software Engineer"],
  ["company", "Louie Voice (Visio Apps Pvt Ltd)"],
  ["focus", "Cloud & Backend Infra · AI/ML Deployment"],
  ["education", "B.Tech CSE, Sandip University"],
  ["location", "Patna, India"],
];

export const EXPERIENCE = [
  {
    role: "Software Engineer",
    org: "Louie Voice (Visio Apps Pvt Ltd)",
    when: "Apr 2026 – Present",
    where: "Remote",
    current: true,
    points: [
      "Manage AWS infrastructure — EC2, S3, IAM, VPC, API Gateway, load balancers and Auto Scaling — for application and model deployments.",
      "Deploy and test AI/ML models, including GPU-based inference workloads, in Docker containers on Linux with CI/CD workflows.",
      "Monitor and optimise latency, concurrency and resource utilisation using CloudWatch and load testing.",
      "Build and maintain cloud application infrastructure and deployment workflows for scalable computing environments.",
    ],
    tags: ["AWS", "EC2", "VPC", "IAM", "Auto Scaling", "Docker", "Linux", "CI/CD", "CloudWatch", "AI/ML Deployment"],
  },
  {
    role: "Full Stack Developer Intern",
    client: "Low-code/no-code application platform",
    org: "FloNeo Technologies",
    when: "Nov 2025 – Apr 2026",
    where: "Remote",
    points: [
      "Improved API response time by 20% through query optimisation and caching.",
      "Built backend modules with Node.js and Express and API integrations for platform features; contributed frontend features to workflow modules.",
      "Developed a Loan Origination & Management System covering loan applications, approvals and servicing, with reporting dashboards, role-based access, data encryption and audit trails.",
    ],
    tags: ["Node.js", "Express", "React", "REST APIs", "Caching", "RBAC", "Audit trails"],
  },
];

export const EDUCATION = [
  { title: "B.Tech in Computer Science and Engineering", org: "Sandip University", when: "2024 – 2028" },
  { title: "Career Accelerator Programme (Full Stack)", org: "Prepleaf by Masai · Bengaluru", when: "Apr 2023 – Apr 2025" },
];

const dev = (name, path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${path}.svg`;

export const SKILL_GROUPS = [
  {
    cmd: "ls ./cloud-ai-infra",
    title: "Cloud & AI Infrastructure",
    items: [
      { name: "AWS", img: dev("amazonwebservices", "amazonwebservices-original") },
      { name: "Docker", img: dev("docker", "docker-original") },
      { name: "Linux", img: dev("linux", "linux-original") },
      { name: "CI/CD", img: dev("githubactions", "githubactions-original") },
    ],
    note: ["EC2", "S3", "IAM", "VPC", "API Gateway", "ALB/ELB", "Auto Scaling", "CloudWatch", "AI/ML model deployment", "GPU inference workloads", "Load testing"],
  },
  {
    cmd: "ls ./backend-data",
    title: "Backend & Data",
    items: [
      { name: "Node.js", img: dev("nodejs", "nodejs-original") },
      { name: "Express.js", img: dev("express", "express-original") },
      { name: "Python", img: dev("python", "python-original") },
      { name: "MongoDB", img: dev("mongodb", "mongodb-original") },
      { name: "PostgreSQL", img: dev("postgresql", "postgresql-original") },
      { name: "SQL", img: dev("mysql", "mysql-original") },
    ],
    note: ["REST APIs", "JWT Authentication", "Prisma ORM"],
  },
  {
    cmd: "ls ./frontend",
    title: "Frontend (earlier full-stack work)",
    items: [
      { name: "JavaScript", img: dev("javascript", "javascript-original") },
      { name: "TypeScript", img: dev("typescript", "typescript-original") },
      { name: "React.js", img: dev("react", "react-original") },
      { name: "Next.js", img: dev("nextjs", "nextjs-original") },
      { name: "Tailwind CSS", img: dev("tailwindcss", "tailwindcss-original") },
      { name: "HTML5", img: dev("html5", "html5-original") },
    ],
  },
  {
    cmd: "ls ./tools",
    title: "Tools & Practices",
    items: [
      { name: "Git", img: dev("git", "git-original") },
      { name: "GitHub", img: dev("github", "github-original") },
      { name: "Postman", img: dev("postman", "postman-original") },
      { name: "VS Code", img: dev("vscode", "vscode-original") },
    ],
    note: ["Query Optimisation", "Caching", "Load Testing", "Logging & Monitoring", "Code Reviews"],
  },
];

export const PROJECTS = [
  {
    name: "ecommerce-platform",
    title: "Full-Stack E-commerce Platform",
    sub: "Myntra-inspired UI",
    points: [
      "Product browsing, cart and order workflows.",
      "JWT-based authentication and per-user order data with standardised API responses.",
    ],
    text: "Shopping platform with product browsing, cart and order workflows backed by a REST API with JWT authentication.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
    code: "https://github.com/callmeprinceyadav/Myntra-Backend",
    img: Myntra,
  },
  {
    name: "ai-finance-tracker",
    title: "AI Finance Tracker",
    sub: "Statement parsing + dashboards",
    featured: true,
    points: [
      "Parses PDF/CSV bank statements and auto-categorises transactions with the Google Gemini API.",
      "Node.js/Express REST APIs for statement upload, search, filtering and editing of transactions, backed by MongoDB.",
      "Responsive dashboard with interactive charts for spending trends and categories.",
    ],
    stack: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Gemini API", "Recharts"],
    live: "https://ft-frontend-inky.vercel.app/",
    code: "https://github.com/callmeprinceyadav/Finance_Tracker",
    cover: "finance",
  },
  {
    name: "travel-booking",
    title: "Travel Booking Website",
    sub: "Traveller + organizer roles",
    featured: true,
    points: [
      "Trip listings, details, booking and checkout flows.",
      "JWT authentication with bcrypt hashing and separate traveller and organizer roles.",
      "Organizer trip management (CRUD) and bookings with policy-based cancellation refunds.",
    ],
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"],
    live: "https://travel-masai.netlify.app/",
    code: "https://github.com/callmeprinceyadav/Travel-web",
    img: Travel,
  },
  {
    name: "bluefly",
    title: "BlueFly",
    sub: "Front-end project",
    text: "Front-end build of a luxury fashion store with a clean, responsive layout.",
    stack: ["HTML5", "CSS3", "JavaScript"],
    live: "https://bluefly-check.netlify.app/",
    code: "https://github.com/callmeprinceyadav/BlueFly",
    img: BlueFly,
  },
  {
    name: "scoreazy",
    title: "ScorEazy Learning",
    sub: "Front-end project",
    text: "Landing page for a kids' learning platform, built from a design brief with Tailwind CSS.",
    stack: ["HTML5", "Tailwind CSS", "JavaScript"],
    live: "https://scoreazy-assign.netlify.app/",
    code: "https://github.com/callmeprinceyadav",
    img: ScorEazy,
  },
];
