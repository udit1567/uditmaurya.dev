"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useCallback, useEffect, useState } from "react"
import { flushSync } from "react-dom"

type VTDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> }
}

export function useThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const toggle = useCallback(
    (origin?: { x: number; y: number }) => {
      const next = resolvedTheme === "dark" ? "light" : "dark"
      const doc = document as VTDocument
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (!doc.startViewTransition || reduce) {
        setTheme(next)
        return
      }

      const x = origin?.x ?? window.innerWidth - 40
      const y = origin?.y ?? 24
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

      const t = doc.startViewTransition(() => {
        flushSync(() => setTheme(next))
      })
      t.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
          { duration: 500, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
        )
      })
    },
    [resolvedTheme, setTheme]
  )

  return { theme: resolvedTheme, toggle }
}

export function ThemeSwitcher() {
  const [mounted, setMounted] = useState(false)
  const { theme, toggle } = useThemeToggle()

  useEffect(() => setMounted(true), [])

  // Press "D" anywhere (outside inputs) to toggle day / night.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "d" || e.metaKey || e.ctrlKey || e.altKey) return
      const el = e.target as HTMLElement
      if (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName)) return
      toggle()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [toggle])

  // Theme is unknown during SSR; keep the label neutral until mounted to avoid a hydration mismatch.
  const label = !mounted
    ? "Toggle day / night theme"
    : theme === "dark"
      ? "Switch to day theme"
      : "Switch to night theme"

  return (
    <button
      type="button"
      aria-label={label}
      title={`${label} (D)`}
      onClick={(e) => toggle({ x: e.clientX, y: e.clientY })}
      className="hover:bg-accent text-foreground flex items-center justify-center rounded-md p-2 transition-colors"
    >
      {!mounted ? (
        <span className="size-5" />
      ) : theme === "dark" ? (
        <Sun className="size-5" />
      ) : (
        <Moon className="size-5" />
      )}
    </button>
  )
}
