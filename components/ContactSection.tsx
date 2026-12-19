"use client"
import React, { useState } from "react"
import { AiOutlineGithub, AiOutlineLinkedin } from "react-icons/ai"
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlineClock, HiOutlineClipboardCopy, HiCheck } from "react-icons/hi"
import { BsArrowUpRight } from "react-icons/bs"
import SectionHeading from "./SectionHeading"
import { SITE } from "@/data/site"

const ContactSection = () => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${SITE.email}`
    }
  }

  const channels = [
    {
      icon: AiOutlineLinkedin,
      label: "LinkedIn",
      value: "Connect professionally",
      href: SITE.socials.linkedin,
    },
    {
      icon: AiOutlineGithub,
      label: "GitHub",
      value: "See my code",
      href: SITE.socials.github,
    },
  ]

  return (
    <section id="contact" className="py-20 md:py-28">
      <SectionHeading
        eyebrow="Get In Touch"
        title="Let's Work Together"
        description="Have a project in mind, a role to fill, or just want to say hi? My inbox is always open — I'll get back to you as soon as I can."
      />

      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-slate-900 via-[#0b1536] to-[#1a1040] p-8 text-white shadow-2xl shadow-cyan-500/10 sm:p-12">
        <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/25 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />

        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:items-center">
          <div className="lg:col-span-3">
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              Got an idea? Let&#39;s build something great.
            </h3>
            <p className="mt-3 max-w-lg text-slate-300">
              Open to full-time roles, freelance projects and collaborations in mobile & web development.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE.email}?subject=${encodeURIComponent("Hello Agung!")}`}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5 hover:shadow-cyan-400/40"
              >
                <HiOutlineMail size={18} />
                Send me an email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/10"
              >
                {copied ? <HiCheck size={18} className="text-emerald-400" /> : <HiOutlineClipboardCopy size={18} />}
                {copied ? "Copied!" : "Copy email"}
              </button>
            </div>

            <dl className="mt-8 flex flex-col gap-3 font-mono text-xs text-slate-300 sm:flex-row sm:gap-6">
              <div className="flex items-center gap-2">
                <HiOutlineMail size={16} className="text-cyan-400" />
                <dt className="sr-only">Email</dt>
                <dd>{SITE.email}</dd>
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineLocationMarker size={16} className="text-cyan-400" />
                <dt className="sr-only">Location</dt>
                <dd>{SITE.location}</dd>
              </div>
              <div className="flex items-center gap-2">
                <HiOutlineClock size={16} className="text-cyan-400" />
                <dt className="sr-only">Timezone</dt>
                <dd>{SITE.timezone}</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-2">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/10"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-cyan-300">
                  <Icon size={22} />
                </span>
                <span className="flex-1">
                  <span className="block font-display font-semibold">{label}</span>
                  <span className="block text-sm text-slate-300">{value}</span>
                </span>
                <BsArrowUpRight className="text-cyan-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
