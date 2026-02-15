import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    CheckCircle2,
    Zap,
    TrendingUp,
    MapPin,
    Package,
    ArrowUpRight,
    Trophy
} from 'lucide-react';
import Globe from 'react-globe.gl';
import SEO from '@/components/seo/SEO';
import { useModal } from '@/shared/providers/ModalContext';

const deals = [
    {
        id: 'rt-001',
        title: 'Rotterdam Strategic Corridor',
        location: 'Netherlands',
        city: 'Rotterdam',
        lat: 51.9244,
        lng: 4.4777,
        product: 'LPG Mix (SPBT)',
        volume: '45,000 MT',
        value: 'Premium',
        status: 'Realized',
        challenge: 'Navigating highly volatile rail-to-ship logistical bottlenecks during peak winter demand.',
        solution: 'Implemented exclusive storage node allocation with real-time pressure monitoring.',
        outcome: 'Zero delay delivery with a 4.2% reduction in demurrage costs.',
        color: '#39FF14',
        image: 'https://images.unsplash.com/photo-1590487988256-9ed24133863e?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'sg-002',
        title: 'Singapore Maritime Hub',
        location: 'Singapore',
        city: 'Singapore',
        lat: 1.3521,
        lng: 103.8198,
        product: 'Diesel Euro-5',
        volume: '120,000 MT',
        value: 'High-Scale',
        status: 'Realized',
        challenge: 'Ensuring strict compliance with local environmental standards for high-sulfur fuel replacement.',
        solution: 'Customized blending protocol at sea-level hubs with blockchain auditing.',
        outcome: 'Strategic certification as Tier 1 green supplier for regional maritime fleets.',
        color: '#3b82f6',
        image: 'https://images.unsplash.com/photo-1524311588120-e40939d07062?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'hs-003',
        title: 'Houston Energy Transit',
        location: 'USA',
        city: 'Houston',
        lat: 29.7604,
        lng: -95.3698,
        product: 'Methanol',
        volume: '85,000 MT',
        value: 'Strategic',
        status: 'Realized',
        challenge: 'Intermodal transfer synchronization between rail and Gulf Coast terminals.',
        solution: 'Predictive ETA modeling integrated with port authority scheduling.',
        outcome: 'Optimized turnaround time by 18% compared to industry benchmarks.',
        color: '#a855f7',
        image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'tk-004',
        title: 'Tokyo Industrial Supply',
        location: 'Japan',
        city: 'Tokyo',
        lat: 35.6762,
        lng: 139.6503,
        product: 'Caustic Soda',
        volume: '12,500 MT',
        value: 'Quality-First',
        status: 'Realized',
        challenge: 'Maintaining high chemical purity during multi-leg transit across Asian maritime routes.',
        solution: 'Controlled atmosphere container tracking with smart sensor alerts.',
        outcome: '100% purity retention on arrival, securing long-term supply contract.',
        color: '#f59e0b',
        image: 'https://images.unsplash.com/photo-1493946740624-77ba1ca95e7c?auto=format&fit=crop&q=80&w=800'
    }
];

