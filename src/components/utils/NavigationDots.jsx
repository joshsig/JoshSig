import React, { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import '../styles/NavigationDots.css'

const NavigationDots = () => {
    const [activeSection, setActiveSection] = useState(0)
    const [hoveredDot, setHoveredDot] = useState(null)
    const activeSectionRef = useRef(0)

    const sections = [
        { id: 'hero', name: 'Home' },
        { id: 'about', name: 'About' },
        { id: 'projects', name: 'Projects' },
        { id: 'contact', name: 'Contact' }
    ]

    // Function to determine which section is currently in view
    const getCurrentSection = useCallback(() => {
        const sections = document.querySelectorAll('section')

        // Use getBoundingClientRect() to get actual viewport-relative positions
        let bestSection = 0
        let maxVisibleArea = 0

        for (let i = 0; i < sections.length; i++) {
            const section = sections[i]
            const rect = section.getBoundingClientRect()

            // Calculate how much of this section is visible in the viewport
            const visibleTop = Math.max(0, rect.top)
            const visibleBottom = Math.min(window.innerHeight, rect.bottom)
            const visibleHeight = Math.max(0, visibleBottom - visibleTop)
            const visiblePercentage = rect.height > 0 ? visibleHeight / rect.height : 0

            // If this section is more than 50% visible, it's likely the active one
            if (visiblePercentage > 0.5) {
                return i
            }

            // Track the section with the most visible area as fallback
            if (visibleHeight > maxVisibleArea) {
                maxVisibleArea = visibleHeight
                bestSection = i
            }
        }

        // If no section is more than 50% visible, use the one with most visible area
        return bestSection
    }, [])

    // Handle scroll events to update active section
    const handleScroll = useCallback(() => {
        const currentSection = getCurrentSection()
        if (currentSection !== activeSection) {
            setActiveSection(currentSection)
        }
    }, [getCurrentSection, activeSection, sections])

    // Set up scroll event listener
    useEffect(() => {
        // Initial check
        const initialSection = getCurrentSection()
        setActiveSection(initialSection)


        // Immediate scroll handler with ref tracking for instant updates
        const handleScrollEvent = () => {
            const currentSection = getCurrentSection()

            // Update ref immediately
            activeSectionRef.current = currentSection

            // Force state update even if it's the same value
            setActiveSection(currentSection)
        }

        // Add comprehensive event listeners for immediate updates
        window.addEventListener('scroll', handleScrollEvent, { passive: true })
        window.addEventListener('resize', handleScrollEvent, { passive: true })
        document.addEventListener('scroll', handleScrollEvent, { passive: true })

        // Touch events for mobile
        window.addEventListener('touchstart', handleScrollEvent, { passive: true })
        window.addEventListener('touchmove', handleScrollEvent, { passive: true })
        window.addEventListener('touchend', handleScrollEvent, { passive: true })
        document.addEventListener('touchstart', handleScrollEvent, { passive: true })
        document.addEventListener('touchmove', handleScrollEvent, { passive: true })
        document.addEventListener('touchend', handleScrollEvent, { passive: true })

        // Mouse events for desktop
        window.addEventListener('mousemove', handleScrollEvent, { passive: true })
        window.addEventListener('wheel', handleScrollEvent, { passive: true })
        document.addEventListener('mousemove', handleScrollEvent, { passive: true })
        document.addEventListener('wheel', handleScrollEvent, { passive: true })


        // Additional scroll-related events
        window.addEventListener('scrollend', handleScrollEvent, { passive: true })
        document.addEventListener('scrollend', handleScrollEvent, { passive: true })

        // Add a fallback interval check to ensure navigation stays updated
        const intervalCheck = setInterval(() => {
            const currentSection = getCurrentSection()
            if (currentSection !== activeSectionRef.current) {
                activeSectionRef.current = currentSection
                setActiveSection(currentSection)
            }
        }, 1000) // Check every 1s

        return () => {
            clearInterval(intervalCheck)

            // Remove scroll and resize listeners
            window.removeEventListener('scroll', handleScrollEvent)
            window.removeEventListener('resize', handleScrollEvent)
            document.removeEventListener('scroll', handleScrollEvent)

            // Remove touch event listeners
            window.removeEventListener('touchstart', handleScrollEvent)
            window.removeEventListener('touchmove', handleScrollEvent)
            window.removeEventListener('touchend', handleScrollEvent)
            document.removeEventListener('touchstart', handleScrollEvent)
            document.removeEventListener('touchmove', handleScrollEvent)
            document.removeEventListener('touchend', handleScrollEvent)

            // Remove mouse event listeners
            window.removeEventListener('mousemove', handleScrollEvent)
            window.removeEventListener('wheel', handleScrollEvent)
            document.removeEventListener('mousemove', handleScrollEvent)
            document.removeEventListener('wheel', handleScrollEvent)


            // Remove additional scroll-related listeners
            window.removeEventListener('scrollend', handleScrollEvent)
            document.removeEventListener('scrollend', handleScrollEvent)
        }
    }, [getCurrentSection, sections])

    const scrollToSection = (index) => {
        // Update active section immediately for better UX
        activeSectionRef.current = index
        setActiveSection(index)

        // Scroll to the section with smooth behavior
        const targetSection = document.querySelectorAll('section')[index]
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' })

            // Also update after a short delay to ensure the scroll completes
            setTimeout(() => {
                const currentSection = getCurrentSection()
                activeSectionRef.current = currentSection
                setActiveSection(currentSection)
            }, 100)
        }
    }


    return (
        <div className="navigation-dots">
            {sections.map((section, index) => {
                const isActive = activeSection === index

                return (
                    <motion.div
                        key={section.id}
                        className="nav-dot"
                        onClick={() => scrollToSection(index)}
                        onTouchStart={() => scrollToSection(index)}
                        onMouseEnter={() => setHoveredDot(index)}
                        onMouseLeave={() => setHoveredDot(null)}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className={`dot ${isActive ? 'dot-active' : ''}`} />
                        {hoveredDot === index && (
                            <motion.div
                                className="section-label"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: -5 }}
                                exit={{ opacity: 0, x: -10 }}
                            >
                                {section.name}
                            </motion.div>
                        )}
                    </motion.div>
                )
            })}
        </div>
    )
}

export default NavigationDots

