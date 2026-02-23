
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    TrendingUp, Globe, Activity,
    Droplets, Fuel, Plane, Zap, Layers,
    Ship, Train, Warehouse, Factory, ShieldCheck
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import InfrastructureModal from './InfrastructureModal';

// --- SVGs for Donut Charts ---
const DonutChart = ({ percentage, color }: { percentage: number; color: string }) => {
    const radius = 16;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative w-12 h-12 flex items-center justify-center">
            <svg className="transform -rotate-90 w-full h-full">
                <circle
                    cx="24" cy="24" r={radius}
                    stroke="currentColor" strokeWidth="4"
                    fill="transparent" className="text-white/5"
                />
                <motion.circle
                    initial={{ strokeDashoffset: circumference }}
                    whileInView={{ strokeDashoffset: offset }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    cx="24" cy="24" r={radius}
                    stroke={color} strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                />
            </svg>
            <span className="absolute text-[10px] font-bold text-white">{percentage}%</span>
        </div>
    );
};

export default function GeographyMap() {
    const { t } = useTranslation();
    const [activeModal, setActiveModal] = useState<{ id: string; icon: React.ComponentType<{ className?: string; size?: number }> } | null>(null);

    // Left Column: Products
    const products = [
        { id: 'diesel', icon: Droplets, label: t('dashboard.items.diesel') },
        { id: 'gasoline', icon: Fuel, label: t('dashboard.items.gasoline') },
        { id: 'jet', icon: Plane, label: t('dashboard.items.jet') },
        { id: 'lpg', icon: Zap, label: t('dashboard.items.lpg') },
        { id: 'bitumen', icon: Layers, label: t('dashboard.items.bitumen') },
    ];

    // Right Column: Services
    const services = [
        { id: 'trading', icon: TrendingUp, label: t('dashboard.items.trading') },
        { id: 'logistics', icon: Globe, label: t('dashboard.items.logistics') },
        { id: 'storage', icon: Warehouse, label: t('dashboard.items.storage') },
        { id: 'hedging', icon: Activity, label: t('dashboard.items.hedging') },
        { id: 'compliance', icon: ShieldCheck, label: t('dashboard.items.compliance') },
    ];

    // Bottom Row: Process Steps
    const processSteps = [
        {
            id: 1,
            title: t('dashboard.process.sourcing'),
            desc: t('dashboard.process.sourcing_desc'),
            icon: Factory,
            value: 100,
            color: '#39FF14',
            stats: '15+ Refs'
        },
        {
            id: 2,
            title: t('dashboard.process.quality'),
            desc: t('dashboard.process.quality_desc'),
            icon: ShieldCheck,
            value: 100,
            color: '#00FFFF',
            stats: 'ISO 9001'
        },
        {
            id: 3,
            title: t('dashboard.process.rail'),
            desc: t('dashboard.process.rail_desc'),
            icon: Train,
            value: 45,
            color: '#3b82f6',
            stats: '500k Tons'
        },
        {
            id: 4,
            title: t('dashboard.process.sea'),
            desc: t('dashboard.process.sea_desc'),
            icon: Ship,
            value: 80,
            color: '#8b5cf6',
            stats: '1.5M Tons'
        },
        {
            id: 5,
            title: t('dashboard.process.terminals'),
            desc: t('dashboard.process.terminals_desc'),
            icon: Warehouse,
            value: 60,
            color: '#d946ef',
            stats: '5 Hubs'
        },
        {
            id: 6,
            title: t('dashboard.process.distribution'),
            desc: t('dashboard.process.distribution_desc'),
            icon: Globe,
            value: 95,
            color: '#f43f5e',
            stats: '15+ Countries'
        },
    ];

    return (
        <div className='w-full flex flex-col gap-6'>

            {/* --- TOP ZONE: MAP & LISTS --- */}
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[450px]'>

                {/* LEFT COLUMN: PRODUCTS */}
                <div className='hidden lg:flex lg:col-span-2 flex-col justify-center gap-4 py-4'>
                    <div className='flex items-center gap-2 mb-2 px-2'>
                        <div className='w-1 h-4 bg-primary rounded-full' />
                        <h3 className='text-sm font-bold text-white uppercase tracking-wider'>{t('dashboard.products')}</h3>
                    </div>
                    {products.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => setActiveModal({ id: item.id, icon: item.icon })}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Space') {
                                    setActiveModal({ id: item.id, icon: item.icon });
                                }
                            }}
                            className='flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-primary/30 transition-all cursor-pointer group focus:outline-none focus:ring-2 focus:ring-primary/50'
                        >
                            <div className='p-2 rounded-lg bg-[#0D1117] group-hover:bg-primary/20 transition-colors'>
                                <item.icon className='w-4 h-4 text-gray-400 group-hover:text-primary' />
                            </div>
                            <span className='text-xs font-medium text-gray-200 group-hover:text-white'>{item.label}</span>
                        </motion.div>
                    ))}
                </div>

                {/* CENTER: MAP */}
                <div className='lg:col-span-8 relative bg-[#0D1117] rounded-3xl border border-white/5 group shadow-2xl flex items-center justify-center overflow-hidden'>

                    {/* THE COORDINATE MASTER WRAPPER */}
                    <div className="relative w-full aspect-[2/1] max-h-full">

                        {/* Grid & Glow (Background) */}
                        <div className='absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none' />
                        <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.05),transparent_70%)] pointer-events-none' />

                        {/* Map Image Component */}
                        <picture>
                            <source srcSet="/world-map-dots.webp" type="image/webp" />
                            <img
                                src="/world-map-dots.png"
                                alt="World Map Network"
                                className="absolute inset-0 w-full h-full object-fill mix-blend-screen opacity-25 pointer-events-none"
                                style={{ filter: 'invert(1) brightness(1.7) contrast(1.1)' }}
                            />
                        </picture>

                        {/* Mask to hide watermark/logo in the bottom-left */}
                        <div className="absolute bottom-0 left-0 w-24 h-12 bg-[#0D1117] z-10 pointer-events-none" />

                        {/* Interactive Overlay (Routes & SVGs) */}
                        <div className='absolute inset-0 pointer-events-none'>
                            <svg viewBox="0 0 2000 1000" className="w-full h-full drop-shadow-2xl">
                                <defs>
                                    <filter id="glow-map">
                                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                                        <feMerge>
                                            <feMergeNode in="coloredBlur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>

                                {/* 1. Houston -> Rotterdam */}
                                <motion.path d="M 440,420 Q 720,250 1010,310" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round"
                                    initial={{ strokeDashoffset: 50 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 2. Rotterdam -> Dubai */}
                                <motion.path d="M 1010,310 Q 1120,400 1240,480" fill="none" stroke="#00FFFF" strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round"
                                    initial={{ strokeDashoffset: 64 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 3. Dubai -> Singapore */}
                                <motion.path d="M 1240,480 Q 1450,550 1630,620" fill="none" stroke="#00FFFF" strokeWidth="2" strokeDasharray="8 8" strokeLinecap="round"
                                    initial={{ strokeDashoffset: 64 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 4. Singapore -> Tokyo */}
                                <motion.path d="M 1630,620 Q 1700,500 1770,410" fill="none" stroke="#39FF14" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round"
                                    initial={{ strokeDashoffset: 30 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 5. Sao Paulo -> Cape Town */}
                                <motion.path d="M 735,750 Q 950,830 1108,780" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" opacity="0.6"
                                    initial={{ strokeDashoffset: 30 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} />

                                {/* 6. Moscow -> Almaty */}
                                <motion.path d="M 1190,325 L 1410,425" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round"
                                    initial={{ strokeDashoffset: 50 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 7. New York -> London */}
                                <motion.path d="M 570,380 Q 770,250 970,310" fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" opacity="0.4"
                                    initial={{ strokeDashoffset: 30 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />

                                {/* 8. London -> Rotterdam */}
                                <motion.path d="M 970,310 L 1010,310" fill="none" stroke="#f43f5e" strokeWidth="1" strokeDasharray="2 2" strokeLinecap="round" opacity="0.3"
                                    initial={{ strokeDashoffset: 20 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />

                                {/* 9. London -> Geneva */}
                                <motion.path d="M 970,310 L 1000,360" fill="none" stroke="#3b82f6" strokeWidth="1" strokeDasharray="4 4" strokeLinecap="round" opacity="0.3"
                                    initial={{ strokeDashoffset: 20 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />

                                {/* 10. Geneva -> Istanbul */}
                                <motion.path d="M 1000,360 Q 1070,400 1150,430" fill="none" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5 5" strokeLinecap="round" opacity="0.5"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />

                                {/* 11. Istanbul -> Dubai */}
                                <motion.path d="M 1150,430 L 1240,480" fill="none" stroke="#00FFFF" strokeWidth="1.5" strokeDasharray="5 5" strokeLinecap="round" opacity="0.5"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />

                                {/* 12. Mumbai -> Dubai */}
                                <motion.path d="M 1370,520 Q 1300,500 1240,480" fill="none" stroke="#00FFFF" strokeWidth="1.5" strokeDasharray="5 5" strokeLinecap="round" opacity="0.5"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }} />

                                {/* 13. Mumbai -> Singapore */}
                                <motion.path d="M 1370,520 Q 1500,580 1630,620" fill="none" stroke="#00FFFF" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" opacity="0.6"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 14. Shanghai -> Singapore */}
                                <motion.path d="M 1680,420 Q 1650,520 1630,620" fill="none" stroke="#00FFFF" strokeWidth="2" strokeDasharray="6 6" strokeLinecap="round" opacity="0.6"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 15. Shanghai -> Tokyo */}
                                <motion.path d="M 1680,420 L 1770,410" fill="none" stroke="#39FF14" strokeWidth="1.5" strokeDasharray="4 4" strokeLinecap="round" opacity="0.5"
                                    initial={{ strokeDashoffset: 30 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} />

                                {/* 16. Tokyo -> Sydney */}
                                <motion.path d="M 1770,410 Q 1850,600 1710,840" fill="none" stroke="#39FF14" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" opacity="0.7"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 17. Sydney -> Singapore */}
                                <motion.path d="M 1710,840 Q 1670,730 1630,620" fill="none" stroke="#00FFFF" strokeWidth="1.5" strokeDasharray="5 5" strokeLinecap="round" opacity="0.6"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />

                                {/* 18. Moscow -> Rotterdam */}
                                <motion.path d="M 1190,325 Q 1100,280 1010,310" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 5" strokeLinecap="round" opacity="0.6"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} filter="url(#glow-map)" />

                                {/* 19. Almaty -> Shanghai */}
                                <motion.path d="M 1410,425 Q 1540,400 1680,420" fill="none" stroke="#00FFFF" strokeWidth="1.5" strokeDasharray="5 5" strokeLinecap="round" opacity="0.5"
                                    initial={{ strokeDashoffset: 40 }} animate={{ strokeDashoffset: 0 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} />

                            </svg>
                        </div>

                        {/* --- GLOBAL NETWORK MARKERS --- */}
                        {/* Moscow HQ (Pulse) */}
                        <div className="absolute top-[32.5%] left-[59.5%] pointer-events-none z-20">
                            <div className="relative flex items-center justify-center">
                                <div className="w-4 h-4 bg-primary rounded-full shadow-[0_0_20px_#39FF14] animate-pulse z-10" />
                                <div className="absolute -inset-8 border-2 border-primary/30 rounded-full animate-[spin_8s_linear_infinite]" />
                                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-[8px] font-mono font-bold text-primary uppercase tracking-wider bg-black/80 px-2 py-0.5 rounded backdrop-blur-md border border-primary/30">{t('dashboard.hq')}</div>
                            </div>
                        </div>

                        {/* Hubs Data */}
                        {[
                            { id: 'rotterdam', x: 50.5, y: 31.0, label: 'Rotterdam', type: 'Storage', color: '#d946ef' },
                            { id: 'geneva', x: 50.0, y: 36.0, label: 'Geneva', type: 'Trading', color: '#3b82f6' },
                            { id: 'london', x: 48.5, y: 31.0, label: 'London', type: 'Compliance', color: '#f43f5e' },
                            { id: 'dubai', x: 62.0, y: 48.0, label: 'Dubai', type: 'Logistics', color: '#00FFFF' },
                            { id: 'houston', x: 22.0, y: 42.0, label: 'Houston', type: 'Trading', color: '#3b82f6' },
                            { id: 'singapore', x: 81.5, y: 62.0, label: 'Singapore', type: 'Storage', color: '#d946ef' },
                            { id: 'shanghai', x: 84.0, y: 42.0, label: 'Shanghai', type: 'Logistics', color: '#00FFFF' },
                            { id: 'tokyo', x: 88.5, y: 41.0, label: 'Tokyo', type: 'Sales', color: '#39FF14' },
                            { id: 'mumbai', x: 68.5, y: 52.0, label: 'Mumbai', type: 'Logistics', color: '#00FFFF' },
                            { id: 'capetown', x: 55.4, y: 78.0, label: 'Cape Town', type: 'Logistics', color: '#00FFFF' },
                            { id: 'saopaulo', x: 36.75, y: 75.0, label: 'Sao Paulo', type: 'Trading', color: '#3b82f6' },
                            { id: 'newyork', x: 28.5, y: 38.0, label: 'New York', type: 'Compliance', color: '#f43f5e' },
                            { id: 'istanbul', x: 57.5, y: 43.0, label: 'Istanbul', type: 'Logistics', color: '#00FFFF' },
                            { id: 'almaty', x: 70.5, y: 42.5, label: 'Almaty', type: 'Logistics', color: '#00FFFF' },
                            { id: 'sydney', x: 85.5, y: 84.0, label: 'Sydney', type: 'Sales', color: '#39FF14' },
                        ].map((hub) => (
                            <div
                                key={hub.id}
                                className="absolute z-10 group cursor-pointer"
                                style={{ left: `${hub.x}%`, top: `${hub.y}%` }}
                            >
                                <div className="relative -ml-1 -mt-1 flex items-center justify-center">
                                    {/* Dot */}
                                    <div className="w-2 h-2 rounded-full shadow-[0_0_10px_currentColor] transition-all duration-300 group-hover:scale-150" style={{ backgroundColor: hub.color }} />

                                    {/* Ripple (visible on hover) */}
                                    <div className="absolute inset-0 rounded-full animate-ping opacity-0 group-hover:opacity-50" style={{ backgroundColor: hub.color }} />

                                    {/* Label */}
                                    <div className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#0D1117]/80 border border-white/5 px-2 py-0.5 rounded text-[9px] text-white whitespace-nowrap opacity-100 transition-all pointer-events-none flex flex-col items-start z-50">
                                        <span className="font-bold leading-none">{hub.label}</span>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Title Overlay */}
                        <div className='absolute top-6 left-8 pointer-events-none max-w-sm'>
                            <h2 className='text-3xl font-actioness text-white'>{t('dashboard.title')}</h2>
                            <div className='flex items-center gap-2 mt-1'>
                                <div className='w-2 h-2 rounded-full bg-green-500 animate-pulse' />
                                <span className='text-[10px] font-mono text-green-500 uppercase tracking-widest'>{t('dashboard.status')}</span>
                            </div>
                            <p className='text-[10px] text-gray-400 mt-2 font-mono leading-relaxed opacity-70'>
                                {t('dashboard.description')}
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: SERVICES */}
                <div className='hidden lg:flex lg:col-span-2 flex-col justify-center gap-4 py-4'>
                    <div className='flex items-center gap-2 mb-2 px-2 justify-end'>
                        <h3 className='text-sm font-bold text-white uppercase tracking-wider'>{t('dashboard.services')}</h3>
                        <div className='w-1 h-4 bg-blue-500 rounded-full' />
                    </div>
                    {services.map((item, i) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => setActiveModal({ id: item.id, icon: item.icon })}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === 'Space') {
                                    setActiveModal({ id: item.id, icon: item.icon });
                                }
                            }}
                            className='flex flex-row-reverse items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-blue-500/30 transition-all cursor-pointer group text-right focus:outline-none focus:ring-2 focus:ring-blue-500/50'
                        >
                            <div className='p-2 rounded-lg bg-[#0D1117] group-hover:bg-blue-500/20 transition-colors'>
                                <item.icon className='w-4 h-4 text-gray-400 group-hover:text-blue-500' />
                            </div>
                            <span className='text-xs font-medium text-gray-200 group-hover:text-white'>{item.label}</span>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* --- BOTTOM ZONE: INFOGRAPHIC BARS --- */}
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4'>
                {processSteps.map((step, index) => (
                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className='relative h-[220px] rounded-2xl bg-[#0D1117]/80 border border-white/5 overflow-hidden group hover:bg-[#0D1117] transition-all'
                    >
                        {/* Top Color Line */}
                        <div className='h-1 w-full' style={{ backgroundColor: step.color }} />

                        <div className='p-5 flex flex-col h-full justify-between items-center text-center'>

                            {/* Icon */}
                            <div className='w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-2 group-hover:scale-110 transition-transform' style={{ color: step.color }}>
                                <step.icon size={20} />
                            </div>

                            {/* Text */}
                            <div>
                                <h4 className='text-white font-bold text-sm mb-1 uppercase tracking-tight'>{step.title}</h4>
                                <p className='text-[10px] text-gray-400 font-mono'>{step.desc}</p>
                            </div>

                            {/* Chart & Stats */}
                            <div className='mt-2 flex flex-col items-center gap-2'>
                                <DonutChart percentage={step.value} color={step.color} />
                                <span className='text-xs font-bold' style={{ color: step.color }}>{step.stats}</span>
                            </div>

                        </div>

                        {/* Hover Glow */}
                        <div
                            className='absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none'
                            style={{ background: `radial-gradient(circle at center, ${step.color}, transparent)` }}
                        />
                    </motion.div>
                ))}
            </div>

            {/* Infrastructure Modal */}
            <InfrastructureModal
                isOpen={!!activeModal}
                onClose={() => setActiveModal(null)}
                itemId={activeModal?.id ?? null}
                icon={activeModal?.icon}
            />

        </div >
    );
}
