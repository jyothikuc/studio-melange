'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Building2, Users, Mail } from 'lucide-react'

export default function BottomNavigation() {
  const pathname = usePathname()

  const navItems = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/projects', label: 'Projects', icon: Building2 },
    { href: '/about', label: 'About', icon: Users },
    { href: '/contact', label: 'Contact', icon: Mail },
  ]

  return (
    <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-white/90 backdrop-blur-md rounded-full shadow-lg px-4 py-2 flex items-center gap-2 border border-sky-blue/20">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                isActive
                  ? 'bg-sky-blue text-white'
                  : 'text-gray-700 hover:bg-sky-blue/10'
              }`}
            >
              <Icon size={18} />
              <span className="hidden sm:inline text-sm font-medium">
                {item.label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

