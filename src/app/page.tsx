import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Container } from "@/components/container"
import { Achievements, Education } from "@/components/education"
import { Experience } from "@/components/experience"
import { ProfileHeader } from "@/components/profile-header"
import { Projects } from "@/components/projects"
import { ScrollBars } from "@/components/scroll-bars"
import { Separator } from "@/components/separator"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { TechStack } from "@/components/tech-stack"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main className="w-full overflow-x-hidden">
        <Container>
          <ProfileHeader />
          <Separator />
          <About />
          <Separator />
          <TechStack />
          <Separator />
          <Projects />
          <Separator />
          <Experience />
          <Separator />
          <Education />
          <Separator />
          <Achievements />
          <Separator />
          <Contact />
        </Container>
      </main>
      <SiteFooter />
      <ScrollBars />
    </>
  )
}
