import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { ButtonLink } from "./ui"

export function Hero() {
  return (
    <section className="relative py-24 text-center md:py-32 2xl:py-44">
      <Image
        src="/background.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover [mask-image:linear-gradient(#000_60%,transparent)]"
      />
      <div className="shell relative">
        <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl lg:leading-[1.5] 2xl:text-7xl 2xl:leading-[1.5]">
          Innovative Tech Solutions to Elevate Your Business and{" "}
          <span className="inline-block rotate-2 bg-brand px-4 leading-[1.4]">Drive the Future</span>
        </h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg text-white/90">
          We design and build websites, apps and brands for companies that want to grow, from the first idea to launch
          day and after.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <ButtonLink href="#contact" icon={ArrowUpRight}>
            Quick Contact
          </ButtonLink>
          <ButtonLink href="#services" icon={ArrowDownRight} variant="outline">
            Learn More
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
