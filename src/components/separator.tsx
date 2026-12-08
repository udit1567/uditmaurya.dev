import { cn } from "@/lib/utils"

export function Separator({ className }: { className?: string }) {
  return <div aria-hidden className={cn("hatch border-edge h-8 w-full border-y", className)} />
}
