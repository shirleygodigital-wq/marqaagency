import { Star } from 'lucide-react'

const testimonials = [
  {
    quote:
      'Marqa rebuilt our entire growth engine in under a quarter. The AI-driven media optimization alone paid for the engagement twice over.',
    name: 'Elena Marsh',
    role: 'CMO, Northwind Home',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'The team feels like an extension of ours — sharp strategists, faster creative turnaround, and reporting that actually informs decisions.',
    name: 'Daniel Osei',
    role: 'VP Growth, Halo Labs',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    quote:
      'We tried three agencies before Marqa. None combined brand craft and performance data this well. Our CAC dropped within the first month.',
    name: 'Priya Nair',
    role: 'Founder, Kindred',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#e8cd6f]">Client voices</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">
            Trusted by the teams behind the numbers.
          </h2>
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-7 flex flex-col"
            >
              <div className="flex gap-1 text-[#e8cd6f]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-5 text-white/75 leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="h-10 w-10 rounded-full object-cover ring-1 ring-white/10"
                />
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-white/50">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
