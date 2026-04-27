import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import appConfig from '@/lib/config'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: appConfig.app.name,
  description: `${appConfig.app.name} - Config Driven App`,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={appConfig.app.language}>
      <body className={inter.className}>
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  )
}