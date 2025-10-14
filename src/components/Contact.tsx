import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitStatus('idle')

        try {
            await emailjs.send(
                'service_ibm9mnx', // Service ID
                'template_4s0764f', // You'll need to create a template and replace this
                {
                    from_name: formData.name,
                    from_email: formData.email,
                    message: formData.message,
                },
                'JuIomaGNilnrwjL0z' // Public Key
            )

            setSubmitStatus('success')
            setFormData({ name: '', email: '', message: '' })
        } catch (error) {
            console.error('Failed to send email:', error)
            setSubmitStatus('error')
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const contactInfo = [
        {
            icon: Mail,
            title: 'Email',
            value: 'joshuasigurdson@gmail.com',
            href: 'mailto:joshuasigurdson@gmail.com',
        },
        {
            icon: Phone,
            title: 'Phone',
            value: '+12045091337',
            href: 'tel:+12045091337',
        },
        {
            icon: MapPin,
            title: 'Location',
            value: 'Winnipeg, Manitoba, Canada',
            href: '#',
        },
    ]

    return (
        <section id="contact" className="py-20 relative overflow-x-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 bg-black/50 backdrop-blur-sm rounded-3xl p-12 border border-white/30 shadow-2xl"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-2xl">
                        Get In Touch
                    </h2>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-lg">
                        I'm always interested in new opportunities and exciting projects.
                        Let's discuss how we can work together!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <Card className="bg-black/40 backdrop-blur-sm border-white/30 shadow-xl">
                            <CardHeader>
                                <CardTitle className="text-white drop-shadow-lg">Let's Connect</CardTitle>
                                <CardDescription>
                                    Feel free to reach out through any of these channels
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                {contactInfo.map((info, index) => (
                                    <motion.a
                                        key={info.title}
                                        href={info.href}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1, duration: 0.6 }}
                                        viewport={{ once: true }}
                                        className="flex items-center space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors"
                                    >
                                        <info.icon size={24} className="text-primary" />
                                        <div>
                                            <h3 className="font-semibold text-foreground">{info.title}</h3>
                                            <p className="text-muted-foreground">{info.value}</p>
                                        </div>
                                    </motion.a>
                                ))}
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <Card className="bg-black/40 backdrop-blur-sm border-white/30 shadow-xl">
                            <CardHeader>
                                <CardTitle className="text-white drop-shadow-lg">Send a Message</CardTitle>
                                <CardDescription>
                                    I'll get back to you as soon as possible
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={4}
                                            className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
                                            placeholder="Tell me about your project..."
                                        />
                                    </div>
                                    <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                                        <Send size={20} className="mr-2" />
                                        {isSubmitting ? 'Sending...' : 'Send Message'}
                                    </Button>
                                    {submitStatus === 'success' && (
                                        <p className="text-green-500 text-sm mt-2">Message sent successfully!</p>
                                    )}
                                    {submitStatus === 'error' && (
                                        <p className="text-red-500 text-sm mt-2">Failed to send message. Please try again.</p>
                                    )}
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Contact
