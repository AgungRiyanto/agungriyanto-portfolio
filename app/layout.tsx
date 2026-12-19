"use client"
import "../styles/globals.css"
import { Plus_Jakarta_Sans, JetBrains_Mono } from "@next/font/google"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import BackToTop from "@/components/BackToTop"
import { ThemeProvider } from "next-themes"

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head />
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-cyan-500/20 selection:text-cyan-700 dark:bg-[#050816] dark:text-zinc-100 dark:selection:bg-cyan-500/30 dark:selection:text-cyan-200 font-sans">
        <ThemeProvider defaultTheme="system" enableSystem={true} attribute="class">
          <div className="relative min-h-screen flex flex-col overflow-x-clip">
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed -top-40 left-1/2 -z-10 h-[520px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-blue-500/15 via-cyan-400/15 to-violet-500/15 blur-3xl dark:from-blue-600/20 dark:via-cyan-500/15 dark:to-violet-600/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed top-[35%] -right-40 -z-10 h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-3xl dark:bg-cyan-500/10"
            />
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <BackToTop />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
