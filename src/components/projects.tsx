"use client"

import { PROJECTS, type Project } from "@/data"
import { cn } from "@/lib/utils"
import { ArrowUpRight, ExternalLink } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { Badge } from "./badge"
import { HeaderTitle } from "./header-title"
import { GithubIcon } from "./icons"

const FILTERS = ["All", "SWE", "ML"] as const

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All")
  const shown = PROJECTS.filter((p) => filter === "All" || p.tags.includes(filter))

  return (
    <section className="w-full">
      <HeaderTitle title="Projects">
        <div role="tablist" aria-label="Filter projects" className="border-border mr-2 flex rounded-md border p-0.5">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-sm px-2.5 py-0.5 font-mono text-xs transition-colors",
                filter === f ? "bg-primary text-background" : "text-muted-foreground hover:text-primary"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </HeaderTitle>
      <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-2">
        {shown.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  return (
    <article className="group flex flex-col gap-2 p-3">
      <a
        href={project.live ?? project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="border-border block rounded-[10px] border p-1"
      >
        <div
          className={cn(
            "hatch bg-muted border-border relative aspect-video w-full overflow-hidden rounded-[6px] border select-none",
            "transition-all duration-300 [--pattern:transparent] group-hover:[--pattern:var(--border)]"
          )}
        >
          <span className="text-muted-foreground absolute top-2 left-2 text-xs font-medium transition-all duration-300 group-hover:left-1/2 group-hover:-translate-x-1/2">
            {project.category}
          </span>
          {project.image ? (
            <div className="bg-background absolute bottom-0 left-1/2 h-[78%] w-[80%] -translate-x-1/2 rounded-t-[6px] border border-b-0 p-[2px] pb-0 transition-all duration-300 group-hover:h-[72%]">
              <div className="relative h-full w-full overflow-hidden rounded-t-[4px]">
                <Image
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  fill
                  sizes="(min-width: 640px) 400px, 80vw"
                  className={cn("object-cover object-top", project.imageDark && "dark:hidden")}
                />
                {project.imageDark && (
                  <Image
                    src={project.imageDark}
                    alt={`${project.title} screenshot (dark)`}
                    fill
                    sizes="(min-width: 640px) 400px, 80vw"
                    className="hidden object-cover object-top dark:block"
                  />
                )}
              </div>
            </div>
          ) : (
          <div className="bg-background absolute bottom-0 left-1/2 flex h-[78%] w-[80%] -translate-x-1/2 flex-col justify-between rounded-t-[6px] border border-b-0 p-4 transition-all duration-300 group-hover:h-[72%]">
            <div className="flex gap-1.5" aria-hidden>
              <span className="size-2 rounded-full bg-red-400/80" />
              <span className="size-2 rounded-full bg-yellow-400/80" />
              <span className="size-2 rounded-full bg-green-400/80" />
            </div>
            <div>
              <p className="text-primary text-lg leading-tight font-bold sm:text-xl">{project.title}</p>
              {project.highlight && (
                <p className="text-muted-foreground mt-1 font-mono text-xs">{project.highlight}</p>
              )}
            </div>
            <div className="flex flex-wrap gap-1">
              {project.stack.slice(0, 3).map((s) => (
                <span key={s} className="bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-mono text-[10px]">
                  {s}
                </span>
              ))}
            </div>
          </div>
          )}
        </div>
      </a>

      <div className="flex flex-col gap-1 px-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-primary/95 text-sm font-medium sm:text-base">{project.title}</h3>
          <div className="flex gap-1">
            {project.tags.map((t) => (
              <Badge key={t} className="font-mono text-[10px]">
                {t}
              </Badge>
            ))}
          </div>
        </div>
        <p className="text-muted-foreground min-h-10 text-sm">{project.description}</p>

        {open && (
          <ul className="text-primary/90 mt-1 list-disc space-y-1 pl-5 text-sm">
            {project.points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between gap-1 py-1 select-none">
          <div className="flex gap-x-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="text-muted-foreground hover:text-foreground flex size-6 items-center justify-center"
            >
              <GithubIcon className="size-4" />
              <span className="sr-only">GitHub</span>
            </a>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                title="Live demo"
                className="text-muted-foreground hover:text-foreground flex size-6 items-center justify-center"
              >
                <ExternalLink className="size-4" />
                <span className="sr-only">Live demo</span>
              </a>
            )}
          </div>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="text-foreground flex items-center text-xs"
          >
            {open ? "Hide details" : "View details"}
            <ArrowUpRight
              className={cn("ml-1 size-3.5 transition-transform duration-300 sm:size-4", open ? "rotate-180" : "group-hover:rotate-45")}
            />
          </button>
        </div>
      </div>
    </article>
  )
}
