import { notFound } from 'next/navigation'
import appConfig from '@/lib/config'
import PageRenderer from '@/components/PageRenderer'

export default async function DynamicPage({ params }: { params: Promise<{ pageId: string }> }) {
  const { pageId } = await params
  const page = appConfig.pages.find(p => p.id === pageId)
  if (!page) notFound()
  return <PageRenderer page={page} />
}

export function generateStaticParams() {
  return appConfig.pages.map(p => ({ pageId: p.id }))
}