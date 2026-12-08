import { TECH_STACK } from "@/data"
import { HeaderTitle } from "./header-title"
import { TechLogo } from "./tech-logo"

export function TechStack() {
  return (
    <section className="w-full">
      <HeaderTitle title="Tech Stack" />
      <div className="divide-edge divide-y">
        {TECH_STACK.map((g) => (
          <div key={g.group} className="grid grid-cols-1 sm:grid-cols-[180px_1fr]">
            <div className="border-edge text-muted-foreground flex items-center px-3 pt-3 font-mono text-xs sm:border-r sm:border-dashed sm:py-3">
              {g.group}
            </div>
            <ul className="flex flex-wrap gap-1.5 p-3">
              {g.items.map((item) => (
                <li
                  key={item}
                  title={item}
                  className="group/tech border-border bg-muted/40 hover:bg-muted text-foreground flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm transition-colors"
                >
                  <TechLogo name={item} className="size-5 transition-transform duration-200 group-hover/tech:scale-110" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
