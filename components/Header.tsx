'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

interface HeaderProps {
  isHomePage?: boolean
}

export default function Header({ isHomePage = false }: HeaderProps) {
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null)
  const [isTransitioningToHome, setIsTransitioningToHome] = useState(false)
  const pathname = usePathname()
  const router = useRouter()

  const menuItems = [
    { label: 'Work', href: '/projects' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ]

  // Set selected menu based on pathname
  useEffect(() => {
    if (pathname === '/projects' || pathname === '/work') {
      setSelectedMenu('Work')
      setIsTransitioningToHome(false)
    } else if (pathname === '/about') {
      setSelectedMenu('About')
      setIsTransitioningToHome(false)
    } else if (pathname === '/contact') {
      setSelectedMenu('Contact')
      setIsTransitioningToHome(false)
    } else if (pathname === '/') {
      setSelectedMenu(null)
      setIsTransitioningToHome(false)
    }
  }, [pathname])

  const handleMenuClick = (e: React.MouseEvent<HTMLAnchorElement>, menuItem: string) => {
    e.preventDefault()
    setSelectedMenu(menuItem)
    // Dispatch event to trigger background fade on homepage
    if (pathname === '/') {
      window.dispatchEvent(new CustomEvent('navigation-start'))
    }
    // Navigate after a brief delay to allow animation to start
    setTimeout(() => {
      const href = menuItems.find((item) => item.label === menuItem)?.href
      if (href) {
        router.push(href)
      }
    }, 300)
  }

  const handleTitleClick = () => {
    // If already on home page, just reset menu selection
    if (pathname === '/') {
      setSelectedMenu(null)
      return
    }
    // Set transitioning state and reset menu to trigger smooth animation
    setIsTransitioningToHome(true)
    setSelectedMenu(null)
    // Dispatch event to trigger background fade-in on homepage
    window.dispatchEvent(new CustomEvent('navigation-to-home'))
    // Navigate to home after a brief delay to allow animation to start
    setTimeout(() => {
      router.push('/')
    }, 300)
  }

  // On non-home pages, menu is always active. On homepage, active when menu is selected
  // Use pathname or transition state to determine if we should show centered layout
  const isOnHomePage = pathname === '/' || isTransitioningToHome
  const isMenuActive = selectedMenu !== null
  const shouldShowCentered = isOnHomePage && !isMenuActive

  // Calculate initial positions based on pathname
  // Use pathname directly - it should be available immediately in Next.js
  const initialIsOnHomePage = pathname === '/'
  const initialShouldShowCentered = initialIsOnHomePage && !isMenuActive

  // Get page title based on pathname
  const getPageTitle = () => {
    if (pathname === '/projects' || pathname === '/work') return 'Work'
    if (pathname === '/about') return 'About'
    if (pathname === '/contact') return 'Contact'
    return null
  }

  const pageTitle = getPageTitle()
  // Show page title when on a non-home page (when layout is at top)
  const showPageTitle = pageTitle !== null

  return (
    <>
      {/* Page Title - Top Left, opposite to line */}
      {showPageTitle && (
        <motion.div
          className="fixed z-30 left-8 md:left-12"
          style={{
            top: initialShouldShowCentered ? '50%' : '50px',
            transform: initialShouldShowCentered ? 'translateY(-50%)' : 'translateY(0)',
          }}
          initial={false}
          animate={{
            top: shouldShowCentered ? '50%' : '50px',
            y: shouldShowCentered ? '-50%' : '0',
          }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          <h2 className="text-2xl md:text-3xl font-medium text-gray-900">{pageTitle}</h2>
        </motion.div>
      )}

      {/* Studio Melange */}
      <motion.h1
        className="fixed z-30 text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 left-1/2 transform -translate-x-1/2 cursor-pointer hover:text-gray-700 transition-colors"
        style={{
          fontFamily: 'var(--font-cursive)',
          top: initialShouldShowCentered ? 'calc(50% + 10px)' : '20px',
        }}
        initial={false}
        animate={{
          top: shouldShowCentered ? 'calc(50% + 10px)' : '20px',
          y: '0',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onClick={handleTitleClick}
      >
        Studio Melange
      </motion.h1>

      {/* Horizontal Line */}
      <motion.div
        className="fixed w-full h-1 bg-gray-900 z-20 left-1/2 transform -translate-x-1/2"
        style={{
          top: initialShouldShowCentered ? '50%' : '70px',
          transform: initialShouldShowCentered ? 'translateX(-50%) translateY(-50%)' : 'translateX(-50%)',
        }}
        initial={false}
        animate={{
          top: shouldShowCentered ? '50%' : '70px',
          y: shouldShowCentered ? '-50%' : '0',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      />

      {/* Menu Items */}
      <motion.nav
        className="fixed z-30 flex gap-6 md:gap-8 left-1/2 transform -translate-x-1/2"
        style={{
          top: initialShouldShowCentered ? 'calc(50% - 30px)' : '80px',
        }}
        initial={false}
        animate={{
          top: shouldShowCentered ? 'calc(50% - 30px)' : '80px',
          y: '0',
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      >
        {menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={(e) => handleMenuClick(e, item.label)}
            className="relative text-base md:text-lg font-medium text-gray-900 hover:text-gray-700 transition-colors"
          >
            {item.label}
            {selectedMenu === item.label && (
              <motion.div
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gray-900"
                layoutId="underline"
                initial={false}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              />
            )}
          </Link>
        ))}
      </motion.nav>
    </>
  )
}

