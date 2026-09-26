import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import { Button, Card, Input, Textarea, Select } from '../../components/ui'

export default function Personal() {
  const { user } = useAuth()
  const [notes, setNotes] = useState([])
  const [expenses, setExpenses] = useState([])
  const [noteText, setNoteText] = useState('')
  const [expenseForm, setExpenseForm] = useState({ category: '', amount: '', notes: '' })
  const [totalIncome, setTotalIncome] = useState(0)

  async function loadData() {
    const { data: n } = await supabase
      .from('notes')
      .select('*')
      .order('created_at', { ascending: false })
    const { data: e } = await supabase
      .from('expenses')
      .select('*')
      .order('expense_date', { ascending: false })
    const { data: payments } = await supabase.from('payments').select('amount')

    setNotes(n || [])
    setExpenses(e || [])
    setTotalIncome(payments?.reduce((s, p) => s + Number(p.amount), 0) || 0)
  }

  useEffect(() => {
    loadData()
  }, [])

  async function addNote(e) {
    e.preventDefault()
    if (!noteText.trim()) return
    await supabase.from('notes').insert({ owner_id: user.id, content: noteText })
    setNoteText('')
    loadData()
  }

  async function addExpense(e) {
    e.preventDefault()
    if (!expenseForm.category || !expenseForm.amount) return
    await supabase.from('expenses').insert({
      owner_id: user.id,
      category: expenseForm.category,
      amount: Number(expenseForm.amount),
      notes: expenseForm.notes,
    })
    setExpenseForm({ category: '', amount: '', notes: '' })
    loadData()
  }

  const totalExpenses = expenses.reduce((s, e) => s + Number(e.amount), 0)
  const profit = totalIncome - totalExpenses

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-1">Personal</h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        Private to you — notes, expenses, and your real profit picture.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card className="p-4">
          <p className="text-xs text-[var(--color-text-muted)]">Total income</p>
          <p className="text-lg font-semibold text-[var(--color-accent)]">
            ₹{totalIncome.toLocaleString('en-IN')}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[var(--color-text-muted)]">Total expenses</p>
          <p className="text-lg font-semibold text-[var(--color-warning)]">
            ₹{totalExpenses.toLocaleString('en-IN')}
          </p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-[var(--color-text-muted)]">Real profit</p>
          <p className="text-lg font-semibold text-[var(--color-primary)]">
            ₹{profit.toLocaleString('en-IN')}
          </p>
        </Card>
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        {/* Notes */}
        <div>
          <h2 className="font-medium text-[var(--color-text)] mb-3">Notes</h2>
          <form onSubmit={addNote} className="mb-4">
            <Textarea
              rows={3}
              placeholder="Write a quick note…"
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
            />
            <Button type="submit" className="mt-2">
              Add note
            </Button>
          </form>
          <div className="space-y-2">
            {notes.map((n) => (
              <Card key={n.id} className="p-3">
                <p className="text-sm text-[var(--color-text)]">{n.content}</p>
                <p className="text-xs text-[var(--color-text-muted)] mt-1">
                  {new Date(n.created_at).toLocaleDateString('en-IN')}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Expenses */}
        <div>
          <h2 className="font-medium text-[var(--color-text)] mb-3">Expenses</h2>
          <form onSubmit={addExpense} className="space-y-3 mb-4">
            <Select
              value={expenseForm.category}
              onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
            >
              <option value="">Select category</option>
              <option value="Domain">Domain</option>
              <option value="Hosting">Hosting</option>
              <option value="Software/Tools">Software/Tools</option>
              <option value="Marketing">Marketing</option>
              <option value="Other">Other</option>
            </Select>
            <Input
              type="number"
              placeholder="Amount (₹)"
              value={expenseForm.amount}
              onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
            />
            <Button type="submit">Add expense</Button>
          </form>
          <div className="space-y-2">
            {expenses.map((e) => (
              <Card key={e.id} className="p-3 flex items-center justify-between">
                <span className="text-sm text-[var(--color-text)]">{e.category}</span>
                <span className="text-sm text-[var(--color-text-muted)]">
                  ₹{Number(e.amount).toLocaleString('en-IN')}
                </span>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
