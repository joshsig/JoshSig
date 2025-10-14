import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import InfiniteScroll from '@/components/core/infinite-scroll'

const Projects = () => {
    const projects = [
        {
            title: 'Pebble Beach Crafts - E-Commerce Platform and Gallery',
            description: 'A full-stack e-commerce solution built with Next.js and TypeScript, including a gallery of woodworking items for sale.',
            technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Cloudinary', 'Prisma'],
            image: 'https://images.unsplash.com/photo-1678027973817-f97d53e98914?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2371',
            github: 'https://github.com/joshsig/pebble-beach-crafts',
            live: 'https://pebble-beach-crafts.vercel.app/',
        },
        {
            title: 'Neighbour Andy - Band Website',
            description: 'A website for the band Neighbour Andy, built with React, Node.js, Sanity CMS, and Shopify.',
            technologies: ['React', 'Node.js', 'Sanity CMS', 'Shopify'],
            image: '/api/placeholder/600/400',
            github: 'https://github.com/joshsig/neighbour-andy-website',
            live: 'neighbourandy.com',
        },
        {
            title: 'FlowBro - Period Tracker',
            description: 'A menstrual period tracker app with a focus on privacy and security, for people with partner\'s who menstruate.',
            technologies: ['React-Native', 'TypeScript', 'Python', 'Machine Learning'],
            image: 'https://images.unsplash.com/photo-1642516303080-431f6681f864?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2780',
            github: 'https://github.com/joshsig/flowbro',
            live: '/',
        },
        {
            title: 'Portfolio Website',
            description: 'A modern, responsive portfolio website showcasing projects and skills. You\'re here right now!',
            technologies: ['React', 'Framer Motion', 'Tailwind CSS', 'Vite'],
            image: 'https://images.unsplash.com/photo-1545665277-5937489579f2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2370',
            github: 'https://github.com/joshsig/JoshSig',
            live: 'https://joshsig.ca',
        },
        {
            title: 'TopogChamp - Network Topology Simulator',
            description: 'A network topology simulator and game to teach students about network topology.',
            technologies: ['Python', 'Javascript', 'bash', 'vis.js', 'flask', 'psutil'],
            image: 'https://images.unsplash.com/photo-1674027444485-cec3da58eef4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2664',
            github: 'https://github.com/joshsig/topogchamp',
            live: '/',
        },
        {
            title: 'Twitter Clone',
            description: 'A website for the band Neighbour Andy, built with React, Node.js, Sanity CMS, and Shopify.',
            technologies: ['Python', 'Javascript', 'C'],
            image: 'https://images.unsplash.com/photo-1554177255-61502b352de3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2370',
            github: 'https://github.com/joshsig/twitter2'
        },
    ]



    return (
        <section id="projects" className="py-20 relative overflow-x-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 bg-black/50 backdrop-blur-sm rounded-3xl p-12 border border-white/30 shadow-2xl"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-2xl font-nabla tracking-nabla">
                        Featured Projects
                    </h2>
                </motion.div>

                <div className="flex justify-center overflow-hidden w-full">
                    <InfiniteScroll
                        width="20rem"
                        maxHeight="80vh"
                        projects={projects}
                        itemMinHeight={600}
                        autoplay={true}
                        autoplaySpeed={2}
                        autoplayDirection="up"
                        pauseOnHover={true}
                        isTilted={true}
                        tiltDirection="right"
                        negativeMargin="-15rem"
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <Button
                        variant="outline"
                        size="lg"
                        asChild
                        className="text-white hover:text-primary hover:bg-primary/10"
                    >
                        <a href="https://github.com/joshsig" target="_blank" rel="noopener noreferrer">
                            View All Projects on GitHub
                        </a>
                    </Button>
                </motion.div>
            </div>
        </section>
    )
}

export default Projects