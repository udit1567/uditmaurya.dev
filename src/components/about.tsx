import { HeaderTitle } from "./header-title"

const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary font-medium underline underline-offset-4">
    {children}
  </a>
)

export function About() {
  return (
    <section className="w-full">
      <HeaderTitle title="About" />
      <div className="text-primary/90 space-y-2 p-3 text-base leading-relaxed">
        <p>
          I&apos;m Udit, a Software Engineering Intern at <A href="https://copperpilot.ai">CopperPilot</A>, where I build
          benchmarking and evaluation systems for AI agents working on PCB design.
        </p>
        <p>
          I&apos;m studying Data Science at <A href="https://study.iitm.ac.in/ds/">IIT Madras</A> and Electronics &amp;
          Communication Engineering (IoT) at MMMUT Gorakhpur. I like working where software, machine learning and hardware
          meet: full-stack apps, deep learning models that cope with messy real-world data, and IoT systems that stream
          live from ESP32 boards.
        </p>
        <p>
          Outside of that, I run <A href="https://instagram.com/circuit_forge">circuit_forge</A>, a 23k+ community around
          AI-powered hardware and robotics.
        </p>
      </div>
    </section>
  )
}
