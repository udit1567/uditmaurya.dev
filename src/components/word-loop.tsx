"use client"

import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"

export function WordLoop({ texts, interval = 3.5 }: { texts: readonly string[]; interval?: number }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % texts.length), interval * 1000)
    return () => clearInterval(id)
  }, [texts.length, interval])

  const words = texts[i].split(" ")

  return (
    <span className="relative inline-flex whitespace-nowrap">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={i} className="inline-flex whitespace-nowrap">
          {words.map((w, j) => (
            <motion.span
              key={j}
              className="mr-[0.25em] inline-block"
              initial={{ y: 12, opacity: 0, filter: "blur(4px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: -12, opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.35, delay: j * 0.05, ease: "easeOut" }}
            >
              {w}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
