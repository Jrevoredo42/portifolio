'use client'

import type { Session } from 'next-auth'
import { SessionProvider } from 'next-auth/react'
import { Header } from './Header'
import { Footer } from './Footer'
import { BackToTop } from '@/components/ui/BackToTop'
import { ParticlesBackground } from '@/components/ui/ParticlesBackground'
import { Toaster } from '@/components/ui/sonner'

interface ClientLayoutProps {
  children: React.ReactNode
  session: Session | null
  logoUrl?: string
}

export function ClientLayout({ children, session, logoUrl }: ClientLayoutProps) {
  return (
    <SessionProvider session={session}>
      <div className="ed-app-shell">
        <ParticlesBackground />
        <Header logoUrl={logoUrl} />
        <main className="ed-main">{children}</main>
        <Footer />
        <BackToTop />
        <Toaster />
      </div>
    </SessionProvider>
  )
}
