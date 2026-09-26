import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import { Card, Select, Badge } from '../../components/ui'

const statusOptions = [
  { value: 'not_started', label: 'Not started' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
]

export default function Projects() {
  const { user, isOwner } = useAuth()
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  async function loadProjects() {
    setLoading(true)
    const { data } = await supabase
      .from('projects')
      .select('*, clients(name)')
      .order('created_at', { ascending: false })
    setProjects(data || [])
    setLoading(false)
  }

  useEffect(() => {
    loadProjects()
  }, [])

  async function updateStatus(projectId, status) {
    await supabase.from('projects').update({ status }).eq('id', projectId)
    loadProjects()
  }

  function canEdit(project) {
    return isOwner || project.assigned_to === user.id
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-1">Projects</h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        {isOwner
          ? 'All projects across every client.'
          : "Projects assigned to you. You can update the status as you make progress."}
      </p>

      {loading ? (
        <p className="text-sm text-[var(--color-text-muted)]">Loading…</p>
      ) : projects.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">No projects yet.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <Card key={p.id} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-[var(--color-text)]">{p.title}</p>
                <p className="text-sm text-[var(--color-text-muted)]">
                  {p.clients?.name || 'No client linked'}
                </p>
              </div>
              {canEdit(p) ? (
                <Select
                  value={p.status}
                  onChange={(e) => updateStatus(p.id, e.target.value)}
                  className="w-40"
                >
                  {statusOptions.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </Select>
              ) : (
                <Badge tone={p.status === 'completed' ? 'success' : 'neutral'}>
                  {p.status.replace('_', ' ')}
                </Badge>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
