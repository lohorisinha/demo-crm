'use client'
import { useState, useRef } from 'react'
import Papa from 'papaparse'
import { ComponentConfig } from '@/lib/config'
import { useAuthFetch } from '@/hooks/useAuthFetch'

export default function CSVImport({ config, onSuccess }: { config: ComponentConfig; onSuccess?: () => void }) {
  const [preview, setPreview] = useState<Record<string, string>[]>([])
  const [headers, setHeaders] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const authFetch = useAuthFetch()

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setStatus('')
    Papa.parse<Record<string, string>>(file, {
      header: true, skipEmptyLines: true,
      complete: ({ data }) => {
        if (!data.length) { setStatus('File is empty'); return }
        setHeaders(Object.keys(data[0]))
        setPreview(data.slice(0, 5))
      }
    })
  }

  const doImport = async () => {
    const file = fileRef.current?.files?.[0]
    if (!file) return
    setLoading(true); setStatus('')

    Papa.parse<Record<string, string>>(file, {
      header: true, skipEmptyLines: true,
      complete: async ({ data }) => {
        let ok = 0, fail = 0
        for (const row of data) {
          const res = await authFetch(`/api/data/${config.dataSource}`, {
            method: 'POST', body: JSON.stringify(row),
          }).catch(() => null)
          res?.ok ? ok++ : fail++
        }
        setStatus(`✓ Imported ${ok} rows${fail ? ` (${fail} failed)` : ''}`)
        setLoading(false); setPreview([]); setHeaders([])
        if (fileRef.current) fileRef.current.value = ''
        if (ok > 0) onSuccess?.()
      }
    })
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      {config.title && <h2 className="text-lg font-semibold text-gray-900 mb-4">{config.title}</h2>}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Upload CSV</label>
          <p className="text-xs text-gray-500 mb-2">First row = headers. Columns map automatically.</p>
          <input ref={fileRef} type="file" accept=".csv" onChange={onFile}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer" />
        </div>

        {preview.length > 0 && (
          <div>
            <p className="text-sm text-gray-600 mb-2">Preview ({preview.length} rows shown):</p>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="text-xs w-full">
                <thead className="bg-gray-50">
                  <tr>{headers.map(h => <th key={h} className="px-3 py-2 text-left font-medium text-gray-600 whitespace-nowrap">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {preview.map((row, i) => (
                    <tr key={i}>{headers.map(h => <td key={h} className="px-3 py-2 text-gray-700 whitespace-nowrap">{row[h] ?? '—'}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button onClick={doImport} disabled={loading}
              className="mt-3 bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-700 disabled:opacity-50 transition-colors">
              {loading ? 'Importing...' : 'Import All Rows'}
            </button>
          </div>
        )}

        {status && (
          <div className={`text-sm rounded-lg px-4 py-3 ${status.startsWith('✓') ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-yellow-50 border border-yellow-200 text-yellow-700'}`}>
            {status}
          </div>
        )}
      </div>
    </div>
  )
}