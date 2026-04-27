import { createClient } from '@supabase/supabase-js'
import { NextRequest } from 'next/server'

export async function getAuthenticatedClient(req: NextRequest) {
  const token = req.headers.get('Authorization')?.replace('Bearer ', '')
  if (!token) return { client: null, user: null }

  const client = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { global: { headers: { Authorization: `Bearer ${token}` } } }
  )

  const { data: { user }, error } = await client.auth.getUser()
  if (error || !user) return { client: null, user: null }

  return { client, user }
}