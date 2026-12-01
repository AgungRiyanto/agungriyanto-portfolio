"use client"
import "../styles/globals.css"
import { Plus_Jakarta_Sans, JetBrains_Mono } from "@next/font/google"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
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
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-blue-500/20 selection:text-blue-700 dark:bg-zinc-950 dark:text-zinc-100 dark:selection:bg-blue-500/30 dark:selection:text-blue-200 font-sans">
        <ThemeProvider enableSystem={true} attribute="class">
          <div className="relative min-h-screen flex flex-col">
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern opacity-70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[500px] bg-gradient-to-b from-blue-50/80 via-transparent to-transparent dark:from-blue-950/20"
            />
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
