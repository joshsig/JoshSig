import { motion } from 'framer-motion'
import { Meteors } from '@/components/ui/meteors'
import { Code, Palette, Database, Smartphone } from 'lucide-react'
import LogoLoop from './core/logo-loop'
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiPython, SiNodedotjs, SiPostgresql, SiFigma, SiAdobeillustrator, SiAdobephotoshop, SiAdobepremierepro, SiJavascript, SiOpenjdk } from 'react-icons/si';

const About = () => {
    const skills = [
        { icon: Code, name: 'Frontend', description: 'React, TypeScript, Next.js, Tailwind CSS' },
        { icon: Database, name: 'Backend', description: 'Node.js, Python, PostgreSQL, MongoDB' },
        { icon: Palette, name: 'Design', description: 'Figma, Adobe Creative Suite, UI/UX Design' },
        { icon: Smartphone, name: 'Mobile', description: 'React Native, Flutter, Progressive Web Apps' },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
            },
        },
    }

    const logos = [
        { node: <SiReact size={24} className="text-white" />, name: 'React' },
        { node: <SiNextdotjs size={24} className="text-white" />, name: 'Next.js' },
        { node: <SiTypescript size={24} className="text-white" />, name: 'TypeScript' },
        { node: <SiTailwindcss size={24} className="text-white" />, name: 'Tailwind CSS' },
        { node: <SiPython size={24} className="text-white" />, name: 'Python' },
        { node: <SiNodedotjs size={24} className="text-white" />, name: 'Node.js' },
        { node: <SiPostgresql size={24} className="text-white" />, name: 'PostgreSQL' },
        { node: <SiFigma size={24} className="text-white" />, name: 'Figma' },
        { node: <SiAdobeillustrator size={24} className="text-white" />, name: 'Adobe Illustrator' },
        { node: <SiAdobephotoshop size={24} className="text-white" />, name: 'Adobe Photoshop' },
        { node: <SiAdobepremierepro size={24} className="text-white" />, name: 'Adobe Premiere' },
        { node: <SiJavascript size={24} className="text-white" />, name: 'JavaScript' },
        { node: <SiOpenjdk size={24} className="text-white" />, name: 'Java' },
    ]

    return (
        <section id="about" className="py-20 relative overflow-x-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 bg-black/50 backdrop-blur-sm rounded-3xl p-12 border border-white/30 shadow-2xl"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-2xl font-nabla tracking-nabla">
                        About Me
                    </h2>
                    <p className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow-lg font-inter">
                        I'm a passionate developer with a love for creating exceptional digital experiences.
                        With expertise in modern web technologies and a keen eye for design.
                    </p>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {skills.map((skill) => (
                        <motion.div key={skill.name} variants={itemVariants} className="relative">
                            <div className="relative h-full bg-black/40 backdrop-blur-sm border border-white/30 shadow-xl rounded-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
                                <Meteors number={15} />

                                <div className="relative z-10 p-6 text-center">
                                    <motion.div
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                        className="mb-4 flex justify-center"
                                    >
                                        <skill.icon size={48} className="text-primary" />
                                    </motion.div>
                                    <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-lg font-exo">
                                        {skill.name}
                                    </h3>
                                    <p className="text-white/80 drop-shadow-md font-inter">
                                        {skill.description}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <LogoLoop logos={logos} speed={30} />
                </motion.div>


                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-16 text-center"
                >
                    <div className="relative max-w-4xl mx-auto bg-black/40 backdrop-blur-sm border border-white/30 shadow-xl rounded-lg overflow-hidden">
                        <Meteors number={25} />
                        <div className="relative z-10 p-8">
                            <h3 className="text-2xl font-semibold text-white mb-4 drop-shadow-lg font-exo">
                                My Journey
                            </h3>
                            <p className="text-lg text-white/80 leading-relaxed drop-shadow-md font-inter">
                                After years of building computers and learning how to code, I've decided to take the plunge and make a career out of it.
                                I've always been passionate about technology and building things.
                                After completing my Bachelor's degree in Computer Science, I was sure that I wanted to make a career out of it.
                                With a strong foundation in software development, a background in commerce, and a passion for building things,
                                I'm excited to see what the future holds.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About