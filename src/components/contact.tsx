import { USER } from "@/data"
import { ArrowRight, Mail } from "lucide-react"
import Image from "next/image"

export function Contact() {
  return (
    <section id="contact" className="dots relative flex flex-col items-center gap-4 px-4 py-14 text-center">
      <Image
        src={USER.avatar}
        alt=""
        width={96}
        height={96}
        className="ring-border ring-offset-background size-12 rounded-full ring-1 ring-offset-2"
      />
      <h2 className="text-primary max-w-md text-xl font-bold text-balance md:text-2xl">
        Open to internships and full-time roles in software and ML.
      </h2>
      <p className="text-muted-foreground max-w-md text-sm">
        Have a role, project, or idea in mind? My inbox is open.
      </p>
      <a
        href={`mailto:${USER.email}`}
        className="group bg-primary text-background inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
      >
        <Mail className="size-4" /> Say hello
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
      </a>
    </section>
  )
}
