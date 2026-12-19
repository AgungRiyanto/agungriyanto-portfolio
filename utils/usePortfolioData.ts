"use client"
import { useEffect, useState } from "react"
import supabase from "@/utils/supabase"

type TableName = "experiences" | "projects"

const ORDER: Record<TableName, boolean> = {
  experiences: false,
  projects: false,
}

// Module-level cache so several sections can share one request per table.
const cache: Partial<Record<TableName, Promise<any[]>>> = {}

function fetchTable<T>(table: TableName): Promise<T[]> {
  if (!cache[table]) {
    cache[table] = (async () => {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("id", { ascending: ORDER[table] })
      if (error) {
        delete cache[table]
        return []
      }
      return data ?? []
    })()
  }
  return cache[table] as Promise<T[]>
}

export function usePortfolioData<T>(table: TableName) {
  const [data, setData] = useState<T[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchTable<T>(table)
      .then((rows) => {
        if (active) setData(rows)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [table])

  return { data, loading }
}

// Format a duration between two dates, e.g. "2 yrs 3 mos".
export function formatDuration(start: string, end?: string | null) {
  const s = new Date(start)
  const e = end ? new Date(end) : new Date()
  let months =
    (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth()) + 1
  if (months < 1) months = 1
  const years = Math.floor(months / 12)
  const rest = months % 12
  const parts: string[] = []
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`)
  if (rest) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`)
  return parts.join(" ")
}
