import { steps } from "@/data/content"
import { Reveal } from "@/components/Reveal"

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Workflow</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            How the System Works
          </h2>
          <p className="mt-4 text-lg text-neutral-600">
            A simple, intuitive flow from opening the app to reaching your parking destination.
          </p>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-neutral-200 lg:block" />
          <div className="grid gap-10 lg:grid-cols-5 lg:gap-6">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.08} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-lg">
                    <span className="text-sm font-bold">{step.number}</span>
                  </div>
                  <div className="mt-5 lg:mt-6">
                    <step.icon className="mx-auto h-6 w-6 text-primary" />
                    <h3 className="mt-3 text-base font-bold text-neutral-900">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">{step.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}