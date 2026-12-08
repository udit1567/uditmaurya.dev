"use client"

import { cn } from "@/lib/utils"
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"

const BAR_COUNT = 61
const SPREAD = 8

// Ruler on the left edge that ripples as you scroll (desktop only).
export function ScrollBars() {
  const { scrollYProgress } = useScroll()
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 20 })
  const center = useTransform(smooth, [0, 1], [-SPREAD, BAR_COUNT + SPREAD])

  return (
    <div aria-hidden className="pointer-events-none fixed top-1/2 left-0 hidden -translate-y-1/2 xl:block">
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <Bar key={i} index={i} center={center} />
      ))}
    </div>
  )
}

function Bar({ index, center }: { index: number; center: MotionValue<number> }) {
  const long = index % 5 === 0
  const base = long ? 50 : 40
  const peak = (long ? 100 : 80) / base
  const scaleX = useTransform(center, (c) => {
    const d = Math.abs(index - c)
    return d >= SPREAD ? 1 : 1 + (peak - 1) * (1 - d / SPREAD)
  })
  return (
    <motion.div
      style={{ width: base, scaleX, transformOrigin: "left" }}
      className={cn("my-1.5 h-px will-change-transform", long ? "bg-neutral-400 dark:bg-neutral-500" : "bg-neutral-300 dark:bg-neutral-600")}
    />
  )
}
