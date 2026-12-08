import { cn, slugify } from "@/lib/utils"

export function HeaderTitle({ title, className, children }: { title: string; className?: string; children?: React.ReactNode }) {
  return (
    <div className={cn("border-edge flex min-h-10 w-full items-center justify-between border-b", className)}>
      <h2 id={slugify(title)} className="text-primary/90 scroll-mt-16 p-2 text-xl font-bold md:text-2xl">
        {title}
      </h2>
      {children}
    </div>
  )
}
