// Central place for personal info used across the site.
// Update these values once and every section picks them up.

export const SITE = {
  name: "Agung Riyanto",
  shortName: "Agung",
  initials: "AR",
  role: "Software Engineer",
  location: "Yogyakarta, Indonesia",
  timezone: "GMT+7 (WIB)",
  email: "agungriyantor@gmail.com",
  // Set to a URL (e.g. "/resume.pdf" placed in /public, or a Google Drive link)
  // to show a "Download CV" button. Leave empty to hide it.
  resumeUrl: "/CV_AgungRiyanto.pdf",
  description:
    "Software Engineer from Yogyakarta crafting intuitive, scalable mobile and web applications with React Native, Flutter, React.js, Next.js and Node.js.",
  socials: {
    github: "https://github.com/AgungRiyanto",
    linkedin: "https://www.linkedin.com/in/agung-riyanto/",
  },
  roles: ["Mobile Developer", "Frontend Engineer", "Full-stack Developer"],
}

export const NAV_ITEMS = [
  { label: "Home", page: "home" },
  { label: "About", page: "about" },
  { label: "Services", page: "services" },
  { label: "Experience", page: "work-experience" },
  { label: "Projects", page: "projects" },
  { label: "Contact", page: "contact" },
]

export interface SkillGroup {
  category: string
  items: string[]
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Mobile & Desktop",
    items: ["React Native", "Flutter", "Expo", "Dart", "Electron", "Android & iOS"],
  },
  {
    category: "Frontend & UI",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Ant Design",
      "Chakra UI",
      "Bootstrap",
      "daisyUI",
      "Styled Components",
      "Redux",
      "React Query",
      "React Router",
      "Storybook",
      "HTML5 & CSS3",
    ],
  },
  {
    category: "Backend & API",
    items: ["Node.js", "Express.js", "Nest.js", "Laravel", "PHP", "Socket.io", "JWT", "REST API"],
  },
  {
    category: "Database & ORM",
    items: ["PostgreSQL", "MySQL", "SQLite", "Prisma", "Sequelize", "Supabase", "Firebase"],
  },
  {
    category: "DevOps & Cloud",
    items: ["Docker", "Nginx", "Jenkins", "Vercel", "Sentry"],
  },
  {
    category: "Testing & Tooling",
    items: [
      "Jest",
      "Testing Library",
      "ESLint",
      "Babel",
      "Git & GitHub",
      "GitLab",
      "npm",
      "Yarn",
      "Figma",
      "Postman",
      "Agile / Scrum",
    ],
  },
  {
    category: "AI-Assisted Tools",
    items: ["AntiGravity", "Claude / ChatGPT", "OpenCode"],
  },
]

export const TOTAL_SKILLS = SKILL_GROUPS.reduce((sum, group) => sum + group.items.length, 0)
