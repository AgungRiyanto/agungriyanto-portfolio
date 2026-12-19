"use client"
import React from "react"
import { SKILL_GROUPS } from "@/data/site"
import SectionHeading from "./SectionHeading"
import SlideUp from "./SlideUp"

const FOCUS_AREAS = [
  {
    title: "Mobile",
    detail: "React Native & Flutter",
  },
  {
    title: "Frontend",
    detail: "React.js & Next.js",
  },
  {
    title: "Backend",
    detail: "Node.js, Nest.js & Laravel",
  },
]

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-28">
      <SectionHeading eyebrow="Introduction" title="About Me" />

      <SlideUp>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition-colors hover:border-cyan-400/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/30 sm:p-8">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Get to know me
          </h3>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
            <p>
              Hi, I&#39;m Agung Riyanto — a Software Engineer based in
              Yogyakarta focused on building fast, intuitive, and scalable
              mobile and web applications with{" "}
              <span className="font-medium text-slate-900 dark:text-zinc-200">
                React Native, Flutter, React.js, and Next.js
              </span>
              .
            </p>
            <p>
              Beyond the UI, I architect reliable backends and APIs using{" "}
              <span className="font-medium text-slate-900 dark:text-zinc-200">
                Node.js, Express, Nest.js, and Laravel
              </span>{" "}
              paired with PostgreSQL, MySQL, and Supabase to deliver complete
              end-to-end products.
            </p>
            <p>
              In today&#39;s AI-native workflow, I pair strong engineering
              fundamentals and Agile collaboration with{" "}
              <span className="font-medium text-slate-900 dark:text-zinc-200">
                AI-assisted development tools
              </span>{" "}
              to prototype, debug, and ship clean, maintainable code faster. I
              believe you should{" "}
              <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                never stop growing
              </span>
              — always learning, refining, and building products that matter.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.title}
                className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3.5 transition-colors hover:border-cyan-400/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/30"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                  {area.title}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-zinc-200">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white/75 p-6 shadow-sm backdrop-blur-xl transition-colors hover:border-cyan-400/40 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/30 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Tech Stack &amp; Skills
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
              Technologies and tools I work with to ship production software.
            </p>

            <div className="mt-6 space-y-5">
              {SKILL_GROUPS.map((group) => (
                <div key={group.category}>
                  <p className="mb-2 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-cyan-400/80">
                    <span className="h-1 w-1 rounded-full bg-cyan-500 dark:bg-cyan-400" />
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-50/90 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-50/60 hover:text-cyan-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:hover:border-cyan-400/40 dark:hover:bg-cyan-400/10 dark:hover:text-cyan-300 sm:text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </SlideUp>
    </section>
  )
}

export default AboutSection
