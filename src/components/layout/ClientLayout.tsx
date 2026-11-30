'use client'

import { Header } from './Header'
import { Footer } from './Footer'
import { BackToTop } from '@/components/ui/BackToTop'
import { ParticlesBackground } from '@/components/ui/ParticlesBackground'
import { Toaster } from '@/components/ui/sonner'

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ed-app-shell">
      <ParticlesBackground />
      <Header />
      <main className="ed-main">{children}</main>
      <Footer />
      <BackToTop />
      <Toaster />
    </div>
  )
}
