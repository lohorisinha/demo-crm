import { redirect } from 'next/navigation'
import appConfig from '@/lib/config'

export default function Home() {
  const first = appConfig.pages[0]
  if (first) redirect(`/${first.id}`)
  return <div className="text-center py-20 text-gray-400">No pages configured.</div>
}