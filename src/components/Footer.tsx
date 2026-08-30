import { NewsletterForm } from './NewsletterForm'

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] gap-12">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Marqa"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-[#c9a227]/40"
              />
              <span className="font-display text-xl">MARQA</span>
            </div>
            <p className="mt-4 text-sm text-white/50 leading-relaxed max-w-xs">
              An AI-powered growth agency blending strategy, brand, and
              performance media for ambitious companies.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Company</p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#case-studies" className="hover:text-white">Work</a></li>
              <li><a href="#team" className="hover:text-white">Team</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-white/60">
              <li><a href="mailto:hello@marqa.agency" className="hover:text-white">hello@marqa.agency</a></li>
              <li>+1 (415) 555-0148</li>
              <li>San Francisco, CA</li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">
              Growth insights, monthly
            </p>
            <p className="mt-4 text-sm text-white/60">
              Frameworks and case studies from our team — no spam, ever.
            </p>
            <div className="mt-4">
              <NewsletterForm />
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Marqa Agency. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/70">Privacy</a>
            <a href="#" className="hover:text-white/70">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