export default function DealsArchive() {
    const [selectedDeal, setSelectedDeal] = useState<typeof deals[0] | null>(null);
    const [hoveredDeal, setHoveredDeal] = useState<typeof deals[0] | null>(null);
    const globeEl = useRef<any>(null);
    const { setModalOpen } = useModal();

    // Notify global modal state
    useEffect(() => {
        if (selectedDeal) {
            setModalOpen(true);
        } else {
            setModalOpen(false);
        }
        return () => setModalOpen(false);
    }, [selectedDeal, setModalOpen]);

    const globeData = useMemo(() => deals.map(d => ({
        lat: d.lat,
        lng: d.lng,
        size: 0.1,
        color: d.color,
        label: d.city,
        data: d
    })), []);

    return (
        <div className='min-h-screen pb-24 bg-[#0D1117] relative overflow-hidden'>
            <SEO title="Success Portfolio | Chem Trading" description="Archive of global high-value realized transactions." url="/archive" />

            {/* Premium Background Elements */}
            <div className='absolute inset-0 z-0 pointer-events-none'>
                <div className='absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[150px]' />
                <div className='absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/5 rounded-full blur-[150px]' />
            </div>

            <div className='container mx-auto px-6 relative z-10 pt-[180px] md:pt-[200px]'>
                {/* 1. Header Section */}
                <div className='flex flex-col md:flex-row items-end justify-between mb-20 gap-8'>
                    <div className='max-w-3xl'>
                        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary font-mono text-[10px] font-black uppercase tracking-widest mb-6'>
                            <Trophy size={14} /> Global Success Portfolio
                        </div>
                        <h1 className='text-5xl md:text-8xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-12'>
                            Archive Of <br />
                            <span className='text-primary neon-text-lg'>Strategic Deals</span>
                        </h1>
                        <p className='text-xl text-gray-400 font-parker leading-relaxed'>
                            A definitive showcase of our most complex and successful global transactions.
                            Transparency as a service, success as a standard.
                        </p>
                    </div>
                </div>

                {/* 2. 3D Globe Section */}
                <div className='relative h-[600px] w-full rounded-[64px] overflow-hidden glass-heavy mb-24 border border-white/5'>
                    <div className='absolute inset-0 z-0'>
                        <Globe
                            ref={globeEl}
                            globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
                            bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                            backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
                            pointsData={globeData}
                            pointColor="color"
                            pointAltitude={0.1}
                            pointRadius={0.5}
                            pointsMerge={true}
                            pointLabel="label"
                            onPointHover={(point: any) => setHoveredDeal(point ? point.data : null)}
                            onPointClick={(point: any) => setSelectedDeal(point.data)}
                            width={1200}
                            height={600}
                            backgroundColor="rgba(0,0,0,0)"
                        />
                    </div>

                    {/* Globe Overlay Info */}
                    <div className='absolute top-10 left-10 p-8 rounded-3xl glass backdrop-blur-xl border border-white/10 max-w-xs'>
                        <h3 className='text-sm font-black uppercase tracking-widest text-primary mb-2'>Intelligence Hub</h3>
                        <p className='text-xs text-gray-400 font-parker leading-relaxed'>
                            Explore our global footprint. Each node represents a realized high-scale logistical miracle.
                        </p>
                    </div>

                    <AnimatePresence>
                        {hoveredDeal && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                                animate={{ opacity: 1, scale: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9, x: 20 }}
                                className='absolute bottom-10 right-10 p-6 rounded-3xl glass border border-primary/30 z-20 w-80'
                            >
                                <div className='flex items-center gap-3 mb-4'>
                                    <div className='w-2 h-2 rounded-full animate-pulse' style={{ backgroundColor: hoveredDeal.color }} />
                                    <span className='text-[10px] font-black uppercase tracking-widest text-white/50'>{hoveredDeal.city} Hub</span>
                                </div>
                                <h4 className='text-xl font-bold text-white font-actioness mb-2'>{hoveredDeal.title}</h4>
                                <div className='grid grid-cols-2 gap-4 mt-6 border-t border-white/10 pt-4'>
                                    <div>
                                        <div className='text-[8px] text-gray-500 uppercase font-black'>Volume</div>
                                        <div className='text-sm font-bold text-white'>{hoveredDeal.volume}</div>
                                    </div>
                                    <div>
                                        <div className='text-[8px] text-gray-500 uppercase font-black'>Product</div>
                                        <div className='text-sm font-bold text-white'>{hoveredDeal.product}</div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* 3. Success Card Grid */}
                <div className='grid md:grid-cols-2 gap-8 mb-32'>
                    {deals.map((deal, idx) => (
                        <motion.div
                            key={deal.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className='group p-1 rounded-[48px] bg-gradient-to-br from-white/10 to-transparent hover:from-primary/20 transition-all duration-500'
                        >
                            <div className='p-12 rounded-[46px] bg-[#0D1117]/90 h-full relative overflow-hidden flex flex-col'>
                                <div className='flex items-start justify-between mb-12'>
                                    <div>
                                        <div className='flex items-center gap-2 text-primary mb-2'>
                                            <MapPin size={14} />
                                            <span className='text-[10px] font-black uppercase tracking-widest'>{deal.city}, {deal.location}</span>
                                        </div>
                                        <h3 className='text-3xl font-bold text-white font-actioness group-hover:text-primary transition-colors'>{deal.title}</h3>
                                    </div>
                                    <div className='px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-tighter'>
                                        {deal.value} Deal
                                    </div>
                                </div>

                                <div className='grid grid-cols-2 gap-12 mb-12'>
                                    <div className='space-y-4'>
                                        <div className='flex items-center gap-2 text-gray-500 font-mono text-[10px] uppercase tracking-widest'>
                                            <Package size={12} /> Resource
                                        </div>
                                        <div className='text-lg font-bold text-white'>{deal.product}</div>
                                    </div>
                                    <div className='space-y-4'>
                                        <div className='flex items-center gap-2 text-gray-500 font-mono text-[10px] uppercase tracking-widest'>
                                            <TrendingUp size={12} /> Scale
                                        </div>
                                        <div className='text-lg font-bold text-white'>{deal.volume}</div>
                                    </div>
                                </div>

                                <div className='mt-auto pt-12 border-t border-white/5'>
                                    <div className='flex items-center justify-between'>
                                        <div className='flex items-center gap-2 text-primary font-bold uppercase text-[10px] tracking-widest'>
                                            <CheckCircle2 size={14} /> {deal.status}
                                        </div>
                                        <button
                                            onClick={() => setSelectedDeal(deal)}
                                            className='flex items-center gap-2 text-white font-black uppercase text-xs tracking-[0.2em] group/btn hover:text-primary transition-colors'
                                        >
                                            View Analysis <ArrowUpRight size={18} className='group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform' />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 4. Final Strategic CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className='relative p-20 rounded-[64px] bg-primary text-background text-center overflow-hidden'
                >
                    <div className='absolute top-0 left-0 w-full h-full bg-[url("/grid.svg")] opacity-10 pointer-events-none' />
                    <div className='relative z-10'>
                        <h2 className='text-5xl md:text-7xl font-bold mb-8 font-actioness uppercase tracking-tighter'>
                            Scale Your <br /> Success
                        </h2>
                        <p className='text-xl font-parker max-w-2xl mx-auto mb-16 opacity-80'>
                            Join the ranks of global partners who have leveraged our logistical intelligence.
                            Ready to architect your next strategic corridor?
                        </p>
                        <button className='px-16 py-8 rounded-[32px] bg-background text-primary font-black uppercase tracking-[0.3em] text-sm hover:bg-white hover:text-background transition-all shadow-2xl'>
                            Become a Partner
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Deal Deep Dive Modal */}
            <AnimatePresence>
                {selectedDeal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className='fixed inset-0 z-[100] flex items-center justify-center p-6 bg-background/95 backdrop-blur-2xl'
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className='w-full max-w-5xl glass-heavy rounded-[64px] overflow-hidden p-0 relative border border-white/10 mt-[50px] flex flex-col lg:flex-row'
                        >
                            {/* Hero Visual Section */}
                            <div className="w-full lg:w-2/5 h-[300px] lg:h-auto relative overflow-hidden group">
                                <img
                                    src={selectedDeal.image}
                                    alt={selectedDeal.title}
                                    className="absolute inset-0 w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0D1117] via-transparent to-transparent" />
                                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />

                                <div className="absolute bottom-8 left-8">
                                    <div className="text-[10px] font-black tracking-widest text-primary uppercase mb-2">Location Node</div>
                                    <div className="text-2xl font-bold text-white font-actioness">{selectedDeal.city} Hub</div>
                                </div>
                            </div>

                            <div className="flex-1 p-16 relative">
                                <button
                                    onClick={() => setSelectedDeal(null)}
                                    className='absolute top-10 right-10 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors uppercase font-mono text-xs z-30'
                                >
                                    Close
                                </button>

                                <div className='grid lg:grid-cols-2 gap-20'>
                                    <div>
                                        <div className='flex items-center gap-4 text-primary mb-8'>
                                            <Zap size={24} />
                                            <span className='font-mono font-black uppercase text-xs tracking-widest'>Case Analysis: {selectedDeal.id}</span>
                                        </div>
                                        <h2 className='text-4xl md:text-6xl font-bold text-white mb-8 font-actioness leading-[0.9]'>{selectedDeal.title}</h2>
                                        <div className='flex items-center gap-6 mb-12'>
                                            <div className='p-4 rounded-2xl bg-white/5 border border-white/5 text-center px-8'>
                                                <div className='text-[8px] text-gray-500 uppercase font-black mb-1'>Volume</div>
                                                <div className='text-xl font-bold text-white'>{selectedDeal.volume}</div>
                                            </div>
                                            <div className='p-4 rounded-2xl bg-white/5 border border-white/5 text-center px-8'>
                                                <div className='text-[8px] text-gray-500 uppercase font-black mb-1'>Region</div>
                                                <div className='text-xl font-bold text-white'>{selectedDeal.city}</div>
                                            </div>
                                        </div>
                                        <button className='w-full py-6 rounded-[24px] bg-primary text-background font-black uppercase tracking-widest text-sm hover:bg-white transition-all'>
                                            Initiate Similar Trade
                                        </button>
                                    </div>

                                    <div className='space-y-12'>
                                        <div className='relative pl-12'>
                                            <div className='absolute left-0 top-0 text-white/10 font-actioness text-6xl'>01</div>
                                            <h3 className='text-primary font-black uppercase text-xs tracking-widest mb-4'>The Challenge</h3>
                                            <p className='text-gray-300 font-parker text-lg leading-relaxed'>{selectedDeal.challenge}</p>
                                        </div>
                                        <div className='relative pl-12'>
                                            <div className='absolute left-0 top-0 text-white/10 font-actioness text-6xl'>02</div>
                                            <h3 className='text-primary font-black uppercase text-xs tracking-widest mb-4'>The Solution</h3>
                                            <p className='text-gray-300 font-parker text-lg leading-relaxed'>{selectedDeal.solution}</p>
                                        </div>
                                        <div className='relative pl-12 border-l-2 border-primary pt-2'>
                                            <div className='absolute left-0 top-0 -translate-x-1/2 w-4 h-4 bg-primary rounded-full blur-sm' />
                                            <h3 className='text-primary font-black uppercase text-xs tracking-widest mb-4'>The Outcome</h3>
                                            <p className='text-white font-parker text-xl font-bold leading-relaxed'>{selectedDeal.outcome}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
