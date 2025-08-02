import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import app_dev from "@/public/app_dev.png";
import wordanalyticsImg from "@/public/wordanalytics.png";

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

export const experiencesData = [
  {
    title: "Junior Full Stack Developer  ",
    location: "Poznań, Poland",
    description:
      "Contributed to the development of internal CRM tools using React and Express.js, participated in backend services with Node.js and MongoDB, assisted in migrating a monolithic architecture to microservices, and streamlined development with Docker-based environment automation and documentation.",
    icon: React.createElement(CgWorkAlt),
    date: "08/2016 – 12/2017",
  },
  {
    title: "Full Stack Developer",
    location: "Houston, TX",
    description:
      "Designed and implemented user-facing features with Angular and Django REST Framework, integrated third-party APIs for logistics, payments, and authentication, contributed to a mobile-first strategy that boosted mobile traffic by 60%, and improved code coverage to 85% through unit and integration testing with Jest and PyTest.",
    icon: React.createElement(CgWorkAlt),
    date: "01/2018 – 02/2020",
  },
  {
    title: "Full Stack Engineer",
    location: "TechNest Poland",
    description:
      "Developed a large-scale e-commerce platform using Vue.js and Laravel supporting over 10,000 concurrent users, integrated Stripe and PayPal for secure payments processing €1M+ monthly, migrated legacy PHP codebase to Node.js boosting backend performance by 40%, implemented CI/CD pipelines with GitLab CI and Docker, and mentored four junior developers through regular code reviews.",
    icon: React.createElement(CgWorkAlt),
    date: "03/2020 – 04/2022",
  },
  {
    title: "Senior Full Stack Developer",
    location: "Warsaw, Poland",
    description:
    "Built and maintained complex SaaS applications using React.js, TypeScript, Node.js, and PostgreSQL; designed scalable RESTful and GraphQL APIs for over 20,000 monthly users; implemented DevOps practices with Docker, GitHub Actions, and AWS; led an 8-person development team with Agile methodologies and pair programming; and collaborated with product teams to define scalable frontend architecture and enhance performance.",
    icon: React.createElement(FaReact),
    date: "2021 - present",
  },
] as const;

export const projectsData = [
  {
    title: "E-commerce",
    description:
      "I worked as a senior full-stack developer for 3 years. User-friendly, Latest trending  and Strong Security",
    tags: ["React", "Next.js", "MongoDB", "Tailwind", "Prisma"],
    imageUrl: corpcommentImg,
  },
  {
    title: "mobileApps",
    description:
      "Built a cross-platform mobile app with real-time API integration, secure authentication, and performance optimization for a smooth user experience.",
    tags: ["React Native", "Flutter", "Switf and Kotlin"],
    imageUrl: app_dev,
  },
  {
    title: "Word Analytics",
    description:
      "A public web app for quick analytics on text. It shows word count, character count and social media post limits.",
    tags: ["React", "Next.js", "SQL", "Tailwind", "Framer"],
    imageUrl: wordanalyticsImg,
  },
] as const;

export const skillsData = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Git",
  "Tailwind",
  "Prisma",
  "MongoDB",
  "Redux",
  "GraphQL",
  "Apollo",
  "Express",
  "PostgreSQL",
  "Python",
  "Django",
  "Gatsby.js",
  "Spring Cloud",
  "Firebase",
  "PHP",
  "Python",
  "Framer Motion",
] as const;
