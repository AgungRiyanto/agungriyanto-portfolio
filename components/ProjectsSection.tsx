"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import SlideUp from "./SlideUp"
import SectionHeading from "./SectionHeading"
import { BsArrowUpRight } from "react-icons/bs"
import { AiOutlineGithub } from "react-icons/ai"
import { usePortfolioData } from "@/utils/usePortfolioData"
import { SITE } from "@/data/site"

const ProjectsSection = () => {
  const { data, loading } = usePortfolioData<Project>("projects")

  return (
    <section id="projects" className="py-20 md:py-28">
      <SectionHeading
        eyebrow="Selected Work"
        title="Projects"
        description="A selection of products I've designed, built and shipped across mobile and web."
      />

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
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_30px_-10px_rgba(34,211,238,0.3)] dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/40">
                  <Link
                    href={project.project_link || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-zinc-900"
                  >
                    <Image
                      src={project.project_image}
                      alt={project.project_name}
                      width={1000}
                      height={600}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050816]/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {project.project_name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-base">
                        {project.project_description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4 dark:border-white/10">
                      <Link
                        href={project.project_link || "#"}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-cyan-600 transition-colors hover:text-cyan-700 dark:text-cyan-400 dark:hover:text-cyan-300"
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

      {!loading && data.length === 0 && (
        <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500 dark:border-zinc-700 dark:text-zinc-400">
          Projects are being updated — check back soon.
        </p>
      )}

      <div className="mt-12 text-center">
        <a
          href={SITE.socials.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-700"
        >
          <AiOutlineGithub size={18} />
          More on GitHub
          <BsArrowUpRight size={12} />
        </a>
      </div>
    </section>
  )
}

export default ProjectsSection
