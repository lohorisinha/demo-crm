import { NextRequest, NextResponse } from 'next/server'
import appConfig from '@/lib/config'
import { getAuthenticatedClient } from '@/lib/supabase-server'

function isValidTable(name: string) {
  const tables = new Set(
    appConfig.pages.flatMap(p => p.components.map(c => c.dataSource).filter(Boolean))
  )
  return tables.has(name)
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ table: string }> }) {
  const { table } = await params
  if (!isValidTable(table)) {
    return NextResponse.json({ error: `Table "${table}" not in config` }, { status: 404 })
  }

  const { client, user } = await getAuthenticatedClient(req)
  if (!client || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await client
    .from('app_data')
    .select('id, data, created_at')
    .eq('table_name', table)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  const rows = (data ?? []).map(r => ({ id: r.id, ...r.data, created_at: r.created_at }))
  return NextResponse.json(rows)
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ table: string }> }) {
  const { table } = await params
  if (!isValidTable(table)) {
    return NextResponse.json({ error: `Table "${table}" not in config` }, { status: 404 })
  }

  const { client, user } = await getAuthenticatedClient(req)
  if (!client || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let body: Record<string, any>
  try { body = await req.json() }
  catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }) }

  const clean = Object.fromEntries(
    Object.entries(body).filter(([, v]) => v !== '' && v != null)
  )

  const { data, error } = await client
    .from('app_data')
    .insert({ user_id: user.id, table_name: table, data: clean })
    .select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ id: data.id, ...data.data }, { status: 201 })
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ table: string }> }) {
  const { table } = await params
  const { client, user } = await getAuthenticatedClient(req)
  if (!client || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const id = new URL(req.url).searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 })

  const { error } = await client
    .from('app_data')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}