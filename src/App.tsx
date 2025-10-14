import { motion } from 'framer-motion'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import spaceBackground from './assets/space_bkg.jpg'
import { useParallaxScroll } from './hooks/useParallaxScroll'
import { useEffect } from 'react'
import Lenis from 'lenis'

function App() {
  const backgroundRef = useParallaxScroll()

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative overflow-x-hidden">
      {/* Space Background Container */}
      <div
        ref={backgroundRef}
        className="fixed inset-0 w-full h-[400vh] z-0"
        style={{
          backgroundImage: `url(${spaceBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
          minHeight: '100vh',
          width: '100%'
        }}
      />

      {/* Gradient Overlay for better text readability */}
      <div className="fixed inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60 z-10"></div>

      {/* Content */}
      <div className="relative z-20 overflow-x-hidden">
        <Header />
        <main className='overflow-x-hidden'>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <About />
            <Projects />
            <Contact />
          </motion.div>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App