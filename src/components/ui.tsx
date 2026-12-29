import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

type ButtonLinkProps = {
  href: string
  children: ReactNode
  icon?: LucideIcon
  variant?: "primary" | "outline"
  className?: string
}

export function ButtonLink({
  href,
  children,
  icon: Icon,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const look =
    variant === "primary"
      ? "bg-brand hover:bg-brand-hover"
      : "border border-white/40 hover:bg-white/10"
  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-6 font-ui font-semibold text-white transition-colors ${look} ${className}`}
    >
      {children}
      {Icon && <Icon aria-hidden className="size-5" />}
    </a>
  )
}

type SectionHeadingProps = { start: string; accent?: string; text?: string }

export function SectionHeading({ start, accent, text }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
      <h2 className="font-display text-3xl font-bold md:text-[2.5rem] md:leading-tight">
        {start} {accent && <span className="text-accent">{accent}</span>}
      </h2>
      {text && <p className="mt-4 text-white/80">{text}</p>}
    </div>
  )
}

export function Avatar({ name }: { name: string }) {
  const parts = name.split(" ")
  const initials = parts[0][0] + parts[parts.length - 1][0]
  return (
    <span
      aria-hidden
      className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-brand/25 font-display font-bold text-white"
    >
      {initials}
    </span>
  )
}
