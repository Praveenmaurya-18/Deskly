import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useAuth } from '../../context/AuthContext'
import { Button, Card, Input } from '../../components/ui'

export default function Settings() {
  const { user, isOwner } = useAuth()
  const [settings, setSettings] = useState(null)
  const [businessName, setBusinessName] = useState('')
  const [signaturePreview, setSignaturePreview] = useState(null)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function load() {
      if (!isOwner) return
      const { data } = await supabase
        .from('settings')
        .select('*')
        .eq('owner_id', user.id)
        .single()
      if (data) {
        setSettings(data)
        setBusinessName(data.business_name || '')
        setSignaturePreview(data.signature_url || null)
      } else {
        // create settings row if it doesn't exist yet
        const { data: created } = await supabase
          .from('settings')
          .insert({ owner_id: user.id, business_name: 'Deskly' })
          .select()
          .single()
        setSettings(created)
        setBusinessName('Deskly')
      }
    }
    load()
  }, [isOwner, user])

  function handleSignatureUpload(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setSignaturePreview(reader.result)
    reader.readAsDataURL(file)
  }

  async function handleSave(e) {
    e.preventDefault()
    await supabase
      .from('settings')
      .update({ business_name: businessName, signature_url: signaturePreview })
      .eq('owner_id', user.id)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!isOwner) {
    return (
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-1">Settings</h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          Only the workspace owner can change these settings.
        </p>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-[var(--color-text)] mb-1">Settings</h1>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        Business details used on your receipts.
      </p>

      <Card className="p-6 max-w-lg">
        <form onSubmit={handleSave} className="space-y-5">
          <Input
            label="Business name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />

          <div>
            <span className="block text-sm font-medium text-[var(--color-text)] mb-1.5">
              Signature
            </span>
            <p className="text-xs text-[var(--color-text-muted)] mb-2">
              Upload an image of your signature — it'll be added to every receipt automatically.
            </p>
            {signaturePreview && (
              <img
                src={signaturePreview}
                alt="Signature preview"
                className="h-16 mb-3 bg-white rounded border border-[var(--color-border)] p-2"
              />
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleSignatureUpload}
              className="text-sm text-[var(--color-text-muted)]"
            />
          </div>

          <Button type="submit">{saved ? 'Saved ✓' : 'Save settings'}</Button>
        </form>
      </Card>
    </div>
  )
}
