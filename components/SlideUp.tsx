"use client"

import React, { useEffect, useRef, useState, ReactNode } from "react"

interface Props {
  offset?: string
  children?: ReactNode
}

export default function SlideUp({ children, offset = "-60px 0px -60px 0px" }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: offset }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [offset])

  return (
    <div
      ref={ref}
      className={`relative ${isVisible ? "reveal-visible" : "reveal-hidden"}`}
    >
      {children}
    </div>
  )
}
