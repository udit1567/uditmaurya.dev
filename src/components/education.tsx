import { ACHIEVEMENTS, EDUCATION } from "@/data"
import { Award, GraduationCap } from "lucide-react"
import { Badge } from "./badge"
import { HeaderTitle } from "./header-title"

function Row({
  icon,
  title,
  subtitle,
  right,
  meta,
  href,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  right: string
  meta?: string
  href?: string
}) {
  const Title = href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
      {title}
    </a>
  ) : (
    title
  )
  return (
    <div className="border-edge flex items-stretch border-b last:border-b-0">
      <div className="text-muted-foreground mx-4 flex w-7 shrink-0 items-center justify-center">{icon}</div>
      <div className="border-edge flex flex-1 flex-col gap-1 border-l border-dashed p-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h3 className="text-primary/95 text-sm font-medium sm:text-base">{Title}</h3>
          <p className="text-muted-foreground text-sm">{subtitle}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
          <span className="text-muted-foreground font-mono text-xs">{right}</span>
          {meta && <Badge>{meta}</Badge>}
        </div>
      </div>
    </div>
  )
}

export function Education() {
  return (
    <section className="w-full">
      <HeaderTitle title="Education" />
      {EDUCATION.map((e) => (
        <Row
          key={e.school}
          icon={<GraduationCap className="size-5" />}
          title={e.school}
          subtitle={`${e.degree} · ${e.location}`}
          right={e.period}
          meta={e.score}
        />
      ))}
    </section>
  )
}

export function Achievements() {
  return (
    <section className="w-full">
      <HeaderTitle title="Achievements & Leadership" />
      {ACHIEVEMENTS.map((a) => (
        <Row
          key={a.title}
          icon={<Award className="size-5" />}
          title={a.title}
          subtitle={a.detail}
          right={a.period}
          meta={a.location}
          href={"href" in a ? a.href : undefined}
        />
      ))}
    </section>
  )
}
