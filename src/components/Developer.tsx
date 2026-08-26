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
            About the Developer
          </p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-neutral-900 sm:text-4xl">
            Project Developer
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 rounded-3xl border border-neutral-100 bg-neutral-50 p-8 shadow-sm sm:p-12">
            <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-8 sm:text-left">
              <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-black text-white shadow-md">
                {siteConfig.developer
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div>
                <h3 className="text-2xl font-black text-neutral-900">{siteConfig.developer}</h3>
                <p className="mt-1 text-sm font-medium text-primary">{siteConfig.role}</p>
                <p className="mt-4 text-base leading-relaxed text-neutral-600">
                  The S&P Smart Parking System demonstrates practical experience in mobile
                  development, API integration, database/backend services, cloud authentication,
                  mapping, GPS, and modern UI/UX design.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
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
          </div>
        </Reveal>
      </div>
    </section>
  )
}