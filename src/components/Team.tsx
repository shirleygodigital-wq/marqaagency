const team = [
  {
    name: 'Sofia Reyes',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Marcus Chen',
    role: 'Head of AI Strategy',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Amara Johnson',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Leo Fischer',
    role: 'Head of Performance Media',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80',
  },
]

export function Team() {
  return (
    <section id="team" className="relative py-28 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#e8cd6f]">Our people</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl leading-tight">
            Strategists, creatives, and engineers.
          </h2>
          <p className="mt-5 text-white/60 leading-relaxed">
            A small, senior team — no account layers, no hand-offs. You work
            directly with the people doing the work.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-white/10">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0c] via-transparent to-transparent" />
              </div>
              <h3 className="mt-4 font-display text-lg">{member.name}</h3>
              <p className="text-sm text-white/50">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
