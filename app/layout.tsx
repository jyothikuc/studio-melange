import type { Metadata } from 'next'
import './globals.css'
import FooterWrapper from '@/components/FooterWrapper'
import HeaderWrapper from '@/components/HeaderWrapper'

export const metadata: Metadata = {
  title: 'Studio Melange - Architecture Firm',
  description: 'Modern architecture and design solutions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="relative">
        {/* Background Image - static, visible behind header on all pages */}
        <div 
          className="fixed inset-0 w-full h-full bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: 'url(/images/background1.jpg)',
          }}
        />
        {/* Optional overlay for better text readability */}
        <div 
          className="fixed inset-0 w-full h-full bg-white/40 z-0"
        />
        <HeaderWrapper />
        <main className="relative z-10">{children}</main>
        <FooterWrapper />
      </body>
    </html>
  )
}

