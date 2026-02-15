import React, { useState, useRef } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';

interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    degree?: number;
}

export default function TiltCard({ children, className = '', degree = 15 }: TiltCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [`${degree}deg`, `-${degree}deg`]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [`-${degree}deg`, `${degree}deg`]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        x.set(0);
        y.set(0);
    };

    return (
        <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            className={`relative transform-gpu ${className}`}
            style={{
                perspective: '1000px',
            }}
        >
            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: 'preserve-3d',
                }}
                animate={{
                    scale: isHovered ? 1.05 : 1,
                }}
                transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 20,
                }}
                className="w-full h-full relative group"
            >
                {/* Holographic Base & Scanlines */}
                <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden rounded-[inherit]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.1)_0%,transparent_70%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
                </div>

                {/* Dynamic Lighting / Glow */}
                <motion.div
                    className="absolute inset-x-0 inset-y-0 z-10 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{
                        background: useTransform(
                            [mouseXSpring, mouseYSpring],
                            ([x, y]) => {
                                const posX = (x as number + 0.5) * 100;
                                const posY = (y as number + 0.5) * 100;
                                return `radial-gradient(circle at ${posX}% ${posY}%, rgba(57, 255, 20, 0.25) 0%, transparent 60%)`;
                            }
                        ),
                    }}
                />

                {/* Content Container with depth */}
                <div
                    className="relative z-20 h-full w-full"
                    style={{ transform: 'translateZ(40px)' }}
                >
                    {children}
                </div>

                {/* Floating Reflection */}
                <motion.div
                    className="absolute inset-0 z-30 pointer-events-none border border-white/10 rounded-[inherit]"
                    style={{
                        transform: 'translateZ(60px)',
                        opacity: isHovered ? 0.3 : 0
                    }}
                />
            </motion.div>
        </div>
    );
}
