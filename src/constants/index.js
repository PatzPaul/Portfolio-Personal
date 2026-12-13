import { carrent, healthcare } from "../assets";

export const workUrl = "https://work.patzpaul.com";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "experience", title: "Experience" },
  { id: "projects", title: "Projects" },
  { id: "contact", title: "Contact" },
];

const skillClusters = [
  {
    index: "01",
    title: "Cloud & Infra",
    body: "AWS multi-region, Terraform, pfSense/VPN",
  },
  {
    index: "02",
    title: "DevOps & Delivery",
    body: "Docker, GitHub Actions, ECR, CI/CD",
  },
  {
    index: "03",
    title: "Backend & Data",
    body: "Go/Fiber, FastAPI, NestJS, PostgreSQL",
  },
  {
    index: "04",
    title: "ML & Analytics",
    body: "Expected Loss modelling, DTI analysis",
  },
];

const experiences = [
  {
    title: "Cloud Solutions Architect",
    company_name: "Baridi Baridi",
    location: "Dar es Salaam, TZ",
    date: "Jan 2023 – Present",
    points: [
      "Led design and build of BaridiOS, an in-house multi-tenant platform (SSO, CRM, helpdesk, assets) replacing Zoho One, for a cooling-as-a-service business serving 1,000+ business owners and 6,000+ active assets (up from ~600)",
      "Architected multi-region AWS managed as code with Terraform; Keycloak 25 SSO across 4 apps with a no-downtime move between domains; 8 Lambda functions",
      "Found ~$129/month in recoverable AWS spend during a routine infra audit; lead a team of 5+ engineers",
    ],
  },
  {
    title: "Application Software Developer",
    company_name: "Fasinii Cars Ltd",
    location: "Nairobi, KE",
    date: "Jun 2022 – Jan 2023",
    points: [
      "Extended SaaS web applications with React.js, Python, and Golang on a 3-person team",
    ],
  },
  {
    title: "DevOps Practitioner",
    company_name: "AWS User Groups (Ontario & Kenya)",
    location: "Remote",
    date: "Jan 2022 – Jun 2022",
    points: [
      "Deployed a full-stack platform on AWS with Docker for a distributed engineering team",
    ],
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Car rental booking platform — search, book, and manage rentals from multiple providers.",
    tags: ["React", "MongoDB", "Bootstrap"],
    image: carrent,
    liveUrl: "https://www.fasinii.com/",
  },
  {
    name: "PyLearn",
    description: "Browser-based Python IDE — FastAPI + Monaco + Piston API.",
    tags: ["FastAPI", "Monaco"],
    image: null,
    sourceUrl: "https://github.com/PatzPaul/pylearn",
  },
  {
    name: "JamboMedics",
    description:
      "Symptom & diagnostics assistant with location-based specialist lookup.",
    tags: ["React", "REST"],
    image: healthcare,
    sourceUrl: "https://github.com/PatzPaul/JamboMedics",
  },
];

export { skillClusters, experiences, projects };
