import { ArrowUpRight, MessagesSquare } from "lucide-react"
import { contactEmail } from "@/data/site"
import { ButtonLink } from "./ui"

export function Contact() {
  return (
    <section id="contact" className="glow scroll-mt-6 border-y border-white/10 py-20">
      <div className="shell grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-display text-2xl font-medium">Have a Project in Mind?</p>
          <h2 className="mt-3 font-display text-4xl font-bold md:text-5xl">Start a New Project</h2>
          <ButtonLink href={`mailto:${contactEmail}`} icon={ArrowUpRight} className="mt-8">
            Quick Contact
          </ButtonLink>
        </div>
        <div className="rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand">
              <MessagesSquare aria-hidden className="size-6" />
            </span>
            <h3 className="font-display text-2xl font-bold">Free Consultation</h3>
          </div>
          <p className="mt-6 border-t border-white/15 pt-6 text-white/80">
            A first call to talk about your idea, your budget and your dates. You leave with a clear next step, even if
            you do not work with us.
          </p>
        </div>
      </div>
    </section>
  )
}
