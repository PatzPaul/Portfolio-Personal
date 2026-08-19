import { carrent, healthcare } from "../assets";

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
    title: "Solutions Architect",
    company_name: "Baridi Baridi",
    location: "Dar es Salaam, TZ",
    date: "Feb 2023 – Present",
    points: [
      "Own BaridiOS end to end — a multi-tenant ERP replacing Zoho One, now supporting 980+ assets and 794 customers",
      "Architected multi-region AWS infrastructure managed as code with Terraform; secured it with pfSense, WAF, and Keycloak",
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
    company_name: "AWS Ontario User Group",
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
