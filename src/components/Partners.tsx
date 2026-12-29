import { partners } from "@/data/site"

export function Partners() {
  return (
    <section className="glow border-y border-white/10 py-14 text-center">
      <div className="shell">
        <h2 className="font-display text-xl font-bold">Have collaborated with</h2>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-12 gap-y-5 font-ui text-2xl font-semibold text-white/80">
          {partners.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
