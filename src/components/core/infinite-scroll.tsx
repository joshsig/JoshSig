import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Button } from '@/components/ui/button';
import { Meteors } from '@/components/ui/meteors';
import { Github } from 'lucide-react';

interface Project {
    title: string;
    description: string;
    technologies: string[];
    image: string;
    github: string;
    live?: string;
}

interface InfiniteScrollItem {
    content: React.ReactNode;
}

interface InfiniteScrollProps {
    width?: string;
    maxHeight?: string;
    negativeMargin?: string;
    items?: InfiniteScrollItem[];
    projects?: Project[];
    itemMinHeight?: number;
    isTilted?: boolean;
    tiltDirection?: 'left' | 'right';
    autoplay?: boolean;
    autoplaySpeed?: number;
    autoplayDirection?: 'down' | 'up';
    pauseOnHover?: boolean;
}

const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
    width = '30rem',
    maxHeight = '100%',
    negativeMargin = '-0.5em',
    items = [],
    projects = [],
    itemMinHeight = 150,
    isTilted = false,
    tiltDirection = 'left',
    autoplay = false,
    autoplaySpeed = 0.5,
    autoplayDirection = 'down',
    pauseOnHover = false
}) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isDesktop, setIsDesktop] = useState(false);

    // Check if device is desktop on mount and resize
    useEffect(() => {
        const checkIsDesktop = () => {
            setIsDesktop(window.innerWidth >= 768); // md breakpoint
        };

        checkIsDesktop();
        window.addEventListener('resize', checkIsDesktop);

        return () => window.removeEventListener('resize', checkIsDesktop);
    }, []);

    const getTiltTransform = (): string => {
        // Only apply tilt on desktop
        if (!isTilted || !isDesktop) return 'none';
        return tiltDirection === 'left'
            ? 'rotateX(15deg) rotateZ(-15deg)'
            : 'rotateX(15deg) rotateZ(15deg)';
    };

    // Project card component
    const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
        <div className="relative h-fit w-full bg-black/40 backdrop-blur-sm border border-white/30 shadow-xl rounded-lg overflow-hidden group hover:shadow-2xl transition-all duration-300">
            <Meteors number={20} />

            <div className="relative z-10 p-6">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden mb-6">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                <h3 className="text-xl font-semibold text-white drop-shadow-lg mb-3 font-exo">{project.title}</h3>
                <p className="text-base text-white/80 drop-shadow-md mb-6 font-inter">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex">
                    <Button
                        variant="outline"
                        size="sm"
                        asChild
                        className="w-full"
                    >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github size={16} className="mr-2" />
                            View Repository
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    );

    // Combine items and projects, then duplicate for seamless looping
    const baseItems = [
        ...items,
        ...projects.map(project => ({ content: <ProjectCard project={project} /> }))
    ];

    // Create multiple copies for seamless infinite scroll
    const allItems = [...baseItems, ...baseItems, ...baseItems];

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        if (allItems.length === 0) return;

        const divItems = gsap.utils.toArray<HTMLDivElement>(container.children);
        if (!divItems.length) return;

        const firstItem = divItems[0];
        const itemStyle = getComputedStyle(firstItem);
        const itemHeight = firstItem.offsetHeight;
        const itemMarginTop = parseFloat(itemStyle.marginTop) || 0;
        const totalItemHeight = itemHeight + itemMarginTop;

        // Calculate height for one set of base items
        const baseItemCount = baseItems.length;
        const baseSetHeight = itemHeight * baseItemCount + itemMarginTop * (baseItemCount - 1);

        divItems.forEach((child, i) => {
            const y = i * totalItemHeight + baseSetHeight; // Start from a positive position
            gsap.set(child, { y });
        });

        // User scrolling removed - only autoplay functionality remains

        let rafId: number;
        if (autoplay) {
            const directionFactor = autoplayDirection === 'down' ? 1 : -1;
            const speedPerFrame = autoplaySpeed * directionFactor;

            const tick = () => {
                divItems.forEach(child => {
                    const currentY = gsap.getProperty(child, "y") as number;
                    const newY = currentY + speedPerFrame;

                    // Check if we need to reset to beginning
                    if (newY <= -baseSetHeight) {
                        gsap.set(child, { y: newY + baseSetHeight });
                    } else {
                        gsap.set(child, { y: newY });
                    }
                });
                rafId = requestAnimationFrame(tick);
            };

            rafId = requestAnimationFrame(tick);

            if (pauseOnHover) {
                const stopTicker = () => rafId && cancelAnimationFrame(rafId);
                const startTicker = () => {
                    rafId = requestAnimationFrame(tick);
                };

                container.addEventListener('mouseenter', stopTicker);
                container.addEventListener('mouseleave', startTicker);

                return () => {
                    stopTicker();
                    container.removeEventListener('mouseenter', stopTicker);
                    container.removeEventListener('mouseleave', startTicker);
                };
            } else {
                return () => {
                    rafId && cancelAnimationFrame(rafId);
                };
            }
        }

        return () => {
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [allItems, autoplay, autoplaySpeed, autoplayDirection, pauseOnHover, isTilted, tiltDirection, negativeMargin, isDesktop]);

    return (
        <>
            <style>
                {`
          .infinite-scroll-wrapper {
            max-height: ${maxHeight};
            display: flex;
            justify-content: center;
            align-items: center;
            overflow-x: visible;
            overflow-y: hidden;
            position: relative;
            min-width: -webkit-fill-available;
            mask: linear-gradient(
              to bottom,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            );
            -webkit-mask: linear-gradient(
              to bottom,
              transparent 0%,
              black 10%,
              black 90%,
              transparent 100%
            );
          }

          .infinite-scroll-container {
            width: ${width};
            position: relative;
            overflow: visible;
          }

          .infinite-scroll-item {
            height: ${itemMinHeight}px;
            margin-top: ${negativeMargin};
          }
        `}
            </style>

            <div className="infinite-scroll-wrapper" ref={wrapperRef}>
                <div
                    className="infinite-scroll-container"
                    ref={containerRef}
                    style={{
                        transform: getTiltTransform(),
                        transformOrigin: 'center center'
                    }}
                >
                    {allItems.map((item, i) => (
                        <div className="infinite-scroll-item" key={i}>
                            {item.content}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default InfiniteScroll;
