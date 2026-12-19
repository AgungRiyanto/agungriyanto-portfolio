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
    category: "Mobile",
    items: ["React Native", "Flutter", "Expo", "Dart", "Android & iOS"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5 & CSS3"],
  },
  {
    category: "Backend & API",
    items: ["Node.js", "Express.js", "Nest.js", "Laravel", "PHP", "REST API"],
  },
  {
    category: "Database & BaaS",
    items: ["PostgreSQL", "MySQL", "SQLite", "Supabase", "Firebase"],
  },
  {
    category: "AI-Assisted Tools",
    items: ["AntiGravity", "Claude / ChatGPT", "OpenCode"],
  },
  {
    category: "Tools & Workflow",
    items: ["Git & GitHub", "Docker", "Figma", "Postman", "Agile / Scrum"],
  },
]

export const TOTAL_SKILLS = SKILL_GROUPS.reduce((sum, group) => sum + group.items.length, 0)
