"use client"
import React from "react"
import { Link } from "react-scroll/modules"
import { AiOutlineGithub, AiOutlineLinkedin, AiOutlineMail } from "react-icons/ai"
import { HiArrowUp } from "react-icons/hi"
import { NAV_ITEMS, SITE } from "@/data/site"

const iconBtn =
  "flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200/80 bg-white/50 backdrop-blur-xl dark:border-white/10 dark:bg-[#050816]/80">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-cyan-500 to-violet-600 font-display text-xs font-bold text-white">
                {SITE.initials}
              </span>
              <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">{SITE.name}</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-zinc-400">
              {SITE.role} building intuitive mobile & web experiences from {SITE.location}.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-100">Navigation</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.page}>
                  <Link
                    to={item.page}
                    smooth={true}
                    offset={-80}
                    duration={500}
                    className="cursor-pointer text-sm text-slate-500 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-zinc-100">Get in touch</h3>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 block text-sm text-slate-500 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400"
            >
              {SITE.email}
            </a>
            <div className="mt-4 flex items-center gap-2">
              <a href={SITE.socials.github} rel="noreferrer" target="_blank" aria-label="GitHub Profile" className={`${iconBtn} hover:text-slate-900 dark:hover:text-zinc-100`}>
                <AiOutlineGithub size={20} />
              </a>
              <a href={SITE.socials.linkedin} rel="noreferrer" target="_blank" aria-label="LinkedIn Profile" className={`${iconBtn} hover:text-blue-600 dark:hover:text-blue-400`}>
                <AiOutlineLinkedin size={20} />
              </a>
              <a href={`mailto:${SITE.email}`} aria-label="Send Email" className={`${iconBtn} hover:text-rose-500 dark:hover:text-rose-400`}>
                <AiOutlineMail size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-6 dark:border-zinc-800/80 sm:flex-row">
          <p className="text-sm text-slate-500 dark:text-zinc-400">
            © {currentYear} {SITE.name}. Crafted with Next.js & Tailwind CSS.
          </p>
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400"
          >
            Back to top
            <HiArrowUp className="transition-transform group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
