import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

interface TextLoopProps {
    children: React.ReactNode[]
    className?: string
    variants?: {
        initial?: any
        animate?: any
        exit?: any
    }
    interval?: number
}

export const TextLoop: React.FC<TextLoopProps> = ({
    children,
    className = '',
    variants = {
        initial: { y: 20, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        exit: { y: -20, opacity: 0 },
    },
    interval = 2000,
}) => {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        if (children.length <= 1) return

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % children.length)
        }, interval)

        return () => clearInterval(timer)
    }, [children.length, interval])

    if (children.length === 0) return null
    if (children.length === 1) return <span className={className}>{children[0]}</span>

    return (
        <div className={`relative inline-block ${className}`}>
            <AnimatePresence mode="wait">
                <motion.span
                    key={currentIndex}
                    initial={variants.initial}
                    animate={variants.animate}
                    exit={variants.exit}
                    className="inline-block text-white text-4xl md:text-5xl lg:text-6xl font-bold"
                >
                    {children[currentIndex]}
                </motion.span>
            </AnimatePresence>
        </div>
    )
}
