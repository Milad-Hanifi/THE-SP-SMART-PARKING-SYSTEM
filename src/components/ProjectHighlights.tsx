import { highlights } from "@/data/content"
import { Reveal } from "@/components/Reveal"
import { Card, CardContent } from "@/components/ui/card"

export function ProjectHighlights() {
  return (
    <section id="highlights" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Highlights</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            Project Highlights
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            Key characteristics that define THE S&P Smart Parking System.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.05}>
              <Card className="h-full border-neutral-100 bg-white shadow-sm transition-colors hover:border-primary/30 hover:shadow-md">
                <CardContent className="flex items-center gap-4 p-6">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-bold text-neutral-900">{item.label}</p>
                    <p className="text-sm text-neutral-500">{item.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}