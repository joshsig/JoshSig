import { useEffect, useRef } from 'react'

export const useParallaxScroll = () => {
    const backgroundRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleScroll = () => {
            if (backgroundRef.current) {
                const scrolled = window.pageYOffset
                const rate = scrolled * -0.5
                backgroundRef.current.style.transform = `translateY(${rate}px)`
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return backgroundRef
}
