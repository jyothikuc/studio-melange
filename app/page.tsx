'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  // Lock vertical scrolling and detect scroll attempts to show philosophy panel
  useEffect(() => {
    // Prevent default scroll behavior
    const preventScroll = (e: WheelEvent | TouchEvent) => {
      e.preventDefault()
    }

    // Handle wheel scroll to trigger panel
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      // Detect downward scroll
      if (e.deltaY > 0 && !isScrolled) {
        setIsScrolled(true)
      } else if (e.deltaY < 0 && isScrolled) {
        setIsScrolled(false)
      }
    }

    // Lock body scroll
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    // Add event listeners
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchmove', preventScroll, { passive: false })

    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('touchmove', preventScroll)
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [isScrolled])

  const philosophyStatement =
    'We believe architecture is more than buildings—it is the art of creating spaces that inspire, transform, and connect people with their environment. Every design we craft tells a story, blending form and function to create timeless experiences.'

  return (
    <div className="relative h-screen w-full overflow-hidden">
      
      {/* Main Home Section */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden z-10">
        {/* Philosophy Panel - Slides in from right on scroll, occupies entire screen */}
        <AnimatePresence>
          {isScrolled && (
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 w-full h-screen bg-white/95 backdrop-blur-md shadow-lg z-30 flex flex-col items-center justify-start px-8 md:px-12 relative"
            >
              {/* Thick Line - Same as homepage, positioned at vertical center */}
              <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-900 transform -translate-y-1/2 z-10" />
              
              <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-3xl text-center relative z-20">
                {philosophyStatement}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  )
}
