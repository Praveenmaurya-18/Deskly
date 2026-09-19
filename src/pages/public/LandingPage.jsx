import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Card, Input, Textarea } from '../../components/ui'
import ThemeToggle from '../../components/ThemeToggle'

const services = [
  {
    title: 'Websites that get found',
    detail:
      'A clean, fast site for your business — built so people searching nearby can actually find you.',
  },
  {
    title: 'Tools for how you work',
    detail:
      'Client tracking, payments, receipts — small custom tools that remove the busywork.',
  },
  {
    title: 'Ongoing support',
    detail:
      "Something breaks or needs changing later, you reach out — it's still your project.",
  },
]

export default function LandingPage() {
  const [form, setForm] = useState({ name: '', contact: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // Hook this up to a Supabase table (e.g. `inquiries`) or an email service later.
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)]">
      <header className="border-b border-[var(--color-border)]">
        <div className="mx-auto max-w-5xl px-6 py-5 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-tight text-[var(--color-text)]">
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
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-16">
        <p className="text-sm font-medium text-[var(--color-primary)] mb-4">
          Web development, Greater Noida
        </p>
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--color-text)] max-w-2xl leading-[1.15]">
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
      </section>

      {/* Services */}
      <section className="mx-auto max-w-5xl px-6 py-16 border-t border-[var(--color-border)]">
        <h2 className="text-xl font-semibold text-[var(--color-text)] mb-8">
          What I help with
        </h2>
        <div className="grid sm:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title}>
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
        <h2 className="text-xl font-semibold text-[var(--color-text)] mb-2">
          Recent work
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] mb-8">
          A few projects I've built — more added as new work wraps up.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          {[1, 2].map((i) => (
            <Card key={i} className="p-6">
              <div className="h-32 rounded-lg bg-[var(--color-surface-alt)] mb-4" />
              <h3 className="font-medium text-[var(--color-text)]">
                Project name
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">
                Short description of what was built and for whom.
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-5xl px-6 py-16 border-t border-[var(--color-border)]">
        <h2 className="text-xl font-semibold text-[var(--color-text)] mb-2">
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
              <Button type="submit">Send message</Button>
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
