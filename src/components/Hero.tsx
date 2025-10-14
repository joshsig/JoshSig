import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import { TextLoop } from './core/text-loop';

const Hero = () => {

    return (
        <section id="home" className="min-h-[200vh] relative overflow-x-hidden">
            {/* Main content centered */}
            <div className="flex flex-col items-center justify-center h-screen w-full px-4">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-6xl sm:text-7xl md:text-9xl lg:text-[12rem] font-bold text-white drop-shadow-2xl text-center font-nabla tracking-nabla leading-tight"
                >
                    Josh{' '}
                    <span className="text-primary font-bold drop-shadow-2xl">Sigurdson</span>
                </motion.h1>

                {/* TextLoop right under the name */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 1.2 }}
                    className='mt-8'
                >
                    <TextLoop
                        className='overflow-y-clip text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-white/90 drop-shadow-lg font-nabla tracking-nabla text-center'
                        variants={{
                            initial: {
                                y: 20,
                                rotateX: 90,
                                opacity: 0,
                                filter: 'blur(4px)',
                            },
                            animate: {
                                y: 0,
                                rotateX: 0,
                                opacity: 1,
                                filter: 'blur(0px)',
                            },
                            exit: {
                                y: -20,
                                rotateX: -90,
                                opacity: 0,
                                filter: 'blur(4px)',
                            },
                        }}
                    >
                        <span>Frontend Developer</span>
                        <span>Backend Developer</span>
                        <span>Fullstack Developer</span>
                        <span>UI/UX Developer</span>
                        <span>Mobile Developer</span>
                    </TextLoop>
                </motion.div>

                {/* Social links at bottom */}
                <div className="flex flex-col items-center justify-center mt-8 w-full">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="flex space-x-8"
                    >
                        <motion.a
                            href="https://github.com/joshsig"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.3 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Github size={40} />
                        </motion.a>
                        <motion.a
                            href="https://linkedin.com/in/joshsig"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.3 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Linkedin size={40} />
                        </motion.a>
                        <motion.a
                            href="mailto:joshuasigurdson@gmail.com"
                            whileHover={{ scale: 1.3 }}
                            whileTap={{ scale: 0.95 }}
                            className="text-muted-foreground hover:text-primary transition-colors"
                        >
                            <Mail size={40} />
                        </motion.a>
                    </motion.div>
                </div>
            </div>

            {/* Taglines section - positioned lower, animated on scroll */}
            <div className="flex flex-col items-center justify-center h-[50vh] w-full py-32 px-4 space-y-32">
                <motion.h2
                    initial={{ opacity: 0, x: -100, rotateY: -45 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    viewport={{ margin: "-200px" }}
                    className="text-4xl md:text-6xl lg:text-7xl text-primary font-nabla tracking-nabla max-w-5xl mx-auto text-center drop-shadow-2xl"
                >
                    Everyone needs a website.
                </motion.h2>

                <motion.h3
                    initial={{ opacity: 0, scale: 0.8, filter: "blur(40px)" }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                    viewport={{ margin: "-200px" }}
                    className="text-3xl md:text-4xl lg:text-5xl text-white/95 font-exo max-w-4xl mx-auto text-center drop-shadow-xl"
                >
                    No templates, no builders,{' '}
                    <span className="text-primary font-bold">just code.</span>
                </motion.h3>

                <motion.h4
                    initial={{ opacity: 0, y: 80, rotateX: 45, filter: "blur(40px)" }}
                    whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
                    transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                    viewport={{ margin: "-200px" }}
                    className="text-2xl md:text-3xl lg:text-4xl text-white/90 font-inter max-w-4xl mx-auto text-center drop-shadow-lg bg-gradient-to-r from-white/90 via-white/95 to-white/90 bg-clip-text"
                >
                    A site suited to {' '}
                    <span className="text-primary font-semibold">your needs,</span>
                    {' '}on your terms.
                </motion.h4>
            </div>


        </section>
    )
}

export default Hero