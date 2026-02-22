import { useState, useEffect } from 'react';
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
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import SEO from '@/components/seo/SEO';
import { useModal } from '@/shared/providers/ModalContext';

const deals = [
    {
        id: 'rt-001',
        key: 'rt',
        location: 'Netherlands',
        city: 'Rotterdam',
        lat: 51.9244,
        lng: 4.4777,
        product: 'LPG Mix (SPBT)',
        volume: '45,000 MT',
        value: 'Premium',
        status: 'Realized',
        color: '#39FF14',
        image: '/images/hero/logistics.webp'
    },
    {
        id: 'sg-002',
        key: 'sg',
        location: 'Singapore',
        city: 'Singapore',
        lat: 1.3521,
        lng: 103.8198,
        product: 'Diesel Euro-5',
        volume: '120,000 MT',
        value: 'High-Scale',
        status: 'Realized',
        color: '#3b82f6',
        image: '/images/hero/ship_day.webp'
    },
    {
        id: 'hs-003',
        key: 'hs',
        location: 'USA',
        city: 'Houston',
        lat: 29.7604,
        lng: -95.3698,
        product: 'Methanol',
        volume: '85,000 MT',
        value: 'Strategic',
        status: 'Realized',
        color: '#a855f7',
        image: '/images/hero/rail.webp'
    },
    {
        id: 'tk-004',
        key: 'tk',
        location: 'Japan',
        city: 'Tokyo',
        lat: 35.6762,
        lng: 139.6503,
        product: 'Caustic Soda',
        volume: '12,500 MT',
        value: 'Quality-First',
        status: 'Realized',
        color: '#f59e0b',
        image: '/images/hero/tanks.webp'
    }
];

