"use client"
import React from "react"
import { HiOutlineDeviceMobile, HiOutlineDesktopComputer, HiOutlineServer } from "react-icons/hi"
import SectionHeading from "./SectionHeading"
import SlideUp from "./SlideUp"

const SERVICES = [
  {
    icon: HiOutlineDeviceMobile,
    title: "Mobile App Development",
    description:
      "Cross-platform iOS & Android apps with smooth, native-feeling UX — from first prototype to store release.",
    tags: ["React Native", "Flutter", "Expo"],
  },
  {
    icon: HiOutlineDesktopComputer,
    title: "Web App Development",
    description:
      "Fast, responsive and SEO-friendly web apps and dashboards with clean, maintainable component architecture.",
    tags: ["React.js", "Next.js", "Tailwind CSS"],
  },
  {
    icon: HiOutlineServer,
    title: "Backend & API",
    description:
      "Reliable REST APIs and services with well-structured databases to power complete end-to-end products.",
    tags: ["Node.js", "Nest.js", "Laravel", "PostgreSQL"],
  },
]

const PROCESS = [
  { step: "01", title: "Discover", detail: "Understand goals, users and constraints." },
  { step: "02", title: "Design", detail: "Plan architecture, flows and UI structure." },
  { step: "03", title: "Build", detail: "Iterate in Agile sprints with clean code." },
  { step: "04", title: "Ship", detail: "Test, deploy, monitor and keep improving." },
]

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 md:py-28">
      <SectionHeading
        eyebrow="What I Do"
        title="Services"
        description="I help teams and businesses turn ideas into polished digital products across mobile, web and backend."
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {SERVICES.map(({ icon: Icon, title, description, tags }) => (
          <SlideUp key={title}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_30px_-10px_rgba(34,211,238,0.3)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyan-500/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0"
              />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/25">
                <Icon size={24} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">{description}</p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-200/80 bg-slate-100/80 px-2 py-1 font-mono text-[11px] font-medium text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </SlideUp>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-slate-200/80 bg-white/60 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.02] sm:p-8">
        <h3 className="text-center font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-cyan-400/80">
          How I Work
        </h3>
        <ol className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">
          {PROCESS.map((item, idx) => (
            <li key={item.step} className="relative">
              {idx < PROCESS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-12 right-0 top-5 hidden h-px bg-gradient-to-r from-cyan-500/50 to-transparent md:block"
                />
              )}
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 font-mono text-sm font-bold text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-300">
                {item.step}
              </span>
              <p className="mt-3 font-display font-semibold text-slate-900 dark:text-white">{item.title}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default ServicesSection
