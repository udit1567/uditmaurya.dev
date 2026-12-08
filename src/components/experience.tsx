"use client"

import { EXPERIENCE, type Experience as Exp } from "@/data"
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useState } from "react"
import { Badge } from "./badge"
import { HeaderTitle } from "./header-title"

export function Experience() {
  return (
    <section className="w-full">
      <HeaderTitle title="Experience" />
      <div className="grid w-full">
        {EXPERIENCE.map((e) => (
          <ExperienceItem key={e.company + e.title} item={e} />
        ))}
      </div>
    </section>
  )
}

function ExperienceItem({ item }: { item: Exp }) {
  const [open, setOpen] = useState(!!item.defaultOpen)
  const initials = item.company.replace(/[^A-Z]/g, "").slice(0, 2) || item.company[0]

  return (
    <div className="border-edge w-full border-b last:border-b-0">
      <div className="flex items-center">
        <div className="bg-muted text-muted-foreground mx-4 flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold">
          {initials}
        </div>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="border-edge flex flex-1 items-center gap-4 border-l border-dashed p-2 text-left"
        >
          <div className="flex-1">
            <h3 className="text-primary/95 mb-1 text-sm font-medium sm:text-base">{item.title}</h3>
            <div className="flex flex-wrap items-center gap-2">
              <span className="border-edge pr-2 sm:border-r">
                <Badge>{item.company}</Badge>
              </span>
              <Badge>{item.type}</Badge>
              <span className="border-edge text-muted-foreground border-l pl-2 text-xs">
                {item.from} – {item.to ?? <span className="font-medium">Present</span>}
              </span>
              <span className="text-muted-foreground hidden text-xs md:inline">· {item.location}</span>
            </div>
          </div>
          <span className="text-muted-foreground shrink-0" aria-hidden>
            {open ? <ChevronsDownUp className="size-4" /> : <ChevronsUpDown className="size-4" />}
          </span>
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-edge space-y-4 border-t border-dashed p-4">
              <ul className="flex list-disc flex-col gap-1.5 pl-5">
                {item.points.map((p, i) => (
                  <li key={i} className="text-muted-foreground">
                    <p className="text-primary text-sm">{p}</p>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap gap-1.5">
                {item.skills.map((s) => (
                  <li key={s}>
                    <Badge>{s}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
