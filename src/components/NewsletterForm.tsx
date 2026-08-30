import { useState } from 'react'

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

export function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'newsletter', email }),
      })
      setStatus('done')
    } catch {
      setStatus('idle')
    }
  }

  if (status === 'done') {
    return (
      <p className="text-sm text-[#e8cd6f]">
        You're on the list — watch your inbox for growth insights.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input type="hidden" name="form-name" value="newsletter" />
      <input
        type="email"
        name="email"
        required
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#c9a227]/50"
      />
      <button
        type="submit"
        disabled={status === 'submitting'}
        className="rounded-full bg-[#c9a227] px-6 py-3 text-sm font-semibold text-[#0b0b0c] hover:bg-[#e8cd6f] transition-colors disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Subscribe'}
      </button>
    </form>
  )
}
