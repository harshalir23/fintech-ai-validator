import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import TopNavigation from '@/components/TopNavigation'
import './globals.css'

const _geistSans = Geist({ subsets: ['latin'] })
const _geistMono = Geist_Mono({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Validator',
  description: 'Validate AI-generated content for compliance, PII detection, misleading claims, and regulatory risk.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-background text-text-primary">
        <TopNavigation />
        <main className="pt-16 min-h-screen">
          {children}
        </main>
        <Analytics />
      </body>
    </html>
  )
}
