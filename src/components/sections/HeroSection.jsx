import React, { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'
import '../styles/HeroSection.css'

const HeroSection = () => {
    const canvasRef = useRef(null)
    const ref = useRef(null)
    const isInView = useInView(ref, { threshold: 0.3, triggerOnce: false })
    const { isDarkMode } = useTheme()

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        let animationId

        const resizeCanvas = () => {
            const heroSection = canvas.parentElement
            canvas.width = heroSection.offsetWidth
            canvas.height = heroSection.offsetHeight
            // Recreate dots when canvas is resized
            dots = createDots()
        }

        const createDots = () => {
            const dots = []
            const numDots = 100

            for (let i = 0; i < numDots; i++) {
                dots.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    size: Math.random() * 4 + 3,
                    opacity: Math.random() * 0.8 + 0.6
                })
            }
            return dots
        }

        let dots = []

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            dots.forEach(dot => {
                dot.x += dot.vx
                dot.y += dot.vy

                if (dot.x < 0 || dot.x > canvas.width) dot.vx *= -1
                if (dot.y < 0 || dot.y > canvas.height) dot.vy *= -1

                ctx.beginPath()
                ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2)
                // Use theme-based colors
                if (isDarkMode) {
                    ctx.fillStyle = `rgba(139, 92, 246, ${dot.opacity})` // Purple for dark mode
                } else {
                    ctx.fillStyle = `rgba(52, 152, 219, ${dot.opacity})` // Blue for light mode
                }
                ctx.fill()
            })

            animationId = requestAnimationFrame(animate)
        }

        const handleScroll = () => {
            const scrolled = window.pageYOffset
            const parallax = scrolled * 0.5
            canvas.style.transform = `translateY(${parallax}px)`
        }

        resizeCanvas()
        dots = createDots()
        animate()

        window.addEventListener('resize', resizeCanvas)
        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('resize', resizeCanvas)
            window.removeEventListener('scroll', handleScroll)
            cancelAnimationFrame(animationId)
        }
    }, [isDarkMode])

    return (
        <motion.section
            ref={ref}
            className="hero-section"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            <canvas
                ref={canvasRef}
                className="parallax-canvas"
            />
            <div className="hero-content">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="hero-text"
                >
                    <h1>My name is Josh and welcome to my website</h1>
                    <p>I want to build digital experiences that matter</p>
                </motion.div>
            </div>
        </motion.section>
    )
}

export default HeroSection
