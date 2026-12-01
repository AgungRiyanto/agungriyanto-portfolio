"use client"
import React, { useEffect, useState } from "react"
import supabase from "@/utils/supabase"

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
  const [data, setData] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getData()
  }, [])

  async function getData() {
    try {
      const { data: skills } = await supabase
        .from("skills")
        .select("*")
        .order("id", { ascending: true })

      if (skills) {
        setData(skills)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mb-12 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Introduction
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 sm:text-4xl">
          About Me
        </h2>
        <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/60 sm:p-8">
          <h3 className="text-xl font-bold text-slate-900 dark:text-zinc-100">
            Get to know me
          </h3>

          <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-600 dark:text-zinc-400">
            <p>
              Hi, I&#39;m Agung Riyanto — a Software Engineer passionate about
              crafting intuitive and scalable mobile and web applications. With
              hands-on experience in{" "}
              <span className="font-medium text-slate-900 dark:text-zinc-200">
                React Native, Flutter, React.js, and Next.js
              </span>
              , I love turning ideas into impactful digital products.
            </p>
            <p>
              I also have experience in backend development using Node.js,
              Express, Nest.js, and Laravel, working with databases like MySQL,
              PostgreSQL, and SQLite to build complete end-to-end solutions.
            </p>
            <p>
              I&#39;m familiar with Agile methodology and enjoy collaborating
              with cross-functional teams to deliver high-quality products
              efficiently. I believe you should{" "}
              <span className="font-semibold text-blue-600 dark:text-blue-400">
                never stop growing
              </span>
              , and I&#39;m always eager to learn, push boundaries, and build
              great things together.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.title}
                className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/60"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {area.title}
                </p>
                <p className="mt-1 text-sm font-medium text-slate-800 dark:text-zinc-200">
                  {area.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-900/60 sm:p-8 flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-zinc-100">
              Tech Stack &amp; Skills
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">
              Technologies and tools I work with to ship production software.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {loading
                ? Array.from({ length: 10 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-9 w-24 animate-pulse rounded-lg bg-slate-200/80 dark:bg-zinc-800"
                    />
                  ))
                : data.map((skill, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center rounded-lg border border-slate-200/90 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-blue-500/40 dark:hover:bg-blue-950/30 dark:hover:text-blue-300"
                    >
                      {skill.skill_name}
                    </span>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
