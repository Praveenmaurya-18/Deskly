import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import { Card } from '../../components/ui'

export default function Overview() {
  const { isOwner, profile } = useAuth()
  const [stats, setStats] = useState({ clients: 0, activeProjects: 0, pending: 0 })

  useEffect(() => {
    async function load() {
      const { count: clientCount } = await supabase
        .from('clients')
        .select('*', { count: 'exact', head: true })

      const { count: projectCount } = await supabase
        .from('projects')
        .select('*', { count: 'exact', head: true })
        .neq('status', 'completed')

      let pending = 0
      if (isOwner) {
        const { data: clients } = await supabase.from('clients').select('amount_decided')
        const { data: payments } = await supabase.from('payments').select('amount')
        const totalDecided = clients?.reduce((s, c) => s + Number(c.amount_decided || 0), 0) || 0
        const totalPaid = payments?.reduce((s, p) => s + Number(p.amount || 0), 0) || 0
        pending = totalDecided - totalPaid
      }

      setStats({ clients: clientCount || 0, activeProjects: projectCount || 0, pending })
    }
    load()
  }, [isOwner])

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-1">
        Welcome{profile?.full_name ? `, ${profile.full_name}` : ''}
      </h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-8">
        Here's what's happening across your work right now.
      </p>

      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="p-5">
          <p className="text-sm text-[var(--color-text-muted)]">Total clients</p>
          <p className="text-2xl font-semibold text-[var(--color-text)] mt-1">
            {stats.clients}
          </p>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-[var(--color-text-muted)]">Active projects</p>
          <p className="text-2xl font-semibold text-[var(--color-text)] mt-1">
            {stats.activeProjects}
          </p>
        </Card>
        {isOwner && (
          <Card className="p-5">
            <p className="text-sm text-[var(--color-text-muted)]">Pending amount</p>
            <p className="text-2xl font-semibold text-[var(--color-text)] mt-1">
              ₹{stats.pending.toLocaleString('en-IN')}
            </p>
          </Card>
        )}
      </div>
    </div>
  )
}
