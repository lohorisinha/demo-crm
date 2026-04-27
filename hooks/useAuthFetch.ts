'use client'
import { createClient } from '@/lib/supabase'

export function useAuthFetch() {
  const supabase = createClient()

  return async (url: string, options: RequestInit = {}) => {
    const { data: { session } } = await supabase.auth.getSession()

    const headers = new Headers()
    headers.set('Content-Type', 'application/json')
    if (session?.access_token) {
      headers.set('Authorization', `Bearer ${session.access_token}`)
    }

    return fetch(url, { ...options, headers })
  }
}