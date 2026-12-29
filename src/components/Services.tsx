import { services } from "@/data/site"
import { SectionHeading } from "./ui"

export function Services() {
  return (
    <section id="services" className="section shell">
      <SectionHeading
        start="What"
        accent="We Offer"
        text="The various services we provide to make your business more powerful"
      />
      <ul className="panel grid gap-px sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ icon: Icon, title, text }) => (
          <li key={title} className="panel-cell px-6 py-10 text-center">
            <Icon aria-hidden strokeWidth={1.5} className="mx-auto size-11 drop-shadow-[0_0_14px_#1054f3]" />
            <h3 className="mt-6 text-xl font-bold">{title}</h3>
            <p className="mx-auto mt-3 max-w-xs text-white/80">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
