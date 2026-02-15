import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Award, MapPin, TrendingUp, Zap } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEffect, useState, useCallback } from 'react';
import { useModal } from '@/shared/providers/ModalContext';

// Extended timeline — 9 milestones
const TIMELINE = [
    {
        year: '2012',
        icon: Zap,
        color: '#39FF14',
        title: 'about.historyModal.m1.title',
        desc: 'about.historyModal.m1.desc',
        impact: 'about.historyModal.m1.impact',
        details: 'about.historyModal.m1.details',
        region: 'Kazakhstan',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2014',
        icon: MapPin,
        color: '#3b82f6',
        title: 'about.historyModal.m2.title',
        desc: 'about.historyModal.m2.desc',
        impact: 'about.historyModal.m2.impact',
        details: 'about.historyModal.m2.details',
        region: 'Georgia & Turkey',
        image: 'https://images.unsplash.com/photo-1544027960-ca2fc563d42c?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2015',
        icon: TrendingUp,
        color: '#a855f7',
        title: 'about.historyModal.m3.title',
        desc: 'about.historyModal.m3.desc',
        impact: 'about.historyModal.m3.impact',
        details: 'about.historyModal.m3.details',
        region: 'Netherlands',
        image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2017',
        icon: Award,
        color: '#f59e0b',
        title: 'about.historyModal.m4.title',
        desc: 'about.historyModal.m4.desc',
        impact: 'about.historyModal.m4.impact',
        details: 'about.historyModal.m4.details',
        region: 'CIS & Europe',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2018',
        icon: MapPin,
        color: '#ef4444',
        title: 'about.historyModal.m5.title',
        desc: 'about.historyModal.m5.desc',
        impact: 'about.historyModal.m5.impact',
        details: 'about.historyModal.m5.details',
        region: 'Atyrau & Batumi',
        image: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2020',
        icon: TrendingUp,
        color: '#06b6d4',
        title: 'about.historyModal.m6.title',
        desc: 'about.historyModal.m6.desc',
        impact: 'about.historyModal.m6.impact',
        details: 'about.historyModal.m6.details',
        region: 'Global',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2021',
        icon: Zap,
        color: '#8b5cf6',
        title: 'about.historyModal.m7.title',
        desc: 'about.historyModal.m7.desc',
        impact: 'about.historyModal.m7.impact',
        details: 'about.historyModal.m7.details',
        region: 'Digital',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2023',
        icon: TrendingUp,
        color: '#10b981',
        title: 'about.historyModal.m8.title',
        desc: 'about.historyModal.m8.desc',
        impact: 'about.historyModal.m8.impact',
        details: 'about.historyModal.m8.details',
        region: 'AI-Driven',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2024',
        icon: Award,
        color: '#39FF14',
        title: 'about.historyModal.m9.title',
        desc: 'about.historyModal.m9.desc',
        impact: 'about.historyModal.m9.impact',
        details: 'about.historyModal.m9.details',
        region: 'Ecosystem',
        image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800'
    },
    {
        year: '2025',
        icon: TrendingUp,
        color: '#ec4899',
        title: 'about.historyModal.m10.title',
        desc: 'about.historyModal.m10.desc',
        impact: 'about.historyModal.m10.impact',
        details: 'about.historyModal.m10.details',
        region: 'Global Expansion',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
    },
];

interface CompanyHistoryModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function CompanyHistoryModal({ isOpen, onClose }: CompanyHistoryModalProps) {
    const { t } = useTranslation();
    const [activeIndex, setActiveIndex] = useState(0);
    const [direction, setDirection] = useState(0); // -1 = left, 1 = right

    const goTo = useCallback((idx: number) => {
        setDirection(idx > activeIndex ? 1 : -1);
        setActiveIndex(idx);
    }, [activeIndex]);

    const goPrev = useCallback(() => {
        if (activeIndex > 0) {
            setDirection(-1);
            setActiveIndex(activeIndex - 1);
        }
    }, [activeIndex]);

