import { screenshots } from "@/data/content"
import { Reveal } from "@/components/Reveal"
import { ImageWithFallback } from "@/components/ImageWithFallback"

export function Screenshots() {
  return (
    <section id="screenshots" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Screenshots</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            Inside the Application
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            A look at the key screens and user flows within THE S&P Smart Parking System.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {screenshots.map((shot, index) => (
            <Reveal key={shot.title} delay={index * 0.04}>
              <div className="group overflow-hidden rounded-2xl border border-neutral-100 bg-neutral-50 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <ImageWithFallback
                    src={shot.image}
                    alt={shot.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={shot.title}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4 pt-16">
                    <p className="text-sm font-semibold text-white">{shot.title}</p>
                    <p className="mt-1 text-xs text-white/80">{shot.description}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}