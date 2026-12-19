"use client"
import React, { useEffect, useState } from "react"
import { Link } from "react-scroll/modules"
import { useTheme } from "next-themes"
import { RiMoonFill, RiSunLine } from "react-icons/ri"
import { IoMdMenu, IoMdClose } from "react-icons/io"
import { NAV_ITEMS, SITE } from "@/data/site"

const LINKS = NAV_ITEMS.filter((item) => item.page !== "contact")

function ThemeToggle({ mounted, isDark, onToggle }: { mounted: boolean; isDark: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-label={mounted && isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={onToggle}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800"
    >
      {mounted ? isDark ? <RiSunLine size={18} /> : <RiMoonFill size={17} /> : <span className="h-4 w-4" />}
    </button>
  )
}

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"
  const [navbar, setNavbar] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const toggleTheme = () => setTheme(isDark ? "light" : "dark")

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || navbar
          ? "bg-white/80 dark:bg-[#050816]/80 backdrop-blur-xl border-b border-slate-200/70 dark:border-white/10 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-blue-600 via-cyan-400 to-violet-500"
        style={{ transform: `scaleX(${progress})` }}
      />
      <nav aria-label="Primary" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="home" smooth={true} duration={500} className="group flex cursor-pointer items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 via-cyan-500 to-violet-600 font-display text-xs font-bold text-white shadow-sm shadow-cyan-500/20 transition-shadow group-hover:shadow-cyan-500/40">
              {SITE.initials}
            </span>
            <span className="font-display text-base font-bold tracking-tight text-slate-900 dark:text-white">{SITE.name}</span>
          </Link>

          <div className="hidden lg:flex lg:items-center lg:gap-1">
            {LINKS.map((item) => (
              <Link
                key={item.page}
                to={item.page}
                activeClass="!text-blue-600 dark:!text-blue-400 bg-blue-50/80 dark:bg-blue-950/40"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100"
              >
                {item.label}
              </Link>
            ))}

            <div className="ml-2 flex items-center gap-2 border-l border-slate-200 pl-3 dark:border-zinc-800">
              <ThemeToggle mounted={mounted} isDark={isDark} onToggle={toggleTheme} />
              <Link
                to="contact"
                smooth={true}
                offset={-80}
                duration={500}
                className="cursor-pointer rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-cyan-500/20 transition-all hover:shadow-cyan-500/40"
              >
                Hire Me
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle mounted={mounted} isDark={isDark} onToggle={toggleTheme} />
            <button
              type="button"
              aria-label={navbar ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={navbar}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white/80 text-slate-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
              onClick={() => setNavbar(!navbar)}
            >
              {navbar ? <IoMdClose size={22} /> : <IoMdMenu size={22} />}
            </button>
          </div>
        </div>

        {navbar && (
          <div className="border-t border-slate-200/70 pb-4 pt-2 dark:border-zinc-800/70 lg:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.page}
                  to={item.page}
                  activeClass="!text-blue-600 dark:!text-blue-400 bg-blue-50 dark:bg-blue-950/40"
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  onClick={() => setNavbar(false)}
                  className="cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
