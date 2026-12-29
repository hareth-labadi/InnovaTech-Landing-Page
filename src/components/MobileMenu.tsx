"use client"

import { Menu } from "lucide-react"
import { useRef } from "react"
import { navLinks } from "@/data/site"

const links = [...navLinks, { label: "Contact", href: "#contact" }]

export function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null)
  const close = () => menu.current?.removeAttribute("open")

  return (
    <details ref={menu} className="lg:hidden" onKeyDown={(event) => event.key === "Escape" && close()}>
      <summary
        aria-label="Menu"
        className="flex size-12 cursor-pointer list-none items-center justify-center rounded-xl border border-white/40 [&::-webkit-details-marker]:hidden"
      >
        <Menu aria-hidden className="size-5" />
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute inset-x-5 top-[5.5rem] flex flex-col rounded-2xl border border-white/15 bg-ink p-3 shadow-2xl"
      >
        {links.map(({ label, href }) => (
          <a key={href} href={href} onClick={close} className="rounded-lg px-4 py-3 font-ui hover:bg-white/10">
            {label}
          </a>
        ))}
      </nav>
    </details>
  )
}
