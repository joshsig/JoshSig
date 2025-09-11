import React, { useState } from 'react'
import { motion } from 'framer-motion'
import '../styles/NavigationDots.css'

const NavigationDots = () => {
    const [activeSection, setActiveSection] = useState(0)
    const [hoveredDot, setHoveredDot] = useState(null)

    const sections = [
        { id: 'hero', name: 'Home' },
        { id: 'about', name: 'About' },
        { id: 'projects', name: 'Projects' },
        { id: 'contact', name: 'Contact' }
    ]

    // Navigation is click-only, no scroll detection needed

    // No scroll event listener needed - navigation is click-only

    const scrollToSection = (index) => {
        // Immediately update the active section when clicked
        setActiveSection(index)

        // Scroll to the section with smooth behavior
        const targetSection = document.querySelectorAll('section')[index]
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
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
