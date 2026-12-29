// All the text of the page lives here. Change this file to make the template yours.
import {
  Code2,
  Lightbulb,
  LineChart,
  PanelsTopLeft,
  PenTool,
  Smartphone,
  type LucideIcon,
} from "lucide-react"

export const site = {
  name: "InnovaTech",
  title: "InnovaTech: innovative tech solutions",
  description:
    "InnovaTech designs and builds websites, mobile apps and brands that help a business grow.",
  repo: "https://github.com/hareth-labadi/InnovaTech-Landing-Page",
}

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Help Center", href: "#faq" },
]

export const services: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Lightbulb,
    title: "Ideate",
    text: "Workshops that turn a rough idea into a clear plan and a first scope.",
  },
  {
    icon: Code2,
    title: "Web Development",
    text: "Fast, accessible websites and web apps, built to be easy to maintain.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    text: "iOS and Android apps from one codebase, from prototype to store release.",
  },
  {
    icon: PenTool,
    title: "Design",
    text: "Logos, colours and type that make a brand easy to recognise.",
  },
  {
    icon: PanelsTopLeft,
    title: "UI/UX Design",
    text: "Interfaces tested with real users before a line of code is written.",
  },
  {
    icon: LineChart,
    title: "Digital Marketing",
    text: "Campaigns and SEO with numbers you can follow every month.",
  },
]

export type PreviewKind = "landing" | "identity" | "mobile" | "dashboard"

export const projects: { kind: PreviewKind; title: string; text: string }[] = [
  {
    kind: "landing",
    title: "Landing Page",
    text: "One page with one goal: explain the offer and bring in the first call.",
  },
  {
    kind: "identity",
    title: "Visual Identity",
    text: "A logo, a palette and the rules to use them everywhere.",
  },
  {
    kind: "mobile",
    title: "Mobile App",
    text: "A simple app your customers can use with one hand.",
  },
  {
    kind: "dashboard",
    title: "Dashboard",
    text: "The numbers your team needs, on one clear screen.",
  },
]

// Sample names. Replace them with your real partners.
export const partners = ["Northwind", "Lumen", "Atlas", "Orbit", "Kite", "Harbor"]

export const steps = [
  { title: "Shape your vision", className: "bg-fuchsia-700" },
  { title: "Design and develop", className: "bg-orange-700" },
  { title: "Craft the experience", className: "bg-violet-600" },
  { title: "Grow your business", className: "bg-brand" },
]

// Sample people. Replace them with your real team.
export const members = [
  { name: "Maissa Said", role: "Web Designer" },
  { name: "Mehdi Ben", role: "Web Developer" },
  { name: "Ibtissem Nail", role: "Visual Designer" },
  { name: "Rayan S.", role: "Web Designer" },
]

// Sample quotes. Replace them with real ones before you publish.
export const testimonials = [
  {
    name: "Sample Client A",
    quote:
      "The setup was simple and the team helped us at every step. We now have a solid system that has improved our daily work.",
  },
  {
    name: "Sample Client B",
    quote:
      "I was unsure about bringing new tech into my business. The clear guide and quick support had us running in days.",
  },
  {
    name: "Sample Client C",
    quote:
      "I was new to this kind of technology, but the interface was friendly and the support made it easy to get started.",
  },
]

export const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "Strategy, web and mobile development, branding, UI/UX design and digital marketing. You can take one of them or the whole package.",
  },
  {
    question: "How can I get started with your services?",
    answer:
      "Send us a message with a few lines about your project. We reply with questions and a time for a free first call.",
  },
  {
    question: "Do you offer custom solutions?",
    answer: "Yes. Every project starts from your needs, then we agree on the scope together.",
  },
  {
    question: "Do you offer support after project completion?",
    answer: "Yes. We can keep the product updated, fix issues and add features after launch.",
  },
  {
    question: "What technology platforms do you work with?",
    answer: "Mostly Next.js, React, TypeScript and Tailwind CSS, and Framer for marketing sites.",
  },
]

export const contactEmail = "hello@example.com"
