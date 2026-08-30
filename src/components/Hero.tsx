import { ArrowRight, Sparkles } from 'lucide-react'

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-28 lg:pt-48 lg:pb-36">
      <div className="grain absolute inset-0" />
      <div
        className="absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #c9a227, transparent 70%)' }}
      />
      <div
        className="absolute top-1/2 -left-40 h-[28rem] w-[28rem] rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #e8cd6f, transparent 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9a227]/30 bg-[#c9a227]/10 px-4 py-1.5 text-xs font-medium tracking-wide text-[#e8cd6f] mb-8">
            <Sparkles size={14} />
            AI-Powered Growth Agency
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.2rem] leading-[1.05] tracking-tight">
            Intelligence meets
            <br />
            <span className="text-gradient-gold">brand.</span>
          </h1>

          <p className="mt-7 text-lg text-white/60 leading-relaxed max-w-xl">
            Marqa pairs AI-driven strategy with world-class creative craft to help
            ambitious companies grow faster — from positioning and content to
            performance media, all under one roof.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#cta"
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a227] px-7 py-3.5 text-sm font-semibold text-[#0b0b0c] hover:bg-[#e8cd6f] transition-colors"
            >
              Book a strategy call
              <ArrowRight size={16} />
            </a>
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white/90 hover:border-white/40 transition-colors"
            >
              See our work
            </a>
          </div>

          <div className="mt-16 flex items-center gap-10 text-white/40">
            <p className="text-xs uppercase tracking-[0.2em]">Trusted by growth teams at</p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-10 gap-y-3 text-white/50 font-display text-lg">
            <span>Northwind</span>
            <span>Verdant</span>
            <span>Halo Labs</span>
            <span>Kindred</span>
            <span>Fjord &amp; Co.</span>
          </div>
        </div>

        <div className="relative">
          <div className="relative rounded-[2rem] overflow-hidden ring-1 ring-white/10 aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80"
              alt="Marqa strategy team collaborating"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-8 -left-8 w-56 rounded-2xl border border-white/10 bg-[#131314]/95 backdrop-blur p-5 shadow-2xl">
            <p className="text-3xl font-display text-gradient-gold">3.4x</p>
            <p className="mt-1 text-xs text-white/60 leading-relaxed">
              Average ROAS lift across active client campaigns
            </p>
          </div>

          <div className="absolute -top-6 -right-6 rounded-2xl border border-white/10 bg-[#131314]/95 backdrop-blur px-5 py-4 shadow-2xl">
            <p className="text-xs text-white/50">Campaigns launched</p>
            <p className="text-2xl font-display text-white">240+</p>
          </div>
        </div>
      </div>
    </section>
  )
}
