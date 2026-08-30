import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#case-studies' },
  { label: 'Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/10 bg-[#0b0b0c]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-between h-20">
        <a href="#top" className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Marqa"
            className="h-11 w-11 rounded-full object-cover ring-1 ring-[#c9a227]/40"
          />
          <span className="font-display text-xl tracking-wide">
            MARQA
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#cta"
          className="hidden md:inline-flex items-center rounded-full bg-[#c9a227] px-5 py-2.5 text-sm font-semibold text-[#0b0b0c] hover:bg-[#e8cd6f] transition-colors"
        >
          Start a project
        </a>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#0b0b0c] px-6 py-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-white/80 text-base"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setOpen(false)}
            className="inline-flex justify-center rounded-full bg-[#c9a227] px-5 py-3 text-sm font-semibold text-[#0b0b0c]"
          >
            Start a project
          </a>
        </div>
      )}
    </header>
  )
}
