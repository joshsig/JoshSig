import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [showLogo, setShowLogo] = useState(false)
    const [isNavVisible, setIsNavVisible] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY

            // Target the specific h1 element containing "Josh Sigurdson"
            const heroTitle = document.querySelector('#home h1')
            if (heroTitle) {
                const titleRect = heroTitle.getBoundingClientRect()
                // Show logo when the "Josh Sigurdson" title is completely out of view
                setShowLogo(titleRect.bottom < 0)
            }

            // Hide nav on scroll down, show on scroll up
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsNavVisible(true)
            } else {
                setIsNavVisible(true)
            }

            setLastScrollY(currentScrollY)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Contact', href: '#contact' },
    ]

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
        }
        setIsMenuOpen(false)
    }

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: isNavVisible ? 0 : -100 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/30 shadow-lg"
        >
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between relative">
                    {/* Logo with absolute positioning to prevent layout shift */}
                    <div className="absolute left-0">
                        {showLogo && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="text-2xl font-bold text-white drop-shadow-lg font-nabla tracking-nabla"
                            >
                                josh
                                <span className="text-primary">sig</span>
                            </motion.div>
                        )}
                    </div>

                    {/* Desktop Navigation - centered */}
                    <nav className="hidden md:flex space-x-8 mx-auto">
                        {navItems.map((item, index) => (
                            <motion.button
                                key={item.name}
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                onClick={() => scrollToSection(item.href)}
                                className="text-white hover:text-blue-400 transition-colors duration-200 drop-shadow-md font-inter"
                            >
                                {item.name}
                            </motion.button>
                        ))}
                    </nav>

                    {/* Mobile Menu Button - positioned absolutely to prevent shift */}
                    <div className="absolute right-0">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden text-white hover:text-white hover:bg-white/10"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <motion.nav
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden mt-4 pb-4"
                    >
                        <div className="flex flex-col space-y-4">
                            {navItems.map((item, index) => (
                                <motion.button
                                    key={item.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    onClick={() => scrollToSection(item.href)}
                                    className="text-left text-white hover:text-blue-400 transition-colors duration-200 py-2 drop-shadow-md font-inter"
                                >
                                    {item.name}
                                </motion.button>
                            ))}
                        </div>
                    </motion.nav>
                )}
            </div>
        </motion.header>
    )
}

export default Header
