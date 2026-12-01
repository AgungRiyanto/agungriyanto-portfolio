"use client"
import React, { useEffect, useState } from "react"
import { Link } from "react-scroll/modules"
import { useTheme } from "next-themes"
import { RiMoonFill, RiSunLine } from "react-icons/ri"
import { IoMdMenu, IoMdClose } from "react-icons/io"

interface NavItem {
  label: string
  page: string
}

const NAV_ITEMS: Array<NavItem> = [
  {
    label: "Home",
    page: "home",
  },
  {
    label: "About",
    page: "about",
  },
  {
    label: "Experience",
    page: "work-experience",
  },
  {
    label: "Projects",
    page: "projects",
  },
]

export default function Navbar() {
  const { systemTheme, theme, setTheme } = useTheme()
  const currentTheme = theme === "system" ? systemTheme : theme
  const [navbar, setNavbar] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-slate-200/70 dark:border-zinc-800/70 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"
      >
        <div className="flex h-16 items-center justify-between">
          <Link
            to="home"
            smooth={true}
            duration={500}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-xs font-bold text-white shadow-sm group-hover:shadow-blue-500/25 transition-shadow">
              AR
            </span>
            <span className="text-base font-bold tracking-tight text-slate-900 dark:text-zinc-100">
              Agung Riyanto
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.page}
                to={item.page}
                activeClass="!text-blue-600 dark:!text-blue-400 bg-blue-50/80 dark:bg-blue-950/40"
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                className="cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/60 dark:hover:text-zinc-100"
              >
                {item.label}
              </Link>
            ))}

            <div className="ml-2 pl-2 border-l border-slate-200 dark:border-zinc-800">
              <button
                type="button"
                aria-label={
                  mounted && currentTheme === "dark"
                    ? "Switch to light mode"
                    : "Switch to dark mode"
                }
                onClick={() =>
                  setTheme(currentTheme === "dark" ? "light" : "dark")
                }
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white/80 text-slate-700 transition-colors hover:bg-slate-100 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {mounted ? (
                  currentTheme === "dark" ? (
                    <RiSunLine size={18} />
                  ) : (
                    <RiMoonFill size={17} />
                  )
                ) : (
                  <span className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              aria-label={
                mounted && currentTheme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              onClick={() =>
                setTheme(currentTheme === "dark" ? "light" : "dark")
              }
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/80 bg-white/80 text-slate-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
            >
              {mounted ? (
                currentTheme === "dark" ? (
                  <RiSunLine size={18} />
                ) : (
                  <RiMoonFill size={17} />
                )
              ) : (
                <span className="h-4 w-4" />
              )}
            </button>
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
          <div className="md:hidden pb-4 pt-2 border-t border-slate-200/70 dark:border-zinc-800/70 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md rounded-b-2xl">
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
