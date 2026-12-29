import React from "react";
import { LuGraduationCap } from "react-icons/lu";
import BhumioSyncImg from "@/public/bhumios-sync.png";
import AkashEStoreImg from "@/public/e-commerce.png";
import MyBillBookImg from "@/public/mybillbook.png";
import NxtClImg from "@/public/nxtcl-storybook.png"

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const projectsData = [
  {
    title: "NxtCl",
    description:
      "Engineered and published a zero-dependency React component library on npm with TypeScript support. Built 22 accessible modular components with flexible variants, documented them in Storybook, and automated builds, versioning, and publishing with GitHub Actions and Semantic Release.",
    tags: ["React", "TypeScript", "Storybook", "npm", "GitHub Actions"],
    githubLink: "https://github.com/Akash007670/nxt-cl",
    liveLink: "https://akash007670.github.io/nxt-cl/?path=/docs/nxt-cl-button--docs",
    imageUrl: NxtClImg,
  },
  {
    title: "BhumioSync",
    description:
      "Built an app using React.js where users can upload or use sample CSV data to parse and view it in the form of a table, and perform multiple operations such as search, delete, edit, and persist data throughout the session. Users can download updated csv and view it in form of Bar chart as well.",
    tags: ["React.js", "Papaparse", "Primereact", "Chart.js"],
    githubLink: "https://github.com/Akash007670/tech-bhumio",
    liveLink: "https://bhumios-sync.netlify.app/",
    imageUrl: BhumioSyncImg,
  },
  {
    title: "Akash's E-store",
    description:
      "Built an e-commerce store using react.js. Users can navigate through the list of items that are present in the UI and can perform multiple operations like adding item to the cart and delete and updating items",
    tags: ["React.js", "Next.js", "Sanity.io"],
    githubLink: "https://github.com/Akash007670/E-commerce",
    liveLink: "https://e-commerce-dusky-seven.vercel.app/",
    imageUrl: AkashEStoreImg,
  },
  {
    title: "MyBillBook",
    description:
      "Built an app in which users can interact with Landing page to log in it will take them to the items page and they can Add/Create/Edit and search items using the form. Users can’t see item page without login as protected routes is implemented here.",
    tags: ["React.js ", "Chakra-UI", "Auth", "Styled-components"],
    githubLink: "https://github.com/Akash007670/MyBillBook",
    liveLink: "https://mybillbook-flobiz.netlify.app/",
    imageUrl: MyBillBookImg,
  },
] as const;

export const experiencesData = [
  {
    title: "B.Tech CSE",
    location: "Lovely Professional University, Phagwara",
    description:
      "Bachelor of Technology in Computer Science. Graduated with a CGPA of 7.62 / 10.",
    icon: React.createElement(LuGraduationCap),
    date: "Jul 2019 – Jul 2023",
  },
] as const;

export const companyExperiencesData = [
  {
    companyName: "Disecto Technologies",
    companyImage:
      "https://www.google.com/s2/favicons?domain=disecto.com&sz=128",
    websiteScreenshot:
      "https://image.thum.io/get/fullpage/https://disecto.com/",
    websiteUrl: "https://disecto.com/",
    role: "Frontend Engineer Intern",
    date: "Jun 2021 – Jun 2022",
    achievements: [
      "Developed and maintained complex client UI features for an enterprise data anonymization platform.",
      "Turned privacy classification datasets into intuitive React interfaces.",
      "Built pixel-perfect responsive modules with modern CSS across diverse viewports and devices.",
      "Worked in Agile ceremonies with engineering peers and product stakeholders to troubleshoot bugs and improve delivery.",
    ],
    skills: ["React", "Redux", "Chakra UI", "Modern CSS", "Agile"],
  },
  {
    companyName: "GoGroup",
    companyImage:
      "https://www.google.com/s2/favicons?domain=gogroup.co&sz=128",
    websiteScreenshot:
      "https://image.thum.io/get/fullpage/https://www.gogroup.co/",
    websiteUrl: "https://www.gogroup.co/",
    role: "Frontend Engineer · Trustspace & Supernova Teams",
    date: "Jun 2022 – May 2026",
    achievements: [
      "Built an intelligent autosave system for Trustspace with conditional save logic based on field hierarchy and business rules.",
      "Developed a KPI management module with 40+ configurable inputs, dynamic validation, and real-time chart updates.",
      "Implemented training and assessment workflows with questionnaire testing, pass/fail handling, and retry scenarios.",
      "Created reusable React components and API integrations across customer, employer, and website portals.",
      "Independently built Supernova's Next.js tenant management frontend with admin/user workflows, visualizations, and form-driven interfaces.",
      "Implemented structured Zod validation and reusable UI components with modern React patterns.",
    ],
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Shadcn UI",
      "Zod",
      "React Query",
      "Redux Toolkit",
      "Tailwind CSS",
      "Data Visualization",
    ],
  },
] as const;

export const skillsData = [
  {
    category: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    category: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "React Query",
      "React Hook Form",
      "Zod",
      "Framer Motion",
    ],
  },
  {
    category: "Styling & UI",
    skills: [
      "Tailwind CSS",
      "Sass/SCSS",
      "Styled Components",
      "Shadcn UI",
      "Chakra UI",
      "Storybook",
    ],
  },
  {
    category: "Architecture & Performance",
    skills: [
      "Design Systems",
      "Custom Hooks",
      "Memoization",
      "Performance Optimization",
      "Virtualization",
      "SSR/SSG",
      "Core Web Vitals",
      "Code Splitting",
    ],
  },
  {
    category: "Testing & Tooling",
    skills: [
      "Jest",
      "Git",
      "GitHub Actions",
      "Docker",
      "Postman",
      "CI/CD Pipelines",
      "Semantic Release",
    ],
  },
  {
    category: "AI Tools & Backend (Familiar)",
    skills: [
      "Prompt Engineering",
      "Semantic Search",
      "Node.js",
      "Express.js",
      "NestJS",
    ],
  },
] as const;
