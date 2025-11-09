'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import BottomNavigation from '@/components/BottomNavigation'

export default function Home() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [currentSection, setCurrentSection] = useState(0)

  const sections = [
    {
      id: 1,
      title: 'Studio Melange',
      subtitle: 'Crafting spaces that inspire and transform',
      description:
        'We are a forward-thinking architecture firm dedicated to creating innovative and sustainable design solutions.',
      bgColor: 'bg-sky-blue',
    },
    {
      id: 2,
      title: 'Design Philosophy',
      subtitle: 'Where creativity meets functionality',
      description:
        'Our approach blends aesthetic excellence with practical needs, ensuring every project reflects both beauty and purpose.',
      bgColor: 'bg-pearl-white',
    },
    {
      id: 3,
      title: 'Sustainable Future',
      subtitle: 'Building for tomorrow',
      description:
        'Environmental responsibility is at the core of our design philosophy, creating spaces that honor both people and planet.',
      bgColor: 'bg-sky-blue',
    },
    {
      id: 4,
      title: 'Innovation',
      subtitle: 'Pushing boundaries',
      description:
        'We embrace new technologies and design methodologies to deliver exceptional architectural solutions.',
      bgColor: 'bg-pearl-white',
    },
  ]

  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft
      const sectionWidth = container.clientWidth
      const section = Math.round(scrollLeft / sectionWidth)
      setCurrentSection(section)
    }

    container.addEventListener('scroll', handleScroll)

    return () => {
      container.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToSection = (index: number) => {
    const container = scrollContainerRef.current
    if (!container) return
    const sectionWidth = container.clientWidth
    container.scrollTo({
      left: sectionWidth * index,
      behavior: 'smooth',
    })
  }

  // Mouse wheel and trackpad scroll support
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    let isScrolling = false
    let scrollTimeout: NodeJS.Timeout | null = null

    const handleWheel = (e: WheelEvent) => {
      // Prevent default vertical scrolling
      e.preventDefault()

      // Throttle scroll actions
      if (isScrolling) return

      const sectionWidth = container.clientWidth
      const deltaX = e.deltaX
      const deltaY = e.deltaY

      // Use deltaX for horizontal scroll, deltaY for vertical scroll (trackpad)
      const scrollDelta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY

      // Determine scroll direction and amount
      if (Math.abs(scrollDelta) > 10) {
        isScrolling = true

        if (scrollDelta > 0) {
          // Scroll right (next section)
          const nextSection = Math.min(
            currentSection + 1,
            sections.length - 1
          )
          container.scrollTo({
            left: sectionWidth * nextSection,
            behavior: 'smooth',
          })
        } else {
          // Scroll left (previous section)
          const prevSection = Math.max(currentSection - 1, 0)
          container.scrollTo({
            left: sectionWidth * prevSection,
            behavior: 'smooth',
          })
        }

        // Reset scrolling flag after animation
        if (scrollTimeout) clearTimeout(scrollTimeout)
        scrollTimeout = setTimeout(() => {
          isScrolling = false
        }, 500)
      }
    }

    container.addEventListener('wheel', handleWheel, { passive: false })

    return () => {
      container.removeEventListener('wheel', handleWheel)
      if (scrollTimeout) clearTimeout(scrollTimeout)
    }
  }, [currentSection, sections.length])

  // Touch/swipe support for mobile
  useEffect(() => {
    const container = scrollContainerRef.current
    if (!container) return

    let touchStartX = 0
    let touchEndX = 0
    let isSwiping = false

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX
      isSwiping = false
    }

    const handleTouchMove = (e: TouchEvent) => {
      // Allow natural scrolling during touch move
      isSwiping = true
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (!isSwiping) return

      touchEndX = e.changedTouches[0].screenX
      const swipeThreshold = 50
      const sectionWidth = container.clientWidth

      if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe left - next section
        const nextSection = Math.min(
          currentSection + 1,
          sections.length - 1
        )
        container.scrollTo({
          left: sectionWidth * nextSection,
          behavior: 'smooth',
        })
      } else if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe right - previous section
        const prevSection = Math.max(currentSection - 1, 0)
        container.scrollTo({
          left: sectionWidth * prevSection,
          behavior: 'smooth',
        })
      }
    }

    container.addEventListener('touchstart', handleTouchStart)
    container.addEventListener('touchmove', handleTouchMove)
    container.addEventListener('touchend', handleTouchEnd)

    return () => {
      container.removeEventListener('touchstart', handleTouchStart)
      container.removeEventListener('touchmove', handleTouchMove)
      container.removeEventListener('touchend', handleTouchEnd)
    }
  }, [currentSection, sections.length])

  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Horizontal Scroll Container */}
      <div
        ref={scrollContainerRef}
        className="flex h-full w-full overflow-x-auto overflow-y-hidden horizontal-scroll snap-x snap-mandatory"
        role="region"
        aria-label="Featured sections"
        tabIndex={0}
      >
        {sections.map((section, index) => (
          <motion.section
            key={section.id}
            className={`flex-shrink-0 w-full h-full ${section.bgColor} flex items-center justify-center relative`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="max-w-4xl mx-auto px-8 text-center">
              <motion.h1
                className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-gray-900"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {section.title}
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl mb-8 text-gray-700 font-light"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {section.subtitle}
              </motion.p>
              <motion.p
                className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {section.description}
              </motion.p>
            </div>
          </motion.section>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-40 flex gap-2">
        {sections.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToSection(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              currentSection === index
                ? 'bg-gray-900 w-8'
                : 'bg-gray-400 hover:bg-gray-600'
            }`}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  )
}
