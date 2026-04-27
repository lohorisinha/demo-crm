'use client'
import { useEffect, useState, useCallback } from 'react'
import { ComponentConfig } from '@/lib/config'
import { useAuthFetch } from '@/hooks/useAuthFetch'

export default function TableRenderer({ config }: { config: ComponentConfig }) {
  const [rows, setRows] = useState<Record<string, any>[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const authFetch = useAuthFetch()
  const columns = config.columns ?? []

  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const res = await authFetch(`/api/data/${config.dataSource}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error ?? 'Failed to load')
      setRows(Array.isArray(data) ? data : [])
    } catch (err: any) { setError(err.message) }
    finally { setLoading(false) }
  }, [config.dataSource])

  useEffect(() => { load() }, [load])

  const del = async (id: string) => {
    if (!confirm('Delete this record?')) return
    const res = await authFetch(`/api/data/${config.dataSource}?id=${id}`, { method: 'DELETE' })
    if (res.ok) setRows(r => r.filter(x => x.id !== id))
    else alert('Delete failed')
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      {config.title && (
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">{config.title}</h2>
          <button onClick={load} className="text-sm text-blue-600 hover:underline">Refresh</button>
        </div>
      )}

      {loading && (
        <div className="px-6 py-12 flex justify-center">
          <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {error && <div className="px-6 py-4 text-red-600 text-sm bg-red-50">Error: {error}</div>}

      {!loading && !error && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left text-gray-600">
                {columns.map(c => <th key={c.key} className="px-6 py-3 font-medium">{c.label}</th>)}
                {!columns.length && <th className="px-6 py-3 font-medium text-gray-400">No columns configured</th>}
                <th className="px-6 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {rows.length === 0 ? (
                <tr><td colSpan={columns.length + 1} className="px-6 py-12 text-center text-gray-400">No records yet.</td></tr>
              ) : rows.map(row => (
                <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                  {columns.map(c => (
                    <td key={c.key} className="px-6 py-3 text-gray-700">
                      {row[c.key] != null ? String(row[c.key]) : <span className="text-gray-300">—</span>}
                    </td>
                  ))}
                  {!columns.length && (
                    <td className="px-6 py-3 text-gray-400 text-xs font-mono truncate max-w-xs">{JSON.stringify(row)}</td>
                  )}
                  <td className="px-6 py-3">
                    <button onClick={() => del(row.id)} className="text-xs text-red-500 hover:text-red-700 font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}