import { motion } from 'framer-motion';
import { Globe, Database, Server } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface NetworkStateProps {
    activeId: string;
    onSelect: (index: number) => void;
    nodes: { id: string; label: string; location: string }[];
}

export default function NetworkState({ activeId, onSelect, nodes }: NetworkStateProps) {
    const { t } = useTranslation();
    // We map the activeId to an index for some logic, but mostly we use ID for matching
    const activeIndex = nodes.findIndex(n => n.id === activeId);

    // Positions for a triangular/network layout in a relative 300x150 SVG space
    // Node 0: Singapore (Bottom Right), Node 1: Rotterdam (Top Left), Node 2: Kazakhstan (Top Right)
    // Adjusting to a linear-ish flow for better horizontal aspect ratio fit
    const NODE_POSITIONS = [
        { x: 250, y: 120 }, // Node A (Singapore)
        { x: 50, y: 50 },   // Node B (Rotterdam)
        { x: 150, y: 30 },  // Node C (Kazakhstan)
    ];

    return (
        <div className="relative w-full h-[180px] md:h-[200px] bg-[#0D1117]/50 rounded-3xl border border-white/5 overflow-hidden backdrop-blur-sm group select-none">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

            {/* Header / Legend */}
            <div className="absolute top-4 left-4 flex items-center gap-2 pointer-events-none">
                <Globe size={12} className="text-primary animate-pulse" />
                <span className="text-[10px] uppercase font-black tracking-widest text-white/50">{t('activities.fieldOps.activeLink')}: <span className="text-white">{activeId}</span></span>
            </div>

            {/* Interactive SVG Layer */}
            <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 150" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <filter id="glow-network">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                    <linearGradient id="line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(57,255,20,0)" />
                        <stop offset="50%" stopColor="rgba(57,255,20,0.5)" />
                        <stop offset="100%" stopColor="rgba(57,255,20,0)" />
                    </linearGradient>
                </defs>

                {/* Connecting Lines */}
                {/* 0 -> 1 */}
                <path d={`M ${NODE_POSITIONS[0].x} ${NODE_POSITIONS[0].y} L ${NODE_POSITIONS[1].x} ${NODE_POSITIONS[1].y}`} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                {/* 1 -> 2 */}
                <path d={`M ${NODE_POSITIONS[1].x} ${NODE_POSITIONS[1].y} L ${NODE_POSITIONS[2].x} ${NODE_POSITIONS[2].y}`} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                {/* 2 -> 0 */}
                <path d={`M ${NODE_POSITIONS[2].x} ${NODE_POSITIONS[2].y} L ${NODE_POSITIONS[0].x} ${NODE_POSITIONS[0].y}`} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

                {/* Active Path Animation (Conditional) */}
                <motion.path
                    d={`M ${NODE_POSITIONS[activeIndex].x} ${NODE_POSITIONS[activeIndex].y} L ${NODE_POSITIONS[(activeIndex + 1) % 3].x} ${NODE_POSITIONS[(activeIndex + 1) % 3].y}`}
                    stroke="url(#line-grad)"
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    filter="url(#glow-network)"
                />

                {/* Data Packets */}
                {nodes.map((_, i) => {
                    const nextIndex = (i + 1) % 3;
                    return (
                        <motion.circle
                            key={`packet-${i}`}
                            r="1.5"
                            fill="#39FF14"
                            filter="url(#glow-network)"
                            initial={{
                                opacity: 0,
                                cx: NODE_POSITIONS[i].x,
                                cy: NODE_POSITIONS[i].y
                            }}
                            animate={{
                                opacity: [0, 1, 0],
                                cx: [NODE_POSITIONS[i].x, NODE_POSITIONS[nextIndex].x],
                                cy: [NODE_POSITIONS[i].y, NODE_POSITIONS[nextIndex].y]
                            }}
                            transition={{
                                duration: 3 + i,
                                repeat: Infinity,
                                ease: "linear",
                                delay: i * 0.5
                            }}
                        />
                    );
                })}

                {/* Clickable Zones & Visual Nodes */}
                {nodes.map((node, i) => {
                    const pos = NODE_POSITIONS[i];
                    const isActive = activeId === node.id;

                    return (
                        <g key={node.id} onClick={() => onSelect(i)} className="cursor-pointer group/node">
                            {/* Pulse Effect for Active */}
                            {isActive && (
                                <motion.circle
                                    cx={pos.x} cy={pos.y} r="8"
                                    fill="none" stroke="#39FF14" strokeWidth="1"
                                    initial={{ scale: 1, opacity: 1 }}
                                    animate={{ scale: 2.5, opacity: 0 }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                />
                            )}

                            {/* Hover Halo */}
                            <circle cx={pos.x} cy={pos.y} r="16" fill="transparent" className="group-hover/node:fill-white/5 transition-colors duration-300" />

                            {/* Core Dot */}
                            <circle
                                cx={pos.x} cy={pos.y} r={isActive ? 4 : 3}
                                fill={isActive ? "#39FF14" : "#4b5563"}
                                className="transition-all duration-500 ease-out"
                                filter={isActive ? "url(#glow-network)" : ""}
                            />

                            {/* Label */}
                            <text
                                x={pos.x} y={pos.y + 12}
                                textAnchor="middle"
                                className={`text-[6px] uppercase font-bold tracking-wider transition-colors duration-300 ${isActive ? 'fill-white' : 'fill-gray-600 group-hover/node:fill-gray-400'}`}
                            >
                                {node.label}
                            </text>
                        </g>
                    );
                })}
            </svg>

            {/* Bottom Status Bar */}
            <div className="absolute bottom-3 right-4 flex items-center gap-3">
                <div className="flex items-center gap-1.5 opacity-60">
                    <Database size={10} className="text-primary" />
                    <span className="text-[8px] text-gray-400 font-mono">{t('activities.fieldOps.dbSync')}</span>
                </div>
                <div className="flex items-center gap-1.5 opacity-60">
                    <Server size={10} className="text-primary" />
                    <span className="text-[8px] text-gray-400 font-mono">{t('activities.fieldOps.latency')}: 24ms</span>
                </div>
            </div>

            {/* Decorative Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-primary/30" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-primary/30" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-primary/30" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-primary/30" />
        </div>
    );
}
