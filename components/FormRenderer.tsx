'use client'
import { useState } from 'react'
import { ComponentConfig } from '@/lib/config'
import { useAuthFetch } from '@/hooks/useAuthFetch'

export default function FormRenderer({ config, onSuccess }: { config: ComponentConfig; onSuccess?: () => void }) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const authFetch = useAuthFetch()
  const fields = config.fields ?? []

  const set = (name: string, value: string) => setValues(v => ({ ...v, [name]: value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true); setError(''); setSuccess(false)

    try {
      for (const f of fields) {
        if (f.required && !values[f.name]?.trim()) throw new Error(`${f.label} is required`)
      }

      const res = await authFetch(`/api/data/${config.dataSource}`, {
        method: 'POST',
        body: JSON.stringify(values),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Failed to save')

      authFetch('/api/send-email', {
        method: 'POST',
        body: JSON.stringify({ tableName: config.dataSource, data }),
      }).catch(() => {})

      setValues({}); setSuccess(true); onSuccess?.()
      setTimeout(() => setSuccess(false), 3000)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      {config.title && <h2 className="text-lg font-semibold text-gray-900 mb-4">{config.title}</h2>}
      <form onSubmit={submit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {fields.length === 0 && (
            <p className="text-gray-400 text-sm md:col-span-2">No fields configured.</p>
          )}
          {fields.map(f => (
            <div key={f.name} className={f.type === 'textarea' ? 'md:col-span-2' : ''}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {f.label}{f.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              {f.type === 'textarea' ? (
                <textarea value={values[f.name] ?? ''} onChange={e => set(f.name, e.target.value)}
                  rows={3} placeholder={`Enter ${f.label.toLowerCase()}`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
              ) : f.type === 'select' ? (
                <select value={values[f.name] ?? ''} onChange={e => set(f.name, e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white">
                  <option value="">Choose...</option>
                  {(f.options ?? []).map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input type={f.type} value={values[f.name] ?? ''} onChange={e => set(f.name, e.target.value)}
                  placeholder={`Enter ${f.label.toLowerCase()}`}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500" />
              )}
            </div>
          ))}
        </div>

        {error && <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-4 py-3">{error}</div>}
        {success && <div className="mb-4 bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3">✓ Saved!</div>}

        <button type="submit" disabled={loading || !fields.length}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors">
          {loading ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  )
}