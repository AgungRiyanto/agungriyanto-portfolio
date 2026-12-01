"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import SlideUp from "./SlideUp"
import { BsArrowUpRight } from "react-icons/bs"
import supabase from "@/utils/supabase"

const ProjectsSection = () => {
  const [data, setData] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getData()
  }, [])

  async function getData() {
    try {
      const { data: projects } = await supabase
        .from("projects")
        .select("*")
        .order("id", { ascending: false })

      if (projects) {
        setData(projects)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="projects" className="py-20 md:py-28">
      <div className="mb-14 text-center">
        <span className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Selected Work
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-zinc-50 sm:text-4xl">
          Projects
        </h2>
        <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {loading
          ? Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-80 animate-pulse rounded-2xl border border-slate-200/80 bg-white/70 dark:border-zinc-800/80 dark:bg-zinc-900/50"
              />
            ))
          : data.map((project, idx) => (
              <SlideUp key={idx}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl dark:border-zinc-800/80 dark:bg-zinc-900/60 dark:hover:border-zinc-700">
                  <Link
                    href={project.project_link || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-zinc-800"
                  >
                    <Image
                      src={project.project_image}
                      alt={project.project_name}
                      width={1000}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
                        {project.project_name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
                        {project.project_description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-zinc-800/80">
                      <Link
                        href={project.project_link || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                      >
                        <span>View Project</span>
                        <BsArrowUpRight
                          size={14}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </SlideUp>
            ))}
      </div>
    </section>
  )
}

export default ProjectsSection
