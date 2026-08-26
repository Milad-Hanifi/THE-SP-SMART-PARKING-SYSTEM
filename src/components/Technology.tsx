import { technologies } from "@/data/content"
import { Reveal } from "@/components/Reveal"
import { Card, CardContent } from "@/components/ui/card"

export function Technology() {
  return (
    <section id="technology" className="bg-neutral-50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Technology</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            Built With Modern Technology
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            A focused technology stack chosen to deliver a reliable, location-aware mobile parking
            experience.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {technologies.map((tech, index) => (
            <Reveal key={tech.name} delay={index * 0.03}>
              <div className="group h-full">
                <Card className="h-full border-neutral-100 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 hover:border-primary/30 hover:shadow-md">
                  <CardContent className="p-6">
                    <tech.icon className="h-8 w-8 text-primary" />
                    <h3 className="mt-4 font-bold text-neutral-900">{tech.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{tech.description}</p>
                  </CardContent>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}