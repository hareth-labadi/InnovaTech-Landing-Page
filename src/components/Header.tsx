import Image from "next/image"
import { navLinks, site } from "@/data/site"
import { MobileMenu } from "./MobileMenu"
import { ButtonLink } from "./ui"

export function Header() {
  return (
    <header className="relative z-20 border-b border-white/15">
      <div className="shell flex h-20 items-center justify-between gap-6">
        <a href="#top" className="flex min-h-11 min-w-11 items-center">
          <Image src="/logo.png" alt={`${site.name} home`} width={32} height={40} className="h-9 w-auto" priority />
        </a>

        <nav aria-label="Main" className="hidden gap-8 lg:flex">
          {navLinks.map(({ label, href }) => (
            <a key={href} href={href} className="py-3 font-ui text-white/80 transition-colors hover:text-white">
              {label}
            </a>
          ))}
        </nav>

        <ButtonLink href="#contact" className="hidden lg:inline-flex">
          Quick Contact
        </ButtonLink>

        <MobileMenu />
      </div>
    </header>
  )
}
