import { motion } from 'framer-motion';

interface LogoProps {
    className?: string;
    showText?: boolean;
}

export default function Logo({ className = 'w-full h-full', showText = true }: LogoProps) {
    return (
        <div className={`relative flex items-center justify-center ${className}`}>
            <svg
                viewBox='-30 -30 160 200'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
                className='w-full h-full drop-shadow-[0_0_15px_rgba(57,255,20,0.5)]'
                overflow="visible"
            >
                {/* Glow Background Pulse */}
                <motion.circle
                    cx='50'
                    cy='50'
                    r='40'
                    className='fill-primary/10 blur-2xl'
                    animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />

                {/* --- ICON PART (Scaled Down & Rotating) --- */}
                <g transform="translate(50, 55) scale(0.85) translate(-50, -55)"> {/* Scale down icon around its center */}

                    {/* Rotating Outer Ring */}
                    <motion.g animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}>
                        <circle cx="50" cy="55" r="50" stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="5 5" />
                        <circle cx="50" cy="55" r="50" stroke="#39FF14" strokeWidth="1" strokeDasharray="20 100" strokeOpacity="0.5" />
                    </motion.g>

                    {/* Reverse Rotating Inner Ring */}
                    <motion.g animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }}>
                        <path d="M50 15 A40 40 0 0 1 90 55" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" />
                        <path d="M50 95 A40 40 0 0 1 10 55" stroke="#39FF14" strokeWidth="2" strokeLinecap="round" />
                    </motion.g>

                    {/* Hexagon Shape */}
                    <motion.path
                        d='M50 10 L88.9 32.5 V77.5 L50 100 L11.1 77.5 V32.5 Z' // Centered vertically around roughly 55
                        stroke='currentColor'
                        strokeWidth='3'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                        className='text-white'
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 2, ease: 'easeInOut' }}
                    />

                    {/* Core Network Pulse */}
                    <motion.path
                        d='M50 55 L50 20 M50 55 L80 72.5 M50 55 L20 72.5'
                        stroke='#39FF14'
                        strokeWidth='3'
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                    />

                    {/* Center Core Flash */}
                    <motion.circle
                        cx='50'
                        cy='55'
                        r='5'
                        className='fill-white'
                        animate={{ scale: [1, 1.5, 1], fill: ['#ffffff', '#39FF14', '#ffffff'] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                </g>

                {/* --- TEXT PART (Larger & Overlapping) --- */}
                {showText && (
                    <g transform="translate(0, 115)"> {/* Moved UP to overlap bottom of icon */}
                        {/* Background blur for text readability over icon lines if any */}
                        <defs>
                            <filter x="-20" y="-10" width="140" height="60" id="solid">
                                <feFlood floodColor="#000" floodOpacity="0.6" result="bg" />
                                <feMerge>
                                    <feMergeNode in="bg" />
                                    <feMergeNode in="SourceGraphic" />
                                </feMerge>
                            </filter>
                        </defs>

                        {/* CHEM */}
                        <text
                            x="50"
                            y="0"
                            textAnchor="middle"
                            className="fill-white font-actioness tracking-wider text-[28px] font-bold"
                            style={{ filter: 'drop-shadow(0 4px 4px rgba(0,0,0,0.8))' }}
                        >
                            CHEM
                        </text>
                        {/* TRADING */}
                        <text
                            x="50"
                            y="28"
                            textAnchor="middle"
                            className="fill-primary font-actioness tracking-[0.3em] text-[18px] font-bold"
                            style={{ filter: 'drop-shadow(0 0 8px rgba(57,255,20,0.8))' }}
                        >
                            TRADING
                        </text>
                    </g>
                )}
            </svg>
        </div>
    );
}
