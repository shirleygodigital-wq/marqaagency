import { BrainCircuit, LineChart, PenTool, Rocket } from 'lucide-react'

const features = [
  {
    icon: BrainCircuit,
    title: 'AI Strategy & Insight',
    description:
      'Predictive modeling and audience intelligence uncover the growth levers worth pulling before you spend a dollar on media.',
  },
  {
    icon: PenTool,
    title: 'Brand & Creative',
    description:
      'Distinctive visual identity, messaging, and content systems that make every touchpoint feel unmistakably yours.',
  },
  {
    icon: LineChart,
    title: 'Performance Marketing',
    description:
      'Full-funnel media buying across paid social, search, and programmatic — optimized continuously by our AI models.',
  },
  {
    icon: Rocket,
    title: 'Growth Engineering',
    description:
      'Landing pages, funnels, and marketing automation built to convert, tested and iterated on in weekly sprints.',
  },
]

export function Features() {
  return (
    <section id="services" className="relative py-28 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#e8cd6f]">What we do</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">
            One agency, four disciplines,
            <br /> a single growth number.
          </h2>
          <p className="mt-5 text-white/60 leading-relaxed">
            We combine machine-driven insight with human craft so strategy, brand,
            and media never work in silos.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.02] p-7 hover:bg-white/[0.05] hover:border-[#c9a227]/30 transition-colors"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c9a227]/10 text-[#e8cd6f] group-hover:bg-[#c9a227]/20 transition-colors">
                <feature.icon size={22} />
              </div>
              <h3 className="mt-6 font-display text-xl">{feature.title}</h3>
              <p className="mt-3 text-sm text-white/55 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
