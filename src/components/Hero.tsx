import { motion } from "framer-motion"
import { ArrowRight, ChevronDown, Car } from "lucide-react"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button-variants"
import { ImageWithFallback } from "@/components/ImageWithFallback"
import { siteConfig } from "@/config/site"

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white pb-20 pt-16 sm:pt-24 lg:pb-28 lg:pt-28"
    >
      <div className="bg-grid absolute inset-0 opacity-50" />
      <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Car className="mr-2 h-4 w-4" />
            {siteConfig.name}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="mt-8 text-4xl font-black tracking-tight text-neutral-900 sm:text-6xl lg:text-7xl"
        >
          {siteConfig.heroTitle}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600"
        >
          {siteConfig.heroSubtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#screenshots"
            className={cn(buttonVariants({ variant: "default", size: "lg" }), "group")}
          >
            Explore the System
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#features"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
          >
            View Features
            <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-primary/10 via-transparent to-primary/10 blur-2xl" />
          <div className="relative rounded-[2.5rem] border border-neutral-200 bg-white p-3 shadow-2xl sm:p-4">
            <div className="overflow-hidden rounded-[2rem] bg-neutral-100">
              <ImageWithFallback
                src="/images/hero-app.png"
                alt="THE S&P Smart Parking System application screenshot"
                className="h-[320px] w-full object-cover sm:h-[480px] lg:h-[560px]"
                fallbackLabel="Hero Application Screenshot"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}