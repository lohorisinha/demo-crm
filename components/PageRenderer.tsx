'use client'
import { useState, useEffect } from 'react'
import { PageConfig } from '@/lib/config'
import FormRenderer from './FormRenderer'
import TableRenderer from './TableRenderer'
import CSVImport from './CSVImport'
import { createClient } from '@/lib/supabase'

export default function PageRenderer({ page }: { page: PageConfig }) {
  const [refreshKey, setRefreshKey] = useState(0)
  const [authed, setAuthed] = useState(false)
  const refresh = () => setRefreshKey(k => k + 1)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        window.location.href = '/login'
      } else {
        setAuthed(true)
      }
    })
  }, [])

  if (!authed) return <div className="flex justify-center py-20"><div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" /></div>

  if (!page.components?.length) {
    return <div className="text-center py-20 text-gray-400">No components configured for this page.</div>
  }

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">{page.title}</h1>
      {page.components.map(c => {
        switch (c.type) {
          case 'form':
            return <FormRenderer key={c.id} config={c} onSuccess={refresh} />
          case 'table':
            return <TableRenderer key={`${c.id}-${refreshKey}`} config={c} />
          case 'csv_import':
            return <CSVImport key={c.id} config={c} onSuccess={refresh} />
          default:
            return (
              <div key={c.id} className="border border-yellow-200 bg-yellow-50 rounded-xl p-4">
                <p className="text-yellow-800 text-sm">
                  ⚠️ Unknown component type: <code className="font-mono bg-yellow-100 px-1 rounded">{c.type}</code>
                </p>
              </div>
            )
        }
      })}
    </div>
  )
}