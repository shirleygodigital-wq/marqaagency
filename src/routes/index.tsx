import { createFileRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { CaseStudies } from '@/components/CaseStudies'
import { Testimonials } from '@/components/Testimonials'
import { Team } from '@/components/Team'
import { CTA } from '@/components/CTA'
import { Footer } from '@/components/Footer'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="min-h-screen bg-[#0b0b0c]">
      <Header />
      <main>
        <Hero />
        <Features />
        <CaseStudies />
        <Testimonials />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
