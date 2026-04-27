'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import appConfig from '@/lib/config'
import { createClient } from '@/lib/supabase'
import { useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)

  if (pathname === '/login') return null

  const logout = async () => {
    await createClient().auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="font-bold text-gray-900">{appConfig.app.name}</span>
          <div className="hidden md:flex gap-1">
            {appConfig.pages.map(p => (
              <Link key={p.id} href={`/${p.id}`}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === `/${p.id}` ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
                }`}>
                {p.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={logout}
            className="hidden md:block text-sm text-gray-500 hover:text-gray-900 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
            Sign out
          </button>
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-gray-200 px-4 py-2 space-y-1">
          {appConfig.pages.map(p => (
            <Link key={p.id} href={`/${p.id}`} onClick={() => setOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm font-medium ${
                pathname === `/${p.id}` ? 'bg-blue-50 text-blue-700' : 'text-gray-600'
              }`}>
              {p.title}
            </Link>
          ))}
          <button onClick={logout} className="block w-full text-left px-3 py-2 text-sm text-gray-500">
            Sign out
          </button>
        </div>
      )}
    </nav>
  )
}