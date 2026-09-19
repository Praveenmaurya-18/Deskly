import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import { generateReceiptPDF } from '../../lib/generateReceipt'
import { Button, Card, Select, Input } from '../../components/ui'

export default function Payments() {
  const { user } = useAuth()
  const [clients, setClients] = useState([])
  const [payments, setPayments] = useState([])
  const [settings, setSettings] = useState(null)
  const [form, setForm] = useState({ client_id: '', amount: '', payment_mode: 'cash' })

  async function loadData() {
    const { data: c } = await supabase.from('clients').select('id, name')
    const { data: p } = await supabase
      .from('payments')
      .select('*, clients(name)')
      .order('created_at', { ascending: false })
    const { data: s } = await supabase.from('settings').select('*').eq('owner_id', user.id).single()
    setClients(c || [])
    setPayments(p || [])
    setSettings(s)
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleAddPayment(e) {
    e.preventDefault()
    if (!form.client_id || !form.amount) return

    const { data: payment } = await supabase
      .from('payments')
      .insert({
        client_id: form.client_id,
        amount: Number(form.amount),
        payment_mode: form.payment_mode,
        created_by: user.id,
      })
      .select()
      .single()

    // Increment and get next receipt number
    const nextNumber = (settings?.last_receipt_number || 0) + 1
    const receiptNumber = `INV-${String(nextNumber).padStart(3, '0')}`

    await supabase
      .from('settings')
      .update({ last_receipt_number: nextNumber })
      .eq('owner_id', user.id)

    await supabase.from('receipts').insert({
      payment_id: payment.id,
      receipt_number: receiptNumber,
    })

    setForm({ client_id: '', amount: '', payment_mode: 'cash' })
    loadData()
  }

  function downloadReceipt(payment, receiptNumber) {
    const client = clients.find((c) => c.id === payment.client_id)
    const doc = generateReceiptPDF({
      receiptNumber: receiptNumber || 'INV-000',
      businessName: settings?.business_name || 'Deskly',
      clientName: client?.name || payment.clients?.name || 'Client',
      amount: payment.amount,
      paymentMode: payment.payment_mode,
      date: payment.payment_date,
      signatureDataUrl: settings?.signature_url || null,
    })
    doc.save(`${receiptNumber || 'receipt'}.pdf`)
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-1">
        Payments & Receipts
      </h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        Record a payment and generate a receipt instantly.
      </p>

      <Card className="p-6 mb-8">
        <form onSubmit={handleAddPayment} className="grid sm:grid-cols-3 gap-4 items-end">
          <Select
            label="Client"
            required
            value={form.client_id}
            onChange={(e) => setForm({ ...form, client_id: e.target.value })}
          >
            <option value="">Select client</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
          <Input
            label="Amount (₹)"
            type="number"
            required
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />
          <Select
            label="Payment mode"
            value={form.payment_mode}
            onChange={(e) => setForm({ ...form, payment_mode: e.target.value })}
          >
            <option value="cash">Cash</option>
            <option value="online">Online</option>
          </Select>
          <div className="sm:col-span-3">
            <Button type="submit">Record payment & generate receipt</Button>
          </div>
        </form>
      </Card>

      <h2 className="font-medium text-[var(--color-text)] mb-3">Payment history</h2>
      <div className="space-y-2">
        {payments.map((p) => (
          <Card key={p.id} className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[var(--color-text)]">
                {p.clients?.name}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                ₹{Number(p.amount).toLocaleString('en-IN')} · {p.payment_mode} · {p.payment_date}
              </p>
            </div>
            <Button variant="secondary" onClick={() => downloadReceipt(p)}>
              Download receipt
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
