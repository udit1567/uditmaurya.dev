import { USER } from "@/data"
import { Container } from "./container"

export function SiteFooter() {
  return (
    <footer className="border-edge w-full border-y">
      <Container>
        <p className="text-muted-foreground px-4 py-4 text-center font-mono text-xs text-balance">
          © {new Date().getFullYear()} {USER.name}. Press <kbd className="border-border rounded border px-1">D</kbd> to
          switch day / night.
        </p>
      </Container>
    </footer>
  )
}
