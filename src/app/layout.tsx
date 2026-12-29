import "./globals.css"
import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans, Raleway } from "next/font/google"
import type { ReactNode } from "react"
import { site } from "@/data/site"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" })
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" })

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} ${raleway.variable}`}>
      <body className="bg-ink font-sans text-white antialiased">{children}</body>
    </html>
  )
}
