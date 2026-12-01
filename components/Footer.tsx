import React from "react"
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200/80 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-950/50 backdrop-blur-sm">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-zinc-400">
          <span>© {currentYear} Agung Riyanto.</span>
          <span className="hidden sm:inline text-slate-300 dark:text-zinc-700">·</span>
          <span className="hidden sm:inline">Crafted with Next.js & Tailwind CSS</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/AgungRiyanto"
            rel="noreferrer"
            target="_blank"
            aria-label="GitHub Profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
          >
            <AiOutlineGithub size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/agung-riyanto/"
            rel="noreferrer"
            target="_blank"
            aria-label="LinkedIn Profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-600 transition-all hover:-translate-y-0.5 hover:border-slate-300 hover:text-blue-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-blue-400"
          >
            <AiOutlineLinkedin size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
