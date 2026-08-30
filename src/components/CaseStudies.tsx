const stats = [
  { value: '240+', label: 'Campaigns launched' },
  { value: '3.4x', label: 'Average ROAS lift' },
  { value: '58%', label: 'Avg. reduction in CAC' },
  { value: '92%', label: 'Client retention rate' },
]

const cases = [
  {
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80',
    tag: 'E-commerce',
    title: 'Northwind Home',
    result: '+186% revenue in 6 months',
    description:
      'AI-driven creative testing and a full brand refresh turned a stagnant DTC line into a category leader.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    tag: 'FinTech',
    title: 'Halo Labs',
    result: '2.9x qualified pipeline',
    description:
      'Predictive audience modeling plus a repositioned brand narrative drove enterprise demand at half the CAC.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    tag: 'Consumer App',
    title: 'Kindred',
    result: '4.1x app installs',
    description:
      'A performance-first content engine, tuned weekly by our AI models, cut cost-per-install by 61%.',
  },
]

export function CaseStudies() {
  return (
    <section id="case-studies" className="relative py-28 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#e8cd6f]">Results</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">
            Work that moves the growth number.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 rounded-3xl border border-white/10 bg-white/[0.02] p-8 sm:p-10">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <p className="font-display text-3xl sm:text-4xl text-gradient-gold">
                {stat.value}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-white/55">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-8">
          {cases.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02] hover:border-[#c9a227]/30 transition-colors"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-[#0b0b0c]/80 border border-white/10 px-3 py-1 text-xs text-[#e8cd6f]">
                  {item.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-[#e8cd6f]">
                  {item.result}
                </p>
                <p className="mt-3 text-sm text-white/55 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
