"use client"
import React, { useEffect, useState } from "react"
import { animateScroll } from "react-scroll"
import { HiArrowUp } from "react-icons/hi"

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => animateScroll.scrollToTop({ duration: 500 })}
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 ${
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <HiArrowUp size={20} />
    </button>
  )
}
