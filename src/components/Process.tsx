import { steps } from "@/data/site"

export function Process() {
  return (
    <section className="section shell">
      <div className="glow mx-auto max-w-5xl rounded-3xl border border-white/15 px-5 py-14 sm:px-12 md:py-20">
        <h2 className="text-center font-display text-3xl font-bold md:text-5xl">How Our Agency Works</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 md:gap-x-16 md:gap-y-8">
          {steps.map(({ title, className }, index) => (
            <li
              key={title}
              className={`flex items-center gap-4 rounded-full px-7 py-5 text-lg font-bold md:even:translate-y-8 ${className}`}
            >
              <span className="tabular-nums">{index + 1}</span>
              {title}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
