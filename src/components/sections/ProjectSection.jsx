import React, { useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'
import '../styles/ProjectSection.css'
import androidAppImage from '../../assets/images/finance.jpg'
import networkTopologyImage from '../../assets/images/network.jpg'
import musicSocialNetworkImage from '../../assets/images/music.jpg'
import twitterCloneImage from '../../assets/images/twitter.jpg'

const ProjectSection = () => {
    const ref = useRef(null)
    const canvasRef = useRef(null)
    const isInView = useInView(ref, { threshold: 0.2, triggerOnce: false })
    const { isDarkMode } = useTheme()

    const projects = [
        {
            id: 1,
            name: "Functional Twitter Clone",
            description: "Built a full-stack Twitter clone featuring user login and content sharing, utilizing Python for backend development and a REST API to handle HTTP requests",
            image: twitterCloneImage
        },
        {
            id: 2,
            name: "Android Banking & Finance Application",
            description: "Developed a full-stack personal banking app using Java, Kotlin, XML, and SQL in Android Studio, providing userswith real-time financial tracking and account management features",
            image: androidAppImage
        },
        {
            id: 3,
            name: "Network Topology Game & Simulation ",
            description: "• Created an educational web application and game using Python, JavaScript, HTML, and CSS to teach students about different network topologies in a computer networking course",
            image: networkTopologyImage
        },
        {
            id: 4,
            name: "Music Based Social Network Concept",
            description: "Served as a Front-End Developer for a music-focused social network concept, utilizing HTML, JavaScript, and CSS to craft an engaging user interface.",
            image: musicSocialNetworkImage
        }
    ]

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        let animationId

        const resizeCanvas = () => {
            const projectSection = canvas.parentElement
            canvas.width = projectSection.offsetWidth
            canvas.height = projectSection.offsetHeight
            dots = createDots()
        }

        const createDots = () => {
            const dots = []
            const dotSpacing = 50
            const sizeVariations = [1, 2, 3, 4, 5] // 5 different sizes

            // Create a full 2D grid that covers the entire screen
            const cols = Math.ceil(canvas.width / dotSpacing) + 2
            const rows = Math.ceil(canvas.height / dotSpacing) + 2

            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const x = col * dotSpacing
                    const y = row * dotSpacing

                    // Cycle through 5 different sizes based on position
                    const sizeIndex = (row + col) % 5
                    const size = sizeVariations[sizeIndex]

                    dots.push({
                        x: x,
                        y: y,
                        originalX: x,
                        originalY: y,
                        size: size,
                        opacity: Math.random() * 0.3 + 0.1,
                        vx: (Math.random() - 0.5) * 0.25,
                        vy: (Math.random() - 0.5) * 0.25,
                        maxMovement: 0 // Will be set to 2 * radius in animation
                    })
                }
            }
            return dots
        }

        let dots = []

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            dots.forEach(dot => {
                // Set max movement to 2 * radius
                const maxMovement = dot.size * 2

                // Update position with random velocity
                dot.x += dot.vx
                dot.y += dot.vy

                // Calculate distance from original position
                const dx = dot.x - dot.originalX
                const dy = dot.y - dot.originalY
                const distance = Math.sqrt(dx * dx + dy * dy)

                // If dot moves too far from original position, reverse velocity
                if (distance > maxMovement) {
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

                // Use theme-based colors for diagonal lines
                if (isDarkMode) {
                    ctx.fillStyle = `rgba(139, 92, 246, ${dot.opacity})` // Purple for dark mode
                } else {
                    ctx.fillStyle = `rgba(52, 152, 219, ${dot.opacity})` // Blue for light mode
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
            className="project-section"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            <canvas
                ref={canvasRef}
                className="interactive-dots-canvas"
            />
            <div className="project-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 1 }}
                    className="project-header"
                >
                    <h2>My Projects</h2>
                    <div className="header-underline"></div>
                    <p>Explore some of my recent work and creative endeavors</p>
                </motion.div>

                <div className="projects-container">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            className="project-card"
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                            transition={{ duration: 0.8, delay: index * 0.2 }}
                            whileHover={{ scale: 1.05, y: -5 }}
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.name} />
                            </div>
                            <div className="project-content">
                                <h3>{project.name}</h3>
                                <p>{project.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    )
}

export default ProjectSection
