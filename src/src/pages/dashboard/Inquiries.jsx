import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { Card, Badge, Select } from '../../components/ui'

const statusTone = { new: 'primary', contacted: 'warning', closed: 'neutral' }

export default function Inquiries() {
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)

  async function loadInquiries() {
    setLoading(true)
    const { data } = await supabase
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false })
    setInquiries(data || [])
    setLoading(false)
  }

  useEffect(() => {
    loadInquiries()
  }, [])

  async function updateStatus(id, status) {
    await supabase.from('inquiries').update({ status }).eq('id', id)
    loadInquiries()
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-1">
        Inquiries
      </h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        Messages people have sent through your website's contact form.
      </p>

      {loading ? (
        <p className="text-sm text-[var(--color-text-muted)]">Loading…</p>
      ) : inquiries.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-sm text-[var(--color-text-muted)]">
            No messages yet. They'll show up here as soon as someone fills out
            the contact form on your site.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {inquiries.map((inq) => (
            <Card key={inq.id} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-[var(--color-text)]">
                      {inq.name}
                    </p>
                    <Badge tone={statusTone[inq.status] || 'neutral'}>
                      {inq.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-[var(--color-text-muted)] mt-0.5">
                    {inq.contact}
                  </p>
                  {inq.message && (
                    <p className="text-sm text-[var(--color-text)] mt-2 leading-relaxed">
                      {inq.message}
                    </p>
                  )}
                  <p className="text-xs text-[var(--color-text-muted)] mt-2">
                    {new Date(inq.created_at).toLocaleString('en-IN')}
                  </p>
                </div>
                <Select
                  value={inq.status}
                  onChange={(e) => updateStatus(inq.id, e.target.value)}
                  className="w-36 shrink-0"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </Select>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