export default function DealsArchive() {
    const { t, i18n } = useTranslation();
    const [selectedDeal, setSelectedDeal] = useState<typeof deals[0] | null>(null);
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

    if (!i18n.isInitialized) return null;

    return (
        <div className='min-h-screen pb-24 bg-[#0D1117] relative overflow-hidden'>
            <SEO title={`${t('archive.title')} | Chem Trading`} description={t('archive.description')} url="/archive" />

            {/* Premium Background Elements */}
            <div className='absolute inset-0 z-0 pointer-events-none'>
                <div className='absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[150px]' />
                <div className='absolute bottom-0 left-0 w-1/2 h-1/2 bg-blue-500/5 rounded-full blur-[150px]' />
            </div>

            <div className='container mx-auto px-6 relative z-10 pt-[180px] md:pt-[200px]'>
                {/* 1. Header Section */}
                <div className='flex flex-col items-center text-center mb-20'>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary font-mono text-[10px] font-black uppercase tracking-widest mb-6'
                    >
                        <Trophy size={14} /> {t('archive.portfolio_badge')}
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className='text-4xl md:text-6xl lg:text-7xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white mb-8'
                    >
                        {t('archive.title')}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className='text-xl text-gray-400 font-parker leading-relaxed max-w-2xl'
                    >
                        {t('archive.description')}
                    </motion.p>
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
                            whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            className='group p-1 rounded-[48px] bg-gradient-to-br from-white/10 to-transparent hover:from-primary/20 transition-all duration-500 shadow-[0_0_50px_rgba(57,255,20,0.05)] hover:shadow-[0_0_50px_rgba(57,255,20,0.15)]'
                        >
                            <div className='p-12 rounded-[46px] bg-[#0D1117]/95 h-full relative overflow-hidden flex flex-col backdrop-blur-sm'>
                                <div className='flex items-start justify-between mb-12'>
                                    <div>
                                        <div className='flex items-center gap-2 text-primary mb-2'>
                                            <MapPin size={14} />
                                            <span className='text-[10px] font-black uppercase tracking-widest'>{deal.city}, {deal.location}</span>
                                        </div>
                                        <h3 className='text-3xl font-bold text-white font-actioness group-hover:text-primary transition-colors neon-text-sm'>{t(`archive.cases.${deal.key}.title`)}</h3>
                                    </div>
                                    <div className='px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-tighter'>
                                        {deal.value}
                                    </div>
                                </div>

                                <div className='grid grid-cols-2 gap-12 mb-12'>
                                    <div className='space-y-4'>
                                        <div className='flex items-center gap-2 text-gray-500 font-mono text-[10px] uppercase tracking-widest'>
                                            <Package size={12} /> {t('archive.resource')}
                                        </div>
                                        <div className='text-lg font-bold text-white'>{deal.product}</div>
                                    </div>
                                    <div className='space-y-4'>
                                        <div className='flex items-center gap-2 text-gray-500 font-mono text-[10px] uppercase tracking-widest'>
                                            <TrendingUp size={12} /> {t('archive.volume')}
                                        </div>
                                        <div className='text-lg font-bold text-white'>{deal.volume}</div>
                                    </div>
                                </div>

                                <div className='mt-auto pt-12 border-t border-white/5'>
                                    <div className='flex items-center justify-between'>
                                        <div className='flex items-center gap-2 text-primary font-bold uppercase text-[10px] tracking-widest'>
                                            <CheckCircle2 size={14} /> {t('archive.realized')}
                                        </div>
                                        <button
                                            onClick={() => setSelectedDeal(deal)}
                                            className='flex items-center gap-2 text-white font-black uppercase text-xs tracking-[0.2em] group/btn hover:text-primary transition-colors'
                                        >
                                            {t('archive.view_analysis')} <ArrowUpRight size={18} className='group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform' />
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
                    className='relative p-20 rounded-[64px] bg-primary text-background text-center overflow-hidden shadow-[0_0_80px_rgba(57,255,20,0.3)]'
                >
                    <div className='absolute top-0 left-0 w-full h-full bg-[url("/grid.svg")] opacity-10 pointer-events-none' />
                    <div className='relative z-10'>
                        <h2 className='text-5xl md:text-7xl font-bold mb-8 font-actioness uppercase tracking-tighter'>
                            {t('archive.scale_title')}
                        </h2>
                        <p className='text-xl font-parker max-w-2xl mx-auto mb-16 opacity-80'>
                            {t('archive.scale_desc')}
                        </p>
                        <Link
                            to='/#contact-form'
                            className='inline-block px-16 py-8 rounded-[32px] bg-background text-primary font-black uppercase tracking-[0.3em] text-sm hover:bg-white hover:text-background transition-all shadow-2xl hover:scale-105 active:scale-95'
                        >
                            {t('archive.become_partner')}
                        </Link>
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
                        className='fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/90 backdrop-blur-3xl'
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className='w-full max-w-7xl glass-heavy rounded-[32px] md:rounded-[64px] overflow-hidden p-0 relative border border-white/10 flex flex-col lg:flex-row max-h-[90vh] overflow-y-auto lg:overflow-visible'
                        >
                            {/* Hero Visual Section */}
                            <div className="w-full lg:w-1/4 h-[300px] lg:h-auto relative overflow-hidden group border-b lg:border-b-0 lg:border-r border-white/10">
                                <picture>
                                    <source srcSet={selectedDeal.image.replace(/\.(png|jpe?g)$/i, '.webp')} type="image/webp" />
                                    <img
                                        src={selectedDeal.image}
                                        alt={t(`archive.cases.${selectedDeal.key}.title`)}
                                        className="absolute inset-0 w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                                    />
                                </picture>
                                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0D1117] via-transparent to-transparent" />
                                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />

                                <div className="absolute bottom-12 left-12">
                                    <div className="text-[10px] font-black tracking-widest text-primary uppercase mb-2">{t('archive.location_node')}</div>
                                    <div className="text-3xl font-bold text-white font-actioness neon-text-md">{selectedDeal.city}</div>
                                </div>
                            </div>

                            <div className="flex-1 pl-24 pr-16 py-16 relative">
                                <button
                                    onClick={() => setSelectedDeal(null)}
                                    className='absolute top-10 right-10 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors uppercase font-mono text-xs z-30'
                                >
                                    {t('archive.close')}
                                </button>

                                <div className='grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-24'>
                                    <div className='flex flex-col h-full'>
                                        <div className='flex items-center gap-4 text-primary mb-8'>
                                            <Zap size={24} />
                                            <span className='font-mono font-black uppercase text-xs tracking-widest'>{t('archive.case_analysis')}: {selectedDeal.id}</span>
                                        </div>
                                        <h2 className='text-3xl md:text-5xl font-bold text-white mb-8 font-actioness leading-[0.9] neon-text-md'>{t(`archive.cases.${selectedDeal.key}.title`)}</h2>

                                        <div className='flex items-center gap-8 mb-12 flex-wrap'>
                                            <div className='p-6 rounded-3xl bg-white/5 border border-white/10 flex-1 min-w-[140px]'>
                                                <div className='text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest'>{t('archive.volume')}</div>
                                                <div className='text-2xl font-bold text-white font-actioness'>{selectedDeal.volume}</div>
                                            </div>
                                            <div className='p-6 rounded-3xl bg-white/5 border border-white/10 flex-1 min-w-[140px]'>
                                                <div className='text-[10px] text-gray-500 uppercase font-black mb-2 tracking-widest'>{t('archive.region')}</div>
                                                <div className='text-2xl font-bold text-white font-actioness'>{selectedDeal.city}</div>
                                            </div>
                                        </div>

                                        <div className='mt-auto'>
                                            <Link
                                                to='/#contact-form'
                                                onClick={() => setSelectedDeal(null)}
                                                className='block w-full text-center py-8 rounded-[32px] bg-primary text-background font-black uppercase tracking-[0.2em] text-sm hover:bg-white transition-all shadow-xl hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]'
                                            >
                                                {t('archive.initiate_trade')}
                                            </Link>
                                        </div>
                                    </div>

                                    <div className='space-y-12'>
                                        <div className='relative pl-12'>
                                            <div className='absolute left-0 top-0 text-white/10 font-actioness text-6xl'>01</div>
                                            <h3 className='text-primary font-black uppercase text-xs tracking-widest mb-4'>{t('archive.challenge_label')}</h3>
                                            <p className='text-gray-300 font-parker text-lg leading-relaxed'>{t(`archive.cases.${selectedDeal.key}.challenge`)}</p>
                                        </div>
                                        <div className='relative pl-12'>
                                            <div className='absolute left-0 top-0 text-white/10 font-actioness text-6xl'>02</div>
                                            <h3 className='text-primary font-black uppercase text-xs tracking-widest mb-4'>{t('archive.solution_label')}</h3>
                                            <p className='text-gray-300 font-parker text-lg leading-relaxed'>{t(`archive.cases.${selectedDeal.key}.solution`)}</p>
                                        </div>
                                        <div className='relative pl-12 border-l-2 border-primary pt-2'>
                                            <div className='absolute left-0 top-0 -translate-x-1/2 w-4 h-4 bg-primary rounded-full blur-sm' />
                                            <h3 className='text-primary font-black uppercase text-xs tracking-widest mb-4'>{t('archive.outcome_label')}</h3>
                                            <p className='text-white font-parker text-xl font-bold leading-relaxed'>{t(`archive.cases.${selectedDeal.key}.outcome`)}</p>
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
