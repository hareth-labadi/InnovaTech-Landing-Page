import { ArrowDownLeft } from "lucide-react"
import { faqs } from "@/data/site"
import { SectionHeading } from "./ui"

export function Faq() {
  return (
    <section id="faq" className="section shell">
      <SectionHeading start="Frequently Asked Questions" />
      <div className="mx-auto max-w-4xl border-b border-white/20">
        {faqs.map(({ question, answer }, index) => (
          <details key={question} open={index === 0} className="group border-t border-white/20">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
              {question}
              <ArrowDownLeft
                aria-hidden
                className="size-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="max-w-3xl pb-6 text-white/80">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
