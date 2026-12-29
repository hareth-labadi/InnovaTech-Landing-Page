import Image from "next/image"
import { navLinks, site } from "@/data/site"

export function Footer() {
  return (
    <footer className="py-12">
      <div className="shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <p className="flex items-center gap-3 font-display text-lg font-bold">
          <Image src="/logo.png" alt="" width={32} height={40} className="h-8 w-auto" />
          {site.name}
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className="py-3 text-white/80 hover:text-white">
              {label}
            </a>
          ))}
          <a href={site.repo} className="py-3 text-white/80 hover:text-white">
            Source code
          </a>
        </nav>
      </div>
    </footer>
  )
}
