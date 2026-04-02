import {
  LuGraduationCap,
  LuAward,
  LuMail,
  LuLinkedin,
  LuGithub,
  LuTwitter,
} from "react-icons/lu";

import javaScript from "/skills/javascript.png";
import react from "/skills/icon-react.png";
import nextJs from "/skills/icon-nextjs.png";
import reactRouter from "/skills/react-router.png";
import redux from "/skills/redux.png";
import reactQuery from "/skills/react-query.png";
import nodeJs from "/skills/icon-nodejs.png";
import express from "/skills/icon-express.png";
import oracleSql from "/skills/sqldeveloper.png";
import postgreSql from "/skills/icon-postgresql.png";
import mongoDb from "/skills/icon-mongodb.png";
import tailwindCss from "/skills/icon-tailwindcss.png";
import styledComponent from "/skills/styledcomponent.png";
import mui from "/skills/icons-mui.png";
import git1 from "/skills/icon-git.png";
import github from "/skills/github.png";

import portfolio1 from "/portfolio1.png";
import portfolio2 from "/portfolio2.png";
import portfolio3 from "/portfolio3.png";
import portfolio4 from "/portfolio4.png";
import portfolio5 from "/portfolio5.png";

export const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Tech Stack", href: "#tech-stack" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export const aboutMe = [
  {
    title: "Who I Am",
    description:
      "I'm a passionate & results-oriented full-stack developer with over 4 years of hands-on experience in MERN stack dev, RESTful API design, system analysis, & a strong expertise as a BI & Data Warehouse Engineer. I specialize in creating scalable, user-friendly solutions using modern technologies & best practices.",
  },
  {
    title: "What I Do",
    description:
      "From crafting pixel-perfect, intuitive user interfaces to engineering robust backend systems, I bring ideas to life through clean, efficient, & performance code. My expertise spans the MERN stack (React.js, Node.js, Express, MongoDB) along with modern frameworks like Next.js, TailwindCSS, & Supabase. I'm passionate about merging design & technology to build products that not only function seamlessly but also deliver an exceptional user experience. Committed to continuous learning & innovation, I stay on the cutting edge of evolving industry trends.",
  },
  {
    title: "One Last Thing",
    description:
      "I'm available for freelance work, so feel free to reach out & say hello! I promise I don't bite 😉",
  },
];

export const Skills = [
  { name: "JavaScript", image: javaScript },
  { name: "React", image: react },
  { name: "Next.js", image: nextJs },
  { name: "Node.js", image: nodeJs },
  { name: "Express.js", image: express },
  { name: "React Router", image: reactRouter },
  { name: "Redux", image: redux },
  { name: "React Query", image: reactQuery },
  { name: "PostgreSQL", image: postgreSql },
  { name: "Oracle SQL", image: oracleSql },
  { name: "MongoDB", image: mongoDb },
  { name: "TailwindCss", image: tailwindCss },
  { name: "Styled Component", image: styledComponent },
  { name: "Material ui", image: mui },
  { name: "Git", image: git1 },
  { name: "GitHub", image: github },
];

