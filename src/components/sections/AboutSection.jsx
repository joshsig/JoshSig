import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'
import '../styles/AboutSection.css'

const AboutSection = () => {
    const ref = useRef(null)
    const canvasRef = useRef(null)
    const isInView = useInView(ref, { threshold: 0.2, triggerOnce: false })
    const { isDarkMode } = useTheme()

    const textVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.8,
                ease: "easeOut"
            }
        })
    }

    const aboutMeTexts = [
        "I am a recent Computer Science graduate with a Bachelor's degree and a minor in Business, passionate about creating meaningful technological solutions.",
        "My goal is to help others through my learning journey and build technologies that enable businesses to thrive and grow in today's digital landscape.",
        "I am actively seeking opportunities in the tech space where I can contribute my skills, learn from experienced professionals, and make a real impact.",
        "As a driven and sociable individual, I bring both technical expertise and strong interpersonal skills to every project and team I work with.",
        "I am committed to continuous learning and development, always staying current with the latest technologies and industry best practices.",
        "My unique combination of technical knowledge and business acumen allows me to bridge the gap between complex technology and practical business solutions."
    ]

    // Preset size mapping for consistent height based on sentence length
    const getPresetSizes = () => {
        // Map each sentence to a specific size based on its content
        const sizeMapping = [
            'text-extra-large', // Sentence 1: "I am a recent Computer Science graduate..."
            'text-small',       // Sentence 2: "My goal is to help others..."
            'text-large',       // Sentence 3: "I am actively seeking opportunities..."
            'text-medium',      // Sentence 4: "As a driven and sociable individual..."
            'text-extra-large', // Sentence 5: "I am committed to continuous learning..."
            'text-small'        // Sentence 6: "My unique combination of technical knowledge..."
        ]
        return sizeMapping
    }

    const [textSizes, setTextSizes] = useState(() => getPresetSizes())

    // Regenerate preset sizes when section comes into view
    useEffect(() => {
        if (isInView) {
            setTextSizes(getPresetSizes())
        }
    }, [isInView])

    // Listen for clicks on the About Me nav dot
    useEffect(() => {
        const handleNavClick = (event) => {
            // Check if the clicked element is the About Me nav dot (index 1)
            const navDots = document.querySelectorAll('.nav-dot')
            const aboutNavDot = navDots[1] // About Me is the second nav dot (index 1)

            if (aboutNavDot && aboutNavDot.contains(event.target)) {
                setTextSizes(getPresetSizes())
            }
        }

        document.addEventListener('click', handleNavClick)
        return () => document.removeEventListener('click', handleNavClick)
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        let animationId

        const resizeCanvas = () => {
            const aboutSection = canvas.parentElement
            canvas.width = aboutSection.offsetWidth
            canvas.height = aboutSection.offsetHeight
            dots = createDots()
        }

        const createDots = () => {
            const dots = []
            const gridSize = 60 // Distance between dots
            const cols = Math.ceil(canvas.width / gridSize) + 2
            const rows = Math.ceil(canvas.height / gridSize) + 2

            for (let i = 0; i < rows; i++) {
                for (let j = 0; j < cols; j++) {
                    const size = Math.random() * 2 + 1
                    const maxMovement = size * 2 // 2 * dot radius

                    dots.push({
                        x: j * gridSize,
                        y: i * gridSize,
                        originalX: j * gridSize,
                        originalY: i * gridSize,
                        size: size,
                        opacity: Math.random() * 0.3 + 0.1,
                        vx: (Math.random() - 0.5) * 0.25, // Random velocity x (half speed)
                        vy: (Math.random() - 0.5) * 0.25, // Random velocity y (half speed)
                        maxMovement: maxMovement
                    })
                }
            }
            return dots
        }

        let dots = []

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            dots.forEach(dot => {
                // Update position with random velocity
                dot.x += dot.vx
                dot.y += dot.vy

                // Calculate distance from original position
                const dx = dot.x - dot.originalX
                const dy = dot.y - dot.originalY
                const distance = Math.sqrt(dx * dx + dy * dy)

                // If dot moves too far from original position, reverse velocity
                if (distance > dot.maxMovement) {
                    // Normalize direction and reverse
                    const normalizedDx = dx / distance
                    const normalizedDy = dy / distance

                    // Reverse velocity in the direction away from original position
                    dot.vx = -normalizedDx * Math.abs(dot.vx)
                    dot.vy = -normalizedDy * Math.abs(dot.vy)
                }

                // Add slight random variation to velocity
                dot.vx += (Math.random() - 0.5) * 0.005
                dot.vy += (Math.random() - 0.5) * 0.005

                // Limit velocity to prevent dots from moving too fast
                const maxVelocity = 0.25
                dot.vx = Math.max(-maxVelocity, Math.min(maxVelocity, dot.vx))
                dot.vy = Math.max(-maxVelocity, Math.min(maxVelocity, dot.vy))

                ctx.beginPath()
                ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2)

                // Use light grey color that complements the background
                if (isDarkMode) {
                    ctx.fillStyle = `rgba(180, 180, 180, ${dot.opacity})` // Light grey for dark mode
                } else {
                    ctx.fillStyle = `rgba(120, 120, 120, ${dot.opacity})` // Slightly darker grey for light mode
                }
                ctx.fill()
            })

            animationId = requestAnimationFrame(animate)
        }

        resizeCanvas()
        dots = createDots()
        animate()

        window.addEventListener('resize', resizeCanvas)

        return () => {
            window.removeEventListener('resize', resizeCanvas)
            cancelAnimationFrame(animationId)
        }
    }, [isDarkMode])

    return (
        <motion.section
            ref={ref}
            className="about-section"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            <canvas
                ref={canvasRef}
                className="interactive-dots-canvas"
            />
            <div className="about-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 1 }}
                    className="about-header"
                >
                    <h2>About Me</h2>
                    <div className="header-underline"></div>
                </motion.div>

                <div className="about-content">
                    {aboutMeTexts.map((text, index) => (
                        <motion.p
                            key={index}
                            custom={index}
                            initial="hidden"
                            animate={isInView ? "visible" : "hidden"}
                            variants={textVariants}
                            className={`about-text ${textSizes[index]}`}
                        >
                            {text}
                        </motion.p>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="about-highlight"
                >
                    <div className="highlight-card">
                        <h3>Ready to Make an Impact</h3>
                        <p>I'm excited to bring my fresh perspective, technical skills, and business understanding to a dynamic tech team. Let's build something amazing together and create technology that truly makes a difference in people's lives.</p>
                    </div>
                </motion.div>
            </div>
        </motion.section>
    )
}

export default AboutSection
