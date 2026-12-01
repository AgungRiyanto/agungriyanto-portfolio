"use client"
import React from "react"
import Image from "next/image"
import { Link } from "react-scroll/modules"
import { HiArrowDown, HiArrowRight } from "react-icons/hi"
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai"

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center pt-24 pb-12 md:pt-28"
    >
      <div className="flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between md:gap-12">
        <div className="flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1.5 text-xs font-medium text-blue-700 dark:border-blue-500/30 dark:bg-blue-950/40 dark:text-blue-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Software Engineer · Yogyakarta, Indonesia
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50 sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I&#39;m{" "}
            <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:via-cyan-400 dark:to-indigo-400">
              Agung
            </span>
            !
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-zinc-400 sm:text-lg md:text-xl mx-auto md:mx-0">
            I&#39;m a{" "}
            <span className="font-semibold text-slate-900 dark:text-zinc-200">
              Software Engineer
            </span>{" "}
            crafting intuitive, scalable mobile and web applications that make
            everyday life easier and more meaningful.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Link
              to="projects"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-blue-600/30 active:translate-y-0"
            >
              View Projects
              <HiArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              to="about"
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
            >
              About Me
            </Link>

            <div className="flex items-center gap-2 pl-1">
              <a
                href="https://github.com/AgungRiyanto"
                rel="noreferrer"
                target="_blank"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
              >
                <AiOutlineGithub size={21} />
              </a>
              <a
                href="https://www.linkedin.com/in/agung-riyanto/"
                rel="noreferrer"
                target="_blank"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-blue-400"
              >
                <AiOutlineLinkedin size={21} />
              </a>
            </div>
          </div>
        </div>

        <div className="relative flex-shrink-0">
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-full bg-gradient-to-tr from-blue-600/30 via-cyan-400/20 to-indigo-500/30 blur-2xl dark:from-blue-500/25 dark:to-indigo-500/25"
          />
          <div className="relative rounded-full bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-500 p-1 shadow-2xl">
            <div className="overflow-hidden rounded-full bg-white dark:bg-zinc-900">
              <Image
                src="/profile_picture.jpeg"
                alt="Agung Riyanto"
                width={300}
                height={300}
                priority
                className="h-52 w-52 object-cover sm:h-64 sm:w-64 md:h-72 md:w-72"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-14 flex justify-center">
        <Link
          to="about"
          spy={true}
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
