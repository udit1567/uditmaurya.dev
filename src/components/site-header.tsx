import { USER } from "@/data"
import { Container } from "./container"
import { ThemeSwitcher } from "./theme-switcher"

const NAV = [
  { name: "About", href: "#about" },
  { name: "Stack", href: "#tech-stack" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
]

export function SiteHeader() {
  return (
    <header className="border-edge bg-background/70 sticky top-0 z-50 h-12 w-full border-b backdrop-blur-sm">
      <Container>
        <nav className="flex h-full items-center justify-between px-2">
          <a href="#" className="text-primary font-bold tracking-tight sm:text-xl">
            {USER.name.toUpperCase()}
          </a>
          <div className="flex items-center gap-x-1 sm:gap-x-3">
            <ul className="hidden items-center gap-x-4 sm:flex">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-muted-foreground hover:text-primary text-sm underline-offset-4 transition-colors hover:underline"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
            <ThemeSwitcher />
          </div>
        </nav>
      </Container>
    </header>
  )
}
