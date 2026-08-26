import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { siteConfig } from "@/config/site"

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 py-20 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(193,18,31,0.18),transparent_70%)]" />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <Reveal>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Explore the Future of Smarter Parking
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">
            Discover how {siteConfig.name} combines mobile technology, location intelligence, and a
            user-focused experience to simplify parking.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#screenshots"
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "group")}
            >
              Explore the Project
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={siteConfig.contact}
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              )}
            >
              Contact the Developer
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}