export const projects = [
  {
    title: "E-Commerce Platform",
    img: portfolio1,
    description:
      "A full-stack e-commerce solution with payment integration, inventory management, and real-time analytics.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Task Management App",
    img: portfolio2,
    description:
      "Collaborative project management tool with real-time updates, team chat, and advanced reporting features.",
    tags: ["Next.js", "TypeScript", "MongoDB", "WebSocket"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "AI Content Generator",
    img: portfolio3,
    description:
      "AI-powered tool for generating marketing content, blog posts, and social media captions using machine learning.",
    tags: ["Python", "Django", "React", "OpenAI"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Analytics Dashboard",
    img: portfolio4,
    description:
      "Real-time analytics dashboard for tracking business metrics with interactive charts and data visualization.",
    tags: ["Vue.js", "Express", "D3.js", "Redis"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Social Media Platform",
    img: portfolio5,
    description:
      "A modern social networking platform with user profiles, messaging, feeds, and content sharing capabilities.",
    tags: ["React Native", "GraphQL", "AWS", "DynamoDB"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "DevOps Pipeline Tool",
    img: portfolio1,
    description:
      "Automated CI/CD pipeline tool for streamlining deployment processes and infrastructure management.",
    tags: ["Docker", "Kubernetes", "Jenkins", "Terraform"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const educationalBackground = [
  {
    institution: "University Of Toronto",
    degree: "Certificate Of Web Training",
    period: "Jan 2018 - Dec 2001",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Amet Dapibus Nibh Ut Faucibus Nunc, Egestas Id Amet Porttitor. Pulvinar Quisque Sed Amet, Nulla Nunc. Eleifend Sodales Posuere Fusce Tempus Etiam Et Pellentesque. Molestie Risus Enim Neque Eget Dui.",
    icon: LuGraduationCap,
  },
  {
    institution: "Tech University",
    degree: "Master of Computer Science",
    period: "2018 - 2020",
    description:
      "Specialized in Software Engineering and AI. Graduated with honors.",
    icon: LuGraduationCap,
  },
  {
    institution: "State University",
    degree: "Bachelor of Computer Science",
    period: "2014 - 2018",
    description:
      "Focused on web development and database systems. Dean's List recipient.",
    icon: LuGraduationCap,
  },
  {
    institution: "Amazon Web Services",
    degree: "AWS Certified Solutions Architect",
    period: "2021",
    description:
      "Professional certification in cloud architecture and AWS services.",
    icon: LuAward,
  },
  {
    institution: "University Of Toronto",
    degree: "Certificate Of Web Training",
    period: "Jan 2020 - Dec 2001",
    description:
      "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit. Amet Dapibus Nibh Ut Faucibus Nunc, Egestas Id Amet Porttitor. Pulvinar Quisque Sed Amet, Nulla Nunc. Eleifend Sodales Posuere Fusce Tempus Etiam Et Pellentesque. Molestie Risus Enim Neque Eget Dui.",
    icon: LuAward,
  },
];

export const experiences = [
  {
    title: "Junior Applications Developer",
    company: "TechCorp",
    period: "Jan 2020 - Present",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Built responsive web applications using React and Next.js",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
    ],
  },
  {
    title: "Web Developer & Designer",
    company: "TechCorp",
    period: "Jan 2020 - Present",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Built responsive web applications using React and Next.js",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
    ],
  },
  {
    title: "Photographer",
    company: "TechCorp",
    period: "Jan 2020 - Present",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Built responsive web applications using React and Next.js",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
    ],
  },
  {
    title: "Trainee Applications Developer",
    company: "TechCorp",
    period: "Jan 2020 - Present",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Built responsive web applications using React and Next.js",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
      "Built responsive web applications using React and Next.js",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
      "Optimized website performance for faster load times",
      "Optimized website performance for faster load times",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
    ],
  },
  {
    title: "Trainee Applications Developer",
    company: "TechCorp",
    period: "Jan 2020 - Present",
    description: [],
  },
  {
    title: "Trainee Applications Developer",
    company: "TechCorp",
    period: "Jan 2020 - Present",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Built responsive web applications using React and Next.js",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
    ],
  },
  {
    title: "Trainee Applications Developer",
    company: "TechCorp",
    period: "Jan 2020 - Present",
    description: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Built responsive web applications using React and Next.js",
      "Implemented RESTful APIs and GraphQL queries",
      "Optimized website performance for faster load times",
    ],
  },
];

export const contactMethods = [
  {
    icon: LuMail,
    label: "Email",
    value: "contact@johndeveloper.com",
    href: "mailto:contact@johndeveloper.com",
  },
  {
    icon: LuLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/johndeveloper",
    href: "https://linkedin.com",
  },
  {
    icon: LuGithub,
    label: "GitHub",
    value: "github.com/johndeveloper",
    href: "https://github.com",
  },
  {
    icon: LuTwitter,
    label: "Twitter",
    value: "@johndeveloper",
    href: "https://twitter.com",
  },
];
