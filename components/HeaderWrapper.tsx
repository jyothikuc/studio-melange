'use client'

import Header from './Header'
import { usePathname } from 'next/navigation'

export default function HeaderWrapper() {
  const pathname = usePathname()
  const isHomePage = pathname === '/'
  
  return <Header isHomePage={isHomePage} />
}

