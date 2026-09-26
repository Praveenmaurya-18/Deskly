import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Wrench, LifeBuoy, ArrowUpRight } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'
import { Button, Card, Input, Textarea } from '../../components/ui'
import ThemeToggle from '../../components/ThemeToggle'

const services = [
  {
    icon: Search,
    title: 'Websites that get found',
    detail:
      'A clean, fast site for your business — built so people searching nearby can actually find you.',
  },
  {
    icon: Wrench,
    title: 'Tools for how you work',
    detail:
      'Client tracking, payments, receipts — small custom tools that remove the busywork.',
  },
  {
    icon: LifeBuoy,
    title: 'Ongoing support',
    detail:
      "Something breaks or needs changing later, you reach out — it's still your project.",
  },
]

function HeroMark() {
  // An abstract stack of "record cards" — nods to the client/receipt tracking the product is built around.
  return (
    <svg
      viewBox="0 0 360 320"
      className="w-full max-w-sm mx-auto"
      aria-hidden="true"
    >
      <rect x="40" y="150" width="230" height="130" rx="14" fill="var(--color-surface-alt)" stroke="var(--color-border)" />
      <rect x="70" y="90" width="230" height="130" rx="14" fill="var(--color-surface)" stroke="var(--color-border)" />
      <rect x="90" y="112" width="130" height="10" rx="5" fill="var(--color-primary-soft)" />
      <rect x="90" y="134" width="90" height="8" rx="4" fill="var(--color-border)" />
      <rect x="90" y="150" width="110" height="8" rx="4" fill="var(--color-border)" />
      <circle cx="255" cy="130" r="18" fill="var(--color-accent-soft)" />
      <path d="M247 130l5 5 10-10" stroke="var(--color-accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="20" y="40" width="180" height="90" rx="14" fill="var(--color-primary)" />
      <rect x="44" y="64" width="90" height="9" rx="4.5" fill="rgba(255,255,255,0.85)" />
      <rect x="44" y="86" width="130" height="7" rx="3.5" fill="rgba(255,255,255,0.4)" />
      <rect x="44" y="100" width="70" height="7" rx="3.5" fill="rgba(255,255,255,0.4)" />
    </svg>
  )
}

export default function LandingPage() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' })
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    const { error } = await supabase.from('inquiries').insert({
      name: form.name,
      contact: form.contact,
      message: form.message,
    })
    setSubmitting(false)
    if (error) {
      setError("Something went wrong — please try again, or reach out directly.")
      return
    }
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <header className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <span className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[var(--color-text)]">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-primary)] text-white text-sm font-serif">
              D
            </span>
            Deskly
          </span>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link to="/login">
              <Button variant="secondary">Sign in</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              'radial-gradient(var(--color-border) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 pt-20 pb-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div>
            <p className="text-sm font-medium text-[var(--color-primary)] mb-4">
              Web development, Greater Noida
            </p>
            <h1 className="font-serif text-[2.75rem] sm:text-5xl font-medium tracking-tight text-[var(--color-text)] leading-[1.1]">
              Good people doing good work, so you don't have to worry.
            </h1>
            <p className="mt-5 text-lg text-[var(--color-text-muted)] max-w-xl leading-relaxed">
              I build websites and small tools for local businesses — the kind of
              work that quietly makes things easier to find, and easier to run.
            </p>
            <div className="mt-8 flex gap-3">
              <a href="#contact">
                <Button className="px-6 py-3">Get in touch</Button>
              </a>
              <a href="#work">
                <Button variant="secondary" className="px-6 py-3">
                  See past work
                </Button>
              </a>
            </div>
          </div>
          <HeroMark />
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-5xl px-6 py-16 border-t border-[var(--color-border)]">
        <h2 className="font-serif text-2xl text-[var(--color-text)] mb-10">
          What I help with
        </h2>
        <div className="grid sm:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] mb-4">
                <s.icon size={18} className="text-[var(--color-primary)]" strokeWidth={2} />
              </div>
              <h3 className="font-medium text-[var(--color-text)] mb-2">
                {s.title}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                {s.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Work / Projects placeholder */}
      <section id="work" className="mx-auto max-w-5xl px-6 py-16 border-t border-[var(--color-border)]">
        <h2 className="font-serif text-2xl text-[var(--color-text)] mb-2">
          Recent work
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mb-8">
          A few projects I've built — more added as new work wraps up.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          {[1, 2].map((i) => (
            <Card key={i} className="overflow-hidden">
              <div className="h-32 bg-[var(--color-surface-alt)] flex flex-col">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-[var(--color-border)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--color-border)]" />
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <ArrowUpRight size={20} className="text-[var(--color-text-muted)]" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-medium text-[var(--color-text)]">
                  Project name
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] mt-1">
                  Short description of what was built and for whom.
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-16 border-t border-[var(--color-border)]">
        <h2 className="font-serif text-2xl text-[var(--color-text)] mb-2">
          Get in touch
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mb-8">
          Tell me a bit about what you need — I'll get back to you.
        </p>
        <Card className="p-6 max-w-lg">
          {sent ? (
            <p className="text-sm text-[var(--color-accent)]">
              Thanks — your message has been sent. I'll be in touch soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Your name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Input
                label="Phone or email"
                required
                value={form.contact}
                onChange={(e) => setForm({ ...form, contact: e.target.value })}
              />
              <Textarea
                label="What do you need?"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {error && (
                <p className="text-sm text-[var(--color-danger)]">{error}</p>
              )}
              <Button type="submit" disabled={submitting}>
                {submitting ? 'Sending…' : 'Send message'}
              </Button>
            </form>
          )}
        </Card>
      </section>

      <footer className="mx-auto max-w-5xl px-6 py-8 border-t border-[var(--color-border)] text-sm text-[var(--color-text-muted)]">
        © {new Date().getFullYear()} Deskly
      </footer>
    </div>
  )
}
