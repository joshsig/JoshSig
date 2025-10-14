import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const socialLinks = [
        { icon: Github, href: 'https://github.com/joshsig', label: 'GitHub' },
        { icon: Linkedin, href: 'https://www.linkedin.com/in/joshua-sigurdson-a60a432a1/', label: 'LinkedIn' },
        { icon: Mail, href: 'mailto:joshuasigurdson@gmail.com', label: 'Email' },
    ]

    return (
        <footer className="bg-black/40 backdrop-blur-sm border-t border-white/30 shadow-lg">
            <div className="container mx-auto px-4 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="mb-8">
                        <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">joshsig • {currentYear}</h3>
                        <p className="text-white/80 max-w-2xl mx-auto mb-8 drop-shadow-md">
                            Building the future, one line of code at a time.
                            Let's create something amazing together.
                        </p>

                        <div className="flex justify-center space-x-6 mb-8">
                            {socialLinks.map((link, index) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1, duration: 0.6 }}
                                    viewport={{ once: true }}
                                    whileHover={{ scale: 1.1, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="text-white/80 hover:text-blue-400 transition-colors duration-200"
                                    aria-label={link.label}
                                >
                                    <link.icon size={24} />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    )
}

export default Footer
