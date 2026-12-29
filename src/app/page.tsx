import { Contact } from "@/components/Contact"
import { Faq } from "@/components/Faq"
import { Footer } from "@/components/Footer"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Partners } from "@/components/Partners"
import { Process } from "@/components/Process"
import { Projects } from "@/components/Projects"
import { Services } from "@/components/Services"
import { Team } from "@/components/Team"
import { Testimonials } from "@/components/Testimonials"

export default function Page() {
  return (
    <div id="top" className="overflow-x-clip">
      <Header />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Partners />
        <Process />
        <Team />
        <Testimonials />
        <Contact />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
