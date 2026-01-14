"use client"

import { useEffect } from "react"
import { useImperiumColors } from "@/lib/use-imperium-colors"

export function ImperiumTheme() {
  const colors = useImperiumColors()

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty("--primary", colors.primary)
    root.style.setProperty("--secondary", colors.secondary)
    root.style.setProperty("--accent", colors.accent)
    root.style.setProperty("--background", colors.background)
  }, [colors])

  return null
}
