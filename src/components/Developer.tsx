import { ExternalLink, Mail, Users } from "lucide-react"
import { siteConfig } from "@/config/site"
import { Reveal } from "@/components/Reveal"
import { buttonVariants } from "@/components/ui/button-variants"
import { cn } from "@/lib/utils"

export function Developer() {
  const links = [
    { label: "LinkedIn", href: siteConfig.linkedin, icon: Users },
    { label: "Project", href: siteConfig.project, icon: ExternalLink },
    { label: "Contact", href: siteConfig.contact, icon: Mail }
  ]

  return (
    <section id="developer" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            About the Developers
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            Project Developers
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-3xl border border-neutral-100 bg-neutral-50 p-8 shadow-sm sm:p-12">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-3xl font-black text-white shadow-md">
                M&L
              </div>
              <h3 className="mt-6 text-3xl font-black text-neutral-900">
                Milad Hanifi & Lemar Hanifi
              </h3>
              <p className="mt-2 text-base font-medium text-primary">
                Computer Engineering / Software Developer
              </p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600">
                The S&P Smart Parking System demonstrates practical experience in mobile
                development, API integration, database/backend services, cloud authentication,
                mapping, GPS, and modern UI/UX design.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }), "group")}
                  >
                    <link.icon className="h-4 w-4 text-primary transition-transform group-hover:scale-110" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}