"use client"
import React, { useEffect, useState } from "react"
import Image from "next/image"
import { Link } from "react-scroll/modules"
import { HiArrowDown, HiArrowRight, HiOutlineDownload } from "react-icons/hi"
import { AiOutlineGithub, AiOutlineLinkedin, AiOutlineMail } from "react-icons/ai"
import { SITE } from "@/data/site"

function RoleRotator({ roles }: { roles: string[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600)
    return () => clearInterval(id)
  }, [roles.length])

  return (
    <span className="relative inline-grid align-bottom" aria-live="polite">
      {roles.map((role, i) => (
        <span
          key={role}
          aria-hidden={i !== index}
          className={`col-start-1 row-start-1 font-semibold text-slate-900 transition-all duration-500 dark:text-zinc-100 ${
            i === index ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          {role}
        </span>
      ))}
    </span>
  )
}

const socialBtn =
  "flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700"

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center pt-24 pb-12 md:pt-28"
    >
      <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-white/70 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 shadow-sm backdrop-blur-md dark:border-cyan-400/25 dark:bg-white/[0.04] dark:text-cyan-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {SITE.role} · {SITE.location}
          </div>

          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I&#39;m{" "}
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-violet-600 bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-gradient dark:from-cyan-400 dark:via-blue-400 dark:to-violet-400">
              {SITE.shortName}
            </span>
            <span className="inline-block origin-[70%_70%] motion-safe:animate-wave">
              {" "}
              👋
            </span>
          </h1>

          <p className="mt-5 text-lg text-slate-600 dark:text-zinc-400 sm:text-xl md:text-2xl">
            <RoleRotator roles={SITE.roles} />
          </p>

          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-lg md:mx-0">
            Engineering intuitive, scalable mobile and web apps — pairing clean
            architecture with AI-assisted workflows to ship faster.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Link
              to="projects"
              smooth={true}
              offset={-80}
              duration={500}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5 hover:shadow-cyan-500/40 active:translate-y-0"
            >
              View Projects
              <HiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="contact"
              smooth={true}
              offset={-80}
              duration={500}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.08]"
            >
              Let&#39;s Talk
            </Link>

            {SITE.resumeUrl && (
              <a
                href={SITE.resumeUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/90 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200 dark:hover:border-cyan-400/40 dark:hover:bg-white/[0.08]"
              >
                <HiOutlineDownload size={16} />
                Download CV
              </a>
            )}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 md:justify-start">
            <span className="mr-1 text-xs font-medium uppercase tracking-wider text-slate-400 dark:text-zinc-500">
              Find me on
            </span>
            <a
              href={SITE.socials.github}
              rel="noreferrer"
              target="_blank"
              aria-label="GitHub"
              className={`${socialBtn} hover:text-slate-900 dark:hover:text-zinc-100`}
            >
              <AiOutlineGithub size={21} />
            </a>
            <a
              href={SITE.socials.linkedin}
              rel="noreferrer"
              target="_blank"
              aria-label="LinkedIn"
              className={`${socialBtn} hover:text-blue-600 dark:hover:text-blue-400`}
            >
              <AiOutlineLinkedin size={21} />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Email"
              className={`${socialBtn} hover:text-rose-500 dark:hover:text-rose-400`}
            >
              <AiOutlineMail size={21} />
            </a>
          </div>
        </div>

        <div className="relative flex-shrink-0">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/25 to-violet-500/30 blur-2xl dark:from-cyan-500/25 dark:via-blue-500/20 dark:to-violet-500/25"
          />
          <div className="relative rounded-full bg-gradient-to-tr from-blue-600 via-cyan-400 to-violet-500 p-[3px] shadow-2xl shadow-cyan-500/20">
            <div className="overflow-hidden rounded-full bg-white dark:bg-[#050816]">
              <Image
                src="/profile_picture.jpeg"
                alt={SITE.name}
                width={300}
                height={300}
                priority
                className="h-52 w-52 object-cover sm:h-64 sm:w-64 md:h-72 md:w-72"
              />
            </div>
          </div>

          <div className="absolute -bottom-2 -left-4 hidden rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-2.5 shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0b1120]/85 sm:block motion-safe:animate-float">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Focus
            </p>
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              Mobile & Web Apps
            </p>
          </div>
          <div className="absolute -right-4 top-6 hidden rounded-2xl border border-slate-200/80 bg-white/85 px-4 py-2.5 shadow-xl backdrop-blur-xl dark:border-white/15 dark:bg-[#0b1120]/85 sm:block motion-safe:animate-float [animation-delay:1.5s]">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              Based in
            </p>
            <p className="text-sm font-semibold text-slate-800 dark:text-white">
              🇮🇩 Yogyakarta
            </p>
          </div>
        </div>
      </div>

      <div className="mt-14 flex justify-center">
        <Link
          to="about"
          smooth={true}
          offset={-80}
          duration={500}
          aria-label="Scroll to About section"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-500 shadow-sm transition-colors hover:border-blue-300 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-blue-500/50 dark:hover:text-blue-400 motion-safe:animate-bounce"
        >
          <HiArrowDown size={20} />
        </Link>
      </div>
    </section>
  )
}

export default HeroSection
