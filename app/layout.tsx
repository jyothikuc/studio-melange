import type { Metadata } from 'next'
import './globals.css'
import FooterWrapper from '@/components/FooterWrapper'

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
      <body>
        <main>{children}</main>
        <FooterWrapper />
      </body>
    </html>
  )
}

