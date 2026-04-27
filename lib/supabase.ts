import { createClient as _create } from '@supabase/supabase-js'

let client: ReturnType<typeof _create> | null = null

export function createClient() {
  if (!client) {
    client = _create(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    )
  }
  return client
}