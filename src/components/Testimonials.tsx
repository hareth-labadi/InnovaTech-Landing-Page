import { testimonials } from "@/data/site"
import { Avatar, SectionHeading } from "./ui"

export function Testimonials() {
  return (
    <section id="testimonials" className="section shell">
      <SectionHeading
        start="What"
        accent="Our Clients Say"
        text="Here are some quotes from some people who worked with us"
      />
      <ul className="panel grid gap-px lg:grid-cols-3">
        {testimonials.map(({ name, quote }) => (
          <li key={name} className="panel-cell">
            <figure className="flex h-full flex-col justify-between gap-8 p-6 sm:p-8">
              <blockquote className="text-white/90">{quote}</blockquote>
              <figcaption className="flex items-center gap-4 font-bold">
                <Avatar name={name} />
                {name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  )
}
