import { ArrowRight } from 'lucide-react'

export function CTA() {
  return (
    <section id="cta" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#c9a227]/20 bg-gradient-to-br from-[#171512] to-[#0b0b0c] px-8 py-16 sm:px-16 text-center">
          <div
            className="absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: 'radial-gradient(circle, #c9a227, transparent 70%)' }}
          />
          <p className="relative text-xs uppercase tracking-[0.2em] text-[#e8cd6f]">
            Ready when you are
          </p>
          <h2 className="relative mt-5 font-display text-4xl sm:text-5xl max-w-2xl mx-auto leading-tight">
            Let's build your next growth chapter.
          </h2>
          <p className="relative mt-5 text-white/60 max-w-xl mx-auto">
            Tell us about your goals and we'll come back with a tailored growth
            plan within 48 hours — no obligation.
          </p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@marqa.agency"
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-7 py-3.5 text-sm font-semibold text-[#0b0b0c] hover:bg-[#e8cd6f] transition-colors"
            >
              Book a strategy call
              <ArrowRight size={16} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/90 hover:border-white/40 transition-colors"
            >
              Explore services
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
