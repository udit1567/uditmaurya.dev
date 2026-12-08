import { cn } from "@/lib/utils"

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="mx-auto h-full w-full max-w-5xl px-4">
      <div className={cn("border-edge h-full border-x", className)}>{children}</div>
    </div>
  )
}