    const goNext = useCallback(() => {
        if (activeIndex < TIMELINE.length - 1) {
            setDirection(1);
            setActiveIndex(activeIndex + 1);
        }
    }, [activeIndex]);

    // Reset on open
    useEffect(() => {
        if (isOpen) {
            setActiveIndex(0);
            setDirection(0);
        }
    }, [isOpen]);

    const { setModalOpen } = useModal();

    // Body scroll lock & keyboard & notify modal state
    useEffect(() => {
        if (!isOpen) {
            setModalOpen(false);
            return;
        }
        document.body.style.overflow = 'hidden';
        setModalOpen(true);

        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
        };
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = '';
            setModalOpen(false);
            window.removeEventListener('keydown', handleKey);
        };
    }, [isOpen, onClose, goPrev, goNext, setModalOpen]);

    const current = TIMELINE[activeIndex];
    const Icon = current.icon;

    const slideVariants = {
        enter: (dir: number) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (dir: number) => ({ x: dir > 0 ? -120 : 120, opacity: 0 }),
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[9998] bg-black/75 backdrop-blur-md"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 40 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 40 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 280 }}
                        className="fixed inset-0 z-[9999] flex items-center justify-center pointer-events-none overflow-y-auto"
                        style={{ paddingTop: '250px', paddingBottom: '24px', paddingLeft: '16px', paddingRight: '16px' }}
                        role="dialog"
                        aria-modal="true"
                        aria-label={t('about.historyModal.title')}
                    >
                        <div className="relative w-full max-w-2xl pointer-events-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10">
                            {/* Glass bg */}
                            <div className="absolute inset-0 bg-[#0D1117]/96 backdrop-blur-xl" />
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
                            <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/8 rounded-full blur-3xl pointer-events-none" />

                            <div className="relative">
                                {/* Hero Image Section */}
                                <div className="absolute top-0 left-0 right-0 h-48 overflow-hidden rounded-t-3xl">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={`image-${activeIndex}`}
                                            initial={{ opacity: 0, scale: 1.1 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.4 }}
                                            className="w-full h-full"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D1117] z-10" />
                                            <img
                                                src={current.image}
                                                alt={current.year}
                                                className="w-full h-full object-cover"
                                            />
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                {/* Header */}
                                <div className="px-8 pt-44 pb-4 flex items-center justify-between relative z-20">
                                    <div>
                                        <div className="text-[9px] uppercase tracking-[0.3em] font-black text-primary/60 mb-1">
                                            {t('about.historyModal.label')}
                                        </div>
                                        <h2 className="text-2xl font-bold text-white font-actioness tracking-tight">
                                            {t('about.historyModal.title')}
                                        </h2>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group"
                                        aria-label={t('common.close')}
                                    >
                                        <X className="w-4 h-4 text-gray-400 group-hover:text-white" />
                                    </button>
                                </div>

                                {/* Timeline nav dots */}
                                <div className="px-8 pb-6">
                                    <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                                        {TIMELINE.map((m, i) => (
                                            <button
                                                key={m.year}
                                                onClick={() => goTo(i)}
                                                className={`shrink-0 flex flex-col items-center gap-1.5 px-2 py-2 rounded-xl transition-all ${i === activeIndex
                                                    ? 'bg-white/[0.06] border border-white/10'
                                                    : 'hover:bg-white/[0.03] border border-transparent'
                                                    }`}
                                                aria-label={`${m.year} milestone`}
                                                aria-current={i === activeIndex ? 'step' : undefined}
                                            >
                                                <div
                                                    className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeIndex ? 'scale-125 shadow-lg' : i < activeIndex ? 'opacity-80' : 'opacity-30'
                                                        }`}
                                                    style={{ backgroundColor: m.color, boxShadow: i === activeIndex ? `0 0 12px ${m.color}50` : 'none' }}
                                                />
                                                <span className={`text-[9px] font-mono font-black ${i === activeIndex ? 'text-white' : 'text-gray-600'
                                                    }`}>
                                                    {m.year}
                                                </span>
                                            </button>
                                        ))}
                                    </div>

                                    {/* Progress line */}
                                    <div className="mt-3 h-0.5 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-primary to-cyan-500 rounded-full"
                                            animate={{ width: `${((activeIndex + 1) / TIMELINE.length) * 100}%` }}
                                            transition={{ duration: 0.4, ease: 'easeOut' }}
                                        />
                                    </div>
                                </div>

                                {/* Active milestone content — animated */}
                                <div className="px-8 pb-4 min-h-[280px] relative overflow-hidden">
                                    <AnimatePresence mode="wait" custom={direction}>
                                        <motion.div
                                            key={activeIndex}
                                            custom={direction}
                                            variants={slideVariants}
                                            initial="enter"
                                            animate="center"
                                            exit="exit"
                                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                                        >
                                            {/* Year badge + icon */}
                                            <div className="flex items-center gap-4 mb-5">
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ delay: 0.15, type: 'spring', stiffness: 400 }}
                                                    className="w-14 h-14 rounded-2xl flex items-center justify-center border"
                                                    style={{
                                                        backgroundColor: `${current.color}15`,
                                                        borderColor: `${current.color}30`,
                                                    }}
                                                >
                                                    <Icon className="w-6 h-6" style={{ color: current.color }} />
                                                </motion.div>
                                                <div>
                                                    <div className="text-3xl font-bold font-mono text-white">{current.year}</div>
                                                    <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                                                        <MapPin className="w-2.5 h-2.5" />
                                                        {current.region}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Title */}
                                            <motion.h3
                                                initial={{ opacity: 0, y: 8 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.1 }}
                                                className="text-xl font-bold text-white font-actioness mb-3"
                                            >
                                                {t(current.title)}
                                            </motion.h3>

                                            {/* Description */}
                                            <motion.p
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ delay: 0.15 }}
                                                className="text-sm text-gray-400 font-parker leading-relaxed mb-4"
                                            >
                                                {t(current.desc)}
                                            </motion.p>

                                            {/* Details */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 6 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.2 }}
                                                className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 mb-4"
                                            >
                                                <p className="text-xs text-gray-500 font-parker leading-relaxed">
                                                    {t(current.details)}
                                                </p>
                                            </motion.div>

                                            {/* Impact badge */}
                                            <motion.div
                                                initial={{ opacity: 0, scale: 0.9 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: 0.25 }}
                                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
                                                style={{
                                                    backgroundColor: `${current.color}10`,
                                                    borderColor: `${current.color}25`,
                                                }}
                                            >
                                                <Award className="w-3.5 h-3.5" style={{ color: current.color }} />
                                                <span className="text-xs font-bold font-mono" style={{ color: current.color }}>
                                                    {t(current.impact)}
                                                </span>
                                            </motion.div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                {/* Navigation arrows */}
                                <div className="px-8 pb-8 flex items-center justify-between">
                                    <button
                                        onClick={goPrev}
                                        disabled={activeIndex === 0}
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all group"
                                        aria-label="Previous milestone"
                                    >
                                        <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                                        <span className="text-xs font-bold uppercase tracking-wider">
                                            {activeIndex > 0 ? TIMELINE[activeIndex - 1].year : ''}
                                        </span>
                                    </button>

                                    <div className="text-[10px] font-mono text-gray-600">
                                        {activeIndex + 1} / {TIMELINE.length}
                                    </div>

                                    <button
                                        onClick={goNext}
                                        disabled={activeIndex === TIMELINE.length - 1}
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all group"
                                        aria-label="Next milestone"
                                    >
                                        <span className="text-xs font-bold uppercase tracking-wider">
                                            {activeIndex < TIMELINE.length - 1 ? TIMELINE[activeIndex + 1].year : ''}
                                        </span>
                                        <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
