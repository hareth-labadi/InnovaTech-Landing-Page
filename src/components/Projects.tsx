import { projects } from "@/data/site"
import { ProjectPreview } from "./ProjectPreview"
import { SectionHeading } from "./ui"

export function Projects() {
  return (
    <section id="projects" className="section shell">
      <SectionHeading
        start="What"
        accent="You Will Get"
        text="Expert solutions that empower your business to succeed"
      />
      <ul className="panel grid gap-px md:grid-cols-2">
        {projects.map(({ kind, title, text }) => (
          <li key={title} className="panel-cell flex flex-col p-5 sm:p-8">
            <h3 className="font-display text-xl font-bold">{title}</h3>
            <p className="mb-6 mt-2 grow text-white/80">{text}</p>
            <ProjectPreview kind={kind} />
          </li>
        ))}
      </ul>
    </section>
  )
}
