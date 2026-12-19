"use client"
import React from "react"
import { usePortfolioData } from "@/utils/usePortfolioData"
import { TOTAL_SKILLS } from "@/data/site"

const StatsSection = () => {
  const { data: experiences, loading: l1 } = usePortfolioData<Experience>("experiences")
  const { data: projects, loading: l2 } = usePortfolioData<Project>("projects")
  const loading = l1 || l2

  const earliest = experiences.reduce<number | null>((min, e) => {
    if (!e.start_date) return min
    const t = new Date(e.start_date).getTime()
    return min === null || t < min ? t : min
  }, null)
  const years = earliest ? Math.max(1, Math.floor((Date.now() - earliest) / (365.25 * 24 * 3600 * 1000))) : 0
  const companies = new Set(experiences.map((e) => e.company_name)).size

  const stats = [
    { value: `${years}+`, label: "Years of experience" },
    { value: `${companies}`, label: "Companies worked with" },
    { value: `${projects.length}+`, label: "Projects shipped" },
    { value: `${TOTAL_SKILLS}+`, label: "Technologies" },
  ]

  return (
    <section aria-label="Highlights" className="-mt-4 pb-4">
      <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] md:grid-cols-4">
        {stats.map((stat, idx) => (
          <div
            key={stat.label}
            className={`p-6 text-center transition-colors hover:bg-slate-50/80 dark:hover:bg-white/[0.02] ${idx % 2 === 1 ? "border-l" : ""} ${idx >= 2 ? "border-t md:border-t-0" : ""} ${
              idx === 2 ? "md:border-l" : ""
            } border-slate-200/80 dark:border-white/10`}
          >
            {loading ? (
              <div className="mx-auto h-9 w-16 animate-pulse rounded-lg bg-slate-200/80 dark:bg-zinc-800" />
            ) : (
              <p className="font-display bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 bg-clip-text text-3xl font-extrabold tracking-tight text-transparent dark:from-cyan-400 dark:via-blue-400 dark:to-violet-400 sm:text-4xl">
                {stat.value}
              </p>
            )}
            <p className="mt-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-zinc-400">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default StatsSection
