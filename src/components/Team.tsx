import { members } from "@/data/site"
import { Avatar, SectionHeading } from "./ui"

export function Team() {
  return (
    <section className="section shell">
      <SectionHeading start="Meet Our Members" />
      <ul className="panel grid gap-px sm:grid-cols-2 xl:grid-cols-4">
        {members.map(({ name, role }) => (
          <li key={name} className="panel-cell flex items-center gap-4 p-6">
            <Avatar name={name} />
            <div>
              <h3 className="font-bold">{name}</h3>
              <p className="text-white/70">{role}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
