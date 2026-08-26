import { CheckCircle2 } from "lucide-react"
import { Reveal } from "@/components/Reveal"

const capabilities = [
  "Parking discovery",
  "Interactive map",
  "GPS / location tracking",
  "Parking reservation",
  "Firebase authentication",
  "Bilingual interface",
  "Local notifications",
  "Mobile-first experience"
]

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Overview</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
              A Modern Smart Parking Solution
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-neutral-600">
              THE S&P Smart Parking System was developed as a modern mobile parking application
              focused on improving the parking experience through technology. The project integrates
              mapping, location services, authentication, and reservation workflows into a single
              intuitive interface.
            </p>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Designed as a mobile-first experience, the application supports bilingual usage,
              real-time location interaction, and a clean digital parking workflow.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6 shadow-sm sm:p-8">
              <h3 className="text-lg font-bold text-neutral-900">Core Capabilities</h3>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {capabilities.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-sm text-neutral-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}