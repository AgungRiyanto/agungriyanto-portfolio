"use client"
import React from "react"
import Image from "next/image"
import Link from "next/link"
import SlideUp from "./SlideUp"
import SectionHeading from "./SectionHeading"
import { BsArrowUpRight } from "react-icons/bs"
import { usePortfolioData, formatDuration } from "@/utils/usePortfolioData"
import dayjs from "dayjs"

const WorkExperienceSection = () => {
  const { data, loading } = usePortfolioData<Experience>("experiences")

  return (
    <section id="work-experience" className="py-20 md:py-28">
      <SectionHeading
        eyebrow="Career"
        title="Work Experience"
        description="Companies and teams I've had the privilege to build products with."
      />

      <div className="relative mx-auto max-w-3xl">
        <div
          aria-hidden="true"
          className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-500/70 via-blue-500/30 to-transparent sm:left-6"
        />

        <div className="space-y-8">
          {loading
            ? Array.from({ length: 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="relative pl-12 sm:pl-16"
                >
                  <div className="h-32 animate-pulse rounded-2xl border border-slate-200/80 bg-white/70 dark:border-zinc-800/80 dark:bg-zinc-900/50" />
                </div>
              ))
            : data.map((experience, idx) => {
                const isCurrent = !experience?.end_date
                const period = `${dayjs(experience?.start_date).format(
                  "MMM YYYY"
                )} – ${
                  experience?.end_date
                    ? dayjs(experience?.end_date).format("MMM YYYY")
                    : "Present"
                }`

                return (
                  <div key={idx} className="relative pl-12 sm:pl-16">
                    <span
                      aria-hidden="true"
                      className={`absolute left-[11px] top-7 flex h-3 w-3 items-center justify-center rounded-full ring-4 ring-slate-50 dark:ring-[#050816] sm:left-[19px] ${
                        isCurrent
                          ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]"
                          : "bg-cyan-500 dark:bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                      }`}
                    />

                    <SlideUp>
                      <div className="group rounded-2xl border border-slate-200/80 bg-white/75 p-5 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_0_25px_-10px_rgba(34,211,238,0.25)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40 sm:p-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex items-start gap-4">
                            <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-sm dark:border-zinc-700/80 sm:h-16 sm:w-16">
                              <Image
                                src={experience.company_logo}
                                alt={`${experience.company_name} logo`}
                                width={128}
                                height={128}
                                className="h-full w-full object-contain rounded-lg"
                              />
                            </div>

                            <div>
                              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                                {experience.position}
                              </h3>
                              <p className="mt-0.5 text-base font-medium text-cyan-600 dark:text-cyan-400">
                                {experience.company_name}
                              </p>
                              <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                                {isCurrent && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                )}
                                <span>{period}</span>
                                {experience?.start_date && (
                                  <>
                                    <span className="text-slate-300 dark:text-zinc-700">·</span>
                                    <span>
                                      {formatDuration(experience.start_date, experience.end_date)}
                                    </span>
                                  </>
                                )}
                              </div>
                              {isCurrent && (
                                <span className="ml-2 inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                                  Current
                                </span>
                              )}
                            </div>
                          </div>

                          {experience.company_url && (
                            <Link
                              href={experience.company_url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Visit ${experience.company_name}`}
                              className="inline-flex self-start items-center gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300 dark:hover:border-blue-500/40 dark:hover:bg-blue-950/30 dark:hover:text-blue-300"
                            >
                              <span>Website</span>
                              <BsArrowUpRight size={12} />
                            </Link>
                          )}
                        </div>
                      </div>
                    </SlideUp>
                  </div>
                )
              })}
        </div>
      </div>
    </section>
  )
}

export default WorkExperienceSection
