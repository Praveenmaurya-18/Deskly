import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { supabase } from '../../lib/supabaseClient'
import { Button, Card, Input } from '../../components/ui'
import ThemeToggle from '../../components/ThemeToggle'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) {
      setError(error.message)
    } else {
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">
      <div className="p-6 flex justify-between items-center">
        <Link to="/" className="font-semibold text-[var(--color-text)]">
          Deskly
        </Link>
        <ThemeToggle />
      </div>
      <div className="flex-1 flex items-center justify-center px-6">
        <Card className="p-8 w-full max-w-sm">
          <h1 className="text-xl font-semibold text-[var(--color-text)] mb-1">
            Sign in
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-6">
            Welcome back to your workspace.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              label="Password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && (
              <p className="text-sm text-[var(--color-danger)]">{error}</p>
            )}
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
