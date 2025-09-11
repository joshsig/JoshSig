import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useTheme } from '../../contexts/ThemeContext'
import emailjs from '@emailjs/browser'
import { EMAIL_CONFIG } from '../../config/emailConfig'
import '../styles/ContactSection.css'

const ContactSection = () => {
    const ref = useRef(null)
    const canvasRef = useRef(null)
    const isInView = useInView(ref, { threshold: 0.2, triggerOnce: false })
    const { isDarkMode } = useTheme()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState(null) // 'success', 'error', null

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus(null)

        try {
            // Send email using EmailJS
            const result = await emailjs.send(
                EMAIL_CONFIG.serviceID,
                EMAIL_CONFIG.templateID,
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                    to_email: EMAIL_CONFIG.toEmail,
                },
                EMAIL_CONFIG.publicKey
            )

            console.log('Email sent successfully:', result)
            setSubmitStatus('success')
            setFormData({ name: '', email: '', message: '' })
        } catch (error) {
            console.error('Failed to send email:', error)
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
        }
    }

    const contactMethods = [
        {
            icon: '📧',
            title: 'Email',
            value: 'joshuasigurdson@gmail.com',
            link: 'mailto:joshuasigurdson@gmail.com'
        },
        {
            icon: '📱',
            title: 'Phone',
            value: '+1 (204) 509-1337',
            link: 'tel:+12045091337'
        },
        {
            icon: '📍',
            title: 'Location',
            value: 'Winnipeg, MB, Canada',
            link: '#'
        },
        {
            icon: '💼',
            title: 'LinkedIn',
            value: 'linkedin.com/in/joshua-sigurdson',
            link: 'https://www.linkedin.com/in/joshua-sigurdson-a60a432a1/'
        }
    ]

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        let animationId

        const resizeCanvas = () => {
            const contactSection = canvas.parentElement
            canvas.width = contactSection.offsetWidth
            canvas.height = contactSection.offsetHeight
            dots = createDots()
        }

        const createDots = () => {
            const dots = []
            const centerX = canvas.width / 2
            const centerY = canvas.height / 2
            const numCircles = 12
            const dotsPerCircle = 20

            for (let circle = 0; circle < numCircles; circle++) {
                const radius = (circle + 1) * 120
                const angleStep = (Math.PI * 2) / dotsPerCircle
                const rotationSpeed = (circle % 2 === 0) ? 0.001 : -0.001 // Alternating directions (slower)

                for (let i = 0; i < dotsPerCircle; i++) {
                    const angle = i * angleStep
                    const x = centerX + Math.cos(angle) * radius
                    const y = centerY + Math.sin(angle) * radius

                    dots.push({
                        x: x,
                        y: y,
                        originalX: x,
                        originalY: y,
                        size: Math.random() * 4 + 3,
                        opacity: Math.random() * 0.3 + 0.1,
                        vx: (Math.random() - 0.5) * 0.25,
                        vy: (Math.random() - 0.5) * 0.25,
                        maxMovement: 20,
                        radius: radius,
                        angle: angle,
                        rotationSpeed: rotationSpeed,
                        centerX: centerX,
                        centerY: centerY,
                        sparkleColor: Math.random() > 0.7 // 30% chance of sparkle
                    })
                }
            }
            return dots
        }

        let dots = []

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            dots.forEach(dot => {
                // Update rotation angle
                dot.angle += dot.rotationSpeed

                // Calculate new position based on rotation
                const x = dot.centerX + Math.cos(dot.angle) * dot.radius
                const y = dot.centerY + Math.sin(dot.angle) * dot.radius

                // Update position with random velocity
                dot.x = x + dot.vx
                dot.y = y + dot.vy

                // Calculate distance from original position
                const dx = dot.x - x
                const dy = dot.y - y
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
                const maxVelocity = 0.10
                dot.vx = Math.max(-maxVelocity, Math.min(maxVelocity, dot.vx))
                dot.vy = Math.max(-maxVelocity, Math.min(maxVelocity, dot.vy))

                ctx.beginPath()
                ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2)

                // Use sparkle colors or light grey based on sparkle property
                if (dot.sparkleColor) {
                    // Random sparkle colors
                    const sparkleColors = [
                        `rgba(255, 215, 0, ${dot.opacity})`,   // Gold
                        `rgba(255, 192, 203, ${dot.opacity})`, // Pink
                        `rgba(135, 206, 235, ${dot.opacity})`, // Sky blue
                        `rgba(255, 165, 0, ${dot.opacity})`,   // Orange
                        `rgba(138, 43, 226, ${dot.opacity})`,  // Blue violet
                        `rgba(50, 205, 50, ${dot.opacity})`    // Lime green
                    ]
                    const randomColor = sparkleColors[Math.floor(Math.random() * sparkleColors.length)]
                    ctx.fillStyle = randomColor
                } else {
                    // Use light grey color that complements the background
                    if (isDarkMode) {
                        ctx.fillStyle = `rgba(180, 180, 180, ${dot.opacity})` // Light grey for dark mode
                    } else {
                        ctx.fillStyle = `rgba(120, 120, 120, ${dot.opacity})` // Slightly darker grey for light mode
                    }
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
            className="contact-section"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            <canvas
                ref={canvasRef}
                className="interactive-dots-canvas"
            />
            <div className="contact-container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                    transition={{ duration: 1 }}
                    className="contact-header"
                >
                    <h2>Get In Touch</h2>
                    <div className="header-underline"></div>
                    <p>Let's create something amazing together</p>
                </motion.div>

                <div className="contact-content">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="contact-info"
                    >
                        <div className="contact-methods">
                            {contactMethods.map((method, index) => (
                                <motion.a
                                    key={index}
                                    href={method.link}
                                    className="contact-method"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <span className="method-icon">{method.icon}</span>
                                    <div className="method-details">
                                        <h4 className="method-title">{method.title}</h4>
                                        <p>{method.value}</p>
                                    </div>
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="contact-form-container"
                    >
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label htmlFor="name">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    rows="5"
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <motion.button
                                type="submit"
                                className="submit-button"
                                disabled={isSubmitting}
                                whileHover={!isSubmitting ? { scale: 1.05 } : {}}
                                whileTap={!isSubmitting ? { scale: 0.95 } : {}}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </motion.button>

                            {/* Status Messages */}
                            {submitStatus === 'success' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="success-message"
                                >
                                    ✅ Thank you! Your message has been sent successfully.
                                </motion.div>
                            )}

                            {submitStatus === 'error' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="error-message"
                                >
                                    ❌ Sorry, there was an error sending your message. Please try again.
                                </motion.div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    )
}

export default ContactSection
