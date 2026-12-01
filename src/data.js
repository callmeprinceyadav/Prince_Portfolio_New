// All portfolio content lives here. Keep claims accurate — the résumé holds the details.
import Profile from "./assets/Profile.jpg";
import Resume from "./assets/resume.pdf";
import Myntra from "./assets/myntaclone.webp";
import BlueFly from "./assets/blue.webp";
import Travel from "./assets/Travel.webp";
import ScorEazy from "./assets/ScorEazy.webp";

export const PROFILE = {
  name: "Prince Kumar",
  headline: "Full Stack Engineer | Backend APIs | Cloud Deployment",
  roles: ["Software Development Engineer", "Cloud & Backend Engineer", "Full Stack Engineer"],
  company: "Visio Apps Pvt Ltd",
  tagline:
    "I build full-stack web apps and REST APIs with React, Node.js and Express, and run them reliably on AWS with Docker, Linux and CI/CD.",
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
  { value: "20%", label: "faster API responses" },
  { value: "AWS", label: "EC2 · S3 · ALB" },
  { value: "3", label: "full-stack projects shipped" },
];

export const ABOUT_TEXT = [
  "I'm a Software Development Engineer working on cloud and backend systems at Visio Apps, where I manage AWS infrastructure and ship containerised applications.",
  "I started as a full-stack developer — React on the front, Node.js, Express and MongoDB behind it — and I still build complete products end to end: secure REST APIs, role-based access, dashboards and deployments.",
  "I care about reliability: query optimisation, caching, load testing and monitoring so that what ships also stays fast and available.",
];

export const FACTS = [
  ["role", "Software Development Engineer"],
  ["company", "Visio Apps Pvt Ltd"],
  ["focus", "Backend APIs · Cloud Deployment"],
  ["education", "B.Tech CSE, Sandip University"],
  ["location", "Patna, India"],
];

export const EXPERIENCE = [
  {
    role: "Software Development Engineer (Cloud & Backend)",
    org: "Visio Apps Pvt Ltd",
    when: "Apr 2026 – Present",
    where: "Remote",
    current: true,
    points: [
      "Manage AWS infrastructure using EC2, S3 and ALB/ELB to support application deployments.",
      "Deploy AI/ML models on AWS EC2 and containerise applications with Docker for repeatable releases.",
      "Perform load testing, monitoring and infrastructure tuning to improve performance and availability.",
    ],
    tags: ["AWS", "EC2", "S3", "ALB/ELB", "Docker", "Linux"],
  },
  {
    role: "Backend Developer Intern",
    org: "FloNeo Technologies",
    when: "Nov 2025 – Apr 2026",
    where: "Remote",
    points: [
      "Improved API response time by 20% through query optimisation and caching.",
      "Designed backend modules with Node.js and Express and built API integrations for key features.",
      "Improved code quality through testing, logging, monitoring and code reviews.",
    ],
    tags: ["Node.js", "Express", "REST APIs", "Caching"],
  },
];

export const EDUCATION = [
  { title: "B.Tech in Computer Science and Engineering", org: "Sandip University", when: "2024 – 2028" },
  { title: "Career Accelerator Programme", org: "Prepleaf by Masai · Bengaluru", when: "Apr 2023 – Apr 2025" },
];

const dev = (name, path) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${path}.svg`;

export const SKILL_GROUPS = [
  {
    cmd: "ls ./frontend",
    title: "Frontend",
    items: [
      { name: "JavaScript", img: dev("javascript", "javascript-original") },
      { name: "TypeScript", img: dev("typescript", "typescript-original") },
      { name: "React.js", img: dev("react", "react-original") },
      { name: "Tailwind CSS", img: dev("tailwindcss", "tailwindcss-original") },
      { name: "HTML5", img: dev("html5", "html5-original") },
      { name: "CSS3", img: dev("css3", "css3-original") },
    ],
  },
  {
    cmd: "ls ./backend-data",
    title: "Backend & Data",
    items: [
      { name: "Node.js", img: dev("nodejs", "nodejs-original") },
      { name: "Express.js", img: dev("express", "express-original") },
      { name: "MongoDB", img: dev("mongodb", "mongodb-original") },
      { name: "SQL", img: dev("mysql", "mysql-original") },
    ],
    note: ["REST APIs", "JWT", "Role-Based Access Control"],
  },
  {
    cmd: "ls ./cloud-devops",
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", img: dev("amazonwebservices", "amazonwebservices-original") },
      { name: "Docker", img: dev("docker", "docker-original") },
      { name: "Linux", img: dev("linux", "linux-original") },
      { name: "CI/CD", img: dev("githubactions", "githubactions-original") },
    ],
    note: ["EC2", "S3", "ALB/ELB", "CloudWatch"],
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
    note: ["Query Optimisation", "Caching", "Unit/Load Testing", "Logging", "Monitoring"],
  },
];

export const PROJECTS = [
  {
    name: "ecommerce-platform",
    title: "Full-Stack E-commerce Platform",
    sub: "Myntra-inspired UI",
    featured: true,
    points: [
      "Product browsing, cart and order workflows.",
      "JWT-based authentication and role-based access control.",
      "Optimised backend queries to improve API performance.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
    live: "https://myntra-frontend-henna.vercel.app/",
    code: "https://github.com/callmeprinceyadav/Myntra-Frontend",
    img: Myntra,
  },
  {
    name: "ai-finance-tracker",
    title: "AI Finance Tracker",
    sub: "Statement parsing + dashboards",
    featured: true,
    points: [
      "Parses PDF/CSV bank statements and auto-categorises transactions with the Google Gemini API.",
      "REST APIs for upload, search, filtering and editing, with duplicate-transaction detection.",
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
