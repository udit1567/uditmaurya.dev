import { USER } from "@/data"
import { MapPin } from "lucide-react"
import Image from "next/image"
import { SOCIAL_ICONS } from "./icons"
import { WordLoop } from "./word-loop"

export function ProfileHeader() {
  return (
    <section className="relative flex min-h-[260px] justify-center sm:justify-between">
      <div aria-hidden className="dots absolute inset-x-0 top-0 h-[45%] sm:h-1/2" />

      <div className="z-10 mt-10 grid w-full grid-cols-1 gap-y-3 px-4 pb-6 sm:grid-cols-3">
        <div className="col-span-2 space-y-1">
          <div className="flex justify-center sm:justify-start">
            <Image
              src={USER.avatar}
              alt={`${USER.name}'s avatar`}
              width={240}
              height={240}
              priority
              className="ring-border ring-offset-background size-28 rounded-full ring-1 ring-offset-2 saturate-50 transition-[filter] duration-300 select-none hover:saturate-100"
            />
          </div>
          <div className="flex items-center justify-center gap-1 sm:mt-2 sm:justify-start">
            <h1 className="text-primary text-xl font-bold md:text-2xl">{USER.name}</h1>
            <svg viewBox="0 0 22 22" className="size-5" aria-label="Verified">
              <path
                fill="#1d9bf0"
                d="M20.4 11a3.6 3.6 0 0 0-2-3.06 3.6 3.6 0 0 0-.74-3.58 3.6 3.6 0 0 0-3.58-.74A3.6 3.6 0 0 0 11 1.6a3.6 3.6 0 0 0-3.06 2.02 3.6 3.6 0 0 0-3.58.74 3.6 3.6 0 0 0-.74 3.58A3.6 3.6 0 0 0 1.6 11a3.6 3.6 0 0 0 2.02 3.06 3.6 3.6 0 0 0 .73 3.58 3.6 3.6 0 0 0 3.59.74A3.6 3.6 0 0 0 11 20.4a3.6 3.6 0 0 0 3.06-2.02 3.6 3.6 0 0 0 3.58-.74 3.6 3.6 0 0 0 .74-3.58A3.6 3.6 0 0 0 20.4 11Zm-10.74 3.85-3.43-3.43 1.3-1.3 2.07 2.07 4.4-4.8 1.35 1.25-5.69 6.21Z"
              />
            </svg>
          </div>
          <h2 className="text-muted-foreground text-center text-sm sm:text-left md:text-base">
            {USER.role} <span className="hidden sm:inline">|</span>{" "}
            <span className="block sm:inline-block">
              <WordLoop texts={USER.taglines} />
            </span>
          </h2>
          <p className="text-muted-foreground flex items-center justify-center gap-1 text-xs sm:justify-start">
            <MapPin className="size-3.5" /> {USER.location}
          </p>
        </div>

        <div className="flex flex-col items-center gap-2 sm:items-end sm:justify-end">
          <div className="grid grid-cols-4 sm:gap-x-6">
            {USER.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.icon]
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="border-edge text-muted-foreground hover:text-primary flex items-center justify-center border-dashed px-4 transition-colors not-first:border-l sm:px-0 sm:not-first:pl-6"
                >
                  <Icon className="size-6" />
                </a>
              )
            })}
          </div>
          <a
            href={`mailto:${USER.email}`}
            className="text-primary font-mono text-xs underline-offset-4 hover:underline"
          >
            {USER.email}
          </a>
        </div>
      </div>
    </section>
  )
}
