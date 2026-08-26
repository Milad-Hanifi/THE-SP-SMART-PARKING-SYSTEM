import { siteConfig } from "@/config/site"

export function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-900 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-sm font-black uppercase tracking-widest text-white">
              {siteConfig.name}
            </p>
            <p className="mt-2 text-sm text-neutral-400">{siteConfig.footerDescription}</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-neutral-400 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="mt-8 border-t border-neutral-800 pt-6 text-center text-xs text-neutral-500">
          © 2026 {siteConfig.name}. Developed by {siteConfig.developer}.
        </div>
      </div>
    </footer>
  )
}