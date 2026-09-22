import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import { Button, Card, Input, Textarea, Badge } from '../../components/ui'

const statusTone = { active: 'primary', completed: 'success', archived: 'neutral' }

export default function Clients() {
  const { user } = useAuth()
  const [clients, setClients] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    name: '',
    contact_number: '',
    email: '',
    project_description: '',
    amount_decided: '',
  })

  async function loadClients() {
    setLoading(true)
    const { data } = await supabase
      .from('clients')
      .select('*')
      .order('created_at', { ascending: false })
    setClients(data || [])
    setLoading(false)
  }

  useEffect(() => {
    loadClients()
  }, [])

  async function handleAdd(e) {
    e.preventDefault()
    await supabase.from('clients').insert({
      ...form,
      amount_decided: Number(form.amount_decided) || 0,
      created_by: user.id,
    })
    setForm({ name: '', contact_number: '', email: '', project_description: '', amount_decided: '' })
    setShowForm(false)
    loadClients()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Clients</h1>
          <p className="text-sm text-[var(--color-text-muted)]">
            Everyone you're working with, in one place.
          </p>
        </div>
        <Button onClick={() => setShowForm((v) => !v)}>
          {showForm ? 'Cancel' : 'Add client'}
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 mb-6">
          <form onSubmit={handleAdd} className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Client name"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <Input
              label="Contact number"
              value={form.contact_number}
              onChange={(e) => setForm({ ...form, contact_number: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <Input
              label="Amount decided (₹)"
              type="number"
              value={form.amount_decided}
              onChange={(e) => setForm({ ...form, amount_decided: e.target.value })}
            />
            <div className="sm:col-span-2">
              <Textarea
                label="Project description"
                rows={3}
                value={form.project_description}
                onChange={(e) => setForm({ ...form, project_description: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit">Save client</Button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <p className="text-sm text-[var(--color-text-muted)]">Loading…</p>
      ) : clients.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">
            No clients yet. Add your first one to get started.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {clients.map((c) => (
            <Link key={c.id} to={`/dashboard/clients/${c.id}`}>
              <Card className="p-4 flex items-center justify-between hover:border-[var(--color-primary)] transition-colors">
                <div>
                  <p className="font-medium text-[var(--color-text)]">{c.name}</p>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {c.contact_number || c.email || 'No contact info'}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[var(--color-text-muted)]">
                    ₹{Number(c.amount_decided).toLocaleString('en-IN')}
                  </span>
                  <Badge tone={statusTone[c.status] || 'neutral'}>{c.status}</Badge>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
