import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { supabase } from '../../lib/supabaseClient'
import { Card, Badge, Button } from '../../components/ui'

export default function ClientDetail() {
  const { id } = useParams()
  const [client, setClient] = useState(null)
  const [projects, setProjects] = useState([])
  const [payments, setPayments] = useState([])

  useEffect(() => {
    async function load() {
      const { data: c } = await supabase.from('clients').select('*').eq('id', id).single()
      const { data: p } = await supabase.from('projects').select('*').eq('client_id', id)
      const { data: pay } = await supabase
        .from('payments')
        .select('*')
        .eq('client_id', id)
        .order('payment_date', { ascending: false })
      setClient(c)
      setProjects(p || [])
      setPayments(pay || [])
    }
    load()
  }, [id])

  if (!client) return <p className="text-sm text-[var(--color-text-muted)]">Loading…</p>

  const totalPaid = payments.reduce((s, p) => s + Number(p.amount), 0)
  const pending = Number(client.amount_decided) - totalPaid

  return (
    <div>
      <Link to="/dashboard/clients" className="text-sm text-[var(--color-primary)] hover:underline">
        ← Back to clients
      </Link>
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mt-3">{client.name}</h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        {client.contact_number} {client.email && `· ${client.email}`}
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card className="p-4">
          <p className="text-xs text-[var(--color-text-muted)]">Total decided</p>
          <p className="text-lg font-semibold text-[var(--color-text)]">₹{Number(client.amount_decided).toLocaleString('en-IN')}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[var(--color-text-muted)]">Paid so far</p>
          <p className="text-lg font-semibold text-[var(--color-accent)]">₹{totalPaid.toLocaleString('en-IN')}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[var(--color-text-muted)]">Pending</p>
          <p className="text-lg font-semibold text-[var(--color-warning)]">₹{pending.toLocaleString('en-IN')}</p>
        </Card>
      </div>

      <h2 className="font-medium text-[var(--color-text)] mb-3">Projects</h2>
      <div className="space-y-2 mb-8">
        {projects.length === 0 && (
          <p className="text-sm text-[var(--color-text-muted)]">No projects linked yet.</p>
        )}
        {projects.map((p) => (
          <Card key={p.id} className="p-4 flex items-center justify-between">
            <span className="text-sm text-[var(--color-text)]">{p.title}</span>
            <Badge tone={p.status === 'completed' ? 'success' : p.status === 'in_progress' ? 'primary' : 'neutral'}>
              {p.status.replace('_', ' ')}
            </Badge>
          </Card>
        ))}
      </div>

      <h2 className="font-medium text-[var(--color-text)] mb-3">Payment history</h2>
      <div className="space-y-2">
        {payments.length === 0 && (
          <p className="text-sm text-[var(--color-text-muted)]">No payments recorded yet.</p>
        )}
        {payments.map((p) => (
          <Card key={p.id} className="p-4 flex items-center justify-between">
            <div>
              <span className="text-sm text-[var(--color-text)]">₹{Number(p.amount).toLocaleString('en-IN')}</span>
              <span className="text-xs text-[var(--color-text-muted)] ml-2 capitalize">{p.payment_mode}</span>
            </div>
            <span className="text-xs text-[var(--color-text-muted)]">{p.payment_date}</span>
          </Card>
        ))}
      </div>
    </div>
  )
}
