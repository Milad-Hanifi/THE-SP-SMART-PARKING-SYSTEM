import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { About } from "@/components/About"
import { Features } from "@/components/Features"
import { Screenshots } from "@/components/Screenshots"
import { Technology } from "@/components/Technology"
import { HowItWorks } from "@/components/HowItWorks"
import { ProjectHighlights } from "@/components/ProjectHighlights"
import { Developer } from "@/components/Developer"
import { CTA } from "@/components/CTA"
import { Footer } from "@/components/Footer"

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Features />
        <Screenshots />
        <Technology />
        <HowItWorks />
        <ProjectHighlights />
        <Developer />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}