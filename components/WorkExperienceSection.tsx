"use client"
import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import SlideUp from "./SlideUp"
import { BsArrowUpRight } from "react-icons/bs"
import supabase from "@/utils/supabase"
import dayjs from "dayjs"

const WorkExperienceSection = () => {
  const [data, setData] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getData()
  }, [])

  async function getData() {
    try {
      const { data: experiences } = await supabase
        .from("experiences")
        .select("*")
        .order("id", { ascending: false })

      if (experiences) {
        setData(experiences)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="work-experience" className="py-20 md:py-28">
      <div className="mb-14 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Career
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 sm:text-4xl">
          Work Experience
        </h2>
        <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
      </div>

      <div className="relative mx-auto max-w-3xl">
        <div
          aria-hidden="true"
          className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-slate-200 to-transparent dark:via-zinc-800 sm:left-6"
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
                      className={`absolute left-[11px] top-7 flex h-3 w-3 items-center justify-center rounded-full ring-4 ring-slate-50 dark:ring-zinc-950 sm:left-[19px] ${
                        isCurrent
                          ? "bg-emerald-500"
                          : "bg-blue-600 dark:bg-blue-400"
                      }`}
                    />

                    <SlideUp>
                      <div className="group rounded-2xl border border-slate-200/80 bg-white/80 p-5 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700 sm:p-6">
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
                              <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100 sm:text-xl">
                                {experience.position}
                              </h3>
                              <p className="mt-0.5 text-base font-medium text-blue-600 dark:text-blue-400">
                                {experience.company_name}
                              </p>
                              <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-slate-50 px-3 py-1 font-mono text-xs text-slate-600 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-400">
                                {isCurrent && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                )}
                                <span>{period}</span>
                              </div>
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
