import type { Metadata, Viewport } from 'next'
import '../index.css'
import '../styles/editorial.css'
import { ClientLayout } from '@/components/layout/ClientLayout'
import { auth } from '@/auth'
import { getSiteAssets } from '@/lib/portfolio-data'

export const metadata: Metadata = {
  title: 'João Revoredo — Engenheiro de Software Full Stack',
  description: 'Portfolio de João Revoredo — Engenheiro de Software Full Stack',
  icons: {
    icon: '/logo.svg',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#F6F4EE',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [session, siteAssets] = await Promise.all([
    auth().catch(() => null),
    getSiteAssets().catch(() => ({} as Record<string, string>)),
  ])

  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ClientLayout session={session} logoUrl={siteAssets.brand_logo || '/logo.svg'}>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}
