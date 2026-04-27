import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getAuthenticatedClient } from '@/lib/supabase-server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  const { client, user } = await getAuthenticatedClient(req)
  if (!client || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { tableName, data } = await req.json()

  try {
    await resend.emails.send({
      from: 'App Generator <onboarding@resend.dev>',
      to: user.email!,
      subject: `New entry added to "${tableName}"`,
      html: `
        <h2 style="font-family:sans-serif">New record in <strong>${tableName}</strong></h2>
        <pre style="background:#f5f5f5;padding:16px;border-radius:8px;font-size:14px">${JSON.stringify(data, null, 2)}</pre>
        <p style="font-family:sans-serif;color:#888;font-size:12px">From your config-driven app generator</p>
      `,
    })
    return NextResponse.json({ success: true })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}