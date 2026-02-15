import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ArrowRight, Building2, BarChart3, Globe2, Handshake, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEffect, useState, useCallback } from 'react';
import { useModal } from '@/shared/providers/ModalContext';
import { Link } from 'react-router-dom';

// Deck slides data
const SLIDES = [
    {
        id: 'overview',
        icon: Building2,
        color: '#39FF14',
        titleKey: 'about.deckModal.slides.overview.title',
        contentKey: 'about.deckModal.slides.overview.content',
        bulletsKey: 'about.deckModal.slides.overview.bullets',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'market',
        icon: BarChart3,
        color: '#3b82f6',
        titleKey: 'about.deckModal.slides.market.title',
        contentKey: 'about.deckModal.slides.market.content',
        bulletsKey: 'about.deckModal.slides.market.bullets',
        image: 'https://images.unsplash.com/photo-1611974714013-3c74574945a9?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'infrastructure',
        icon: Globe2,
        color: '#a855f7',
        titleKey: 'about.deckModal.slides.infrastructure.title',
        contentKey: 'about.deckModal.slides.infrastructure.content',
        bulletsKey: 'about.deckModal.slides.infrastructure.bullets',
        image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'partnerships',
        icon: Handshake,
        color: '#f59e0b',
        titleKey: 'about.deckModal.slides.partnerships.title',
        contentKey: 'about.deckModal.slides.partnerships.content',
        bulletsKey: 'about.deckModal.slides.partnerships.bullets',
        image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'contact',
        icon: Mail,
        color: '#06b6d4',
        titleKey: 'about.deckModal.slides.contact.title',
        contentKey: 'about.deckModal.slides.contact.content',
        bulletsKey: 'about.deckModal.slides.contact.bullets',
        image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?auto=format&fit=crop&q=80&w=800'
    },
];

interface DeckPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DeckPreviewModal({ isOpen, onClose }: DeckPreviewModalProps) {
    const { t } = useTranslation();
    const [activeSlide, setActiveSlide] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const goPrev = useCallback(() => {
        if (activeSlide > 0) {
            setDirection(-1);
            setActiveSlide(activeSlide - 1);
            setIsFlipped(false);
        }
    }, [activeSlide]);

    const goNext = useCallback(() => {
        if (activeSlide < SLIDES.length - 1) {
            setDirection(1);
            setActiveSlide(activeSlide + 1);
            setIsFlipped(false);
        }
    }, [activeSlide]);

    // Reset on open
    useEffect(() => {
        if (isOpen) {
            setActiveSlide(0);
            setDirection(0);
            setIsFlipped(false);
        }
    }, [isOpen]);

    const { setModalOpen } = useModal();

    // Body lock & keyboard & notify modal state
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
            if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setIsFlipped(f => !f);
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => {
            document.body.style.overflow = '';
            setModalOpen(false);
            window.removeEventListener('keydown', handleKey);
        };
    }, [isOpen, onClose, goPrev, goNext, setModalOpen]);

    const current = SLIDES[activeSlide];
    const Icon = current.icon;
    const bullets: string[] = t(current.bulletsKey, { returnObjects: true }) as string[] || [];

    const slideVariants = {
        enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0, rotateY: dir > 0 ? 15 : -15 }),
        center: { x: 0, opacity: 1, rotateY: 0 },
        exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0, rotateY: dir > 0 ? -15 : 15 }),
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
                        aria-label={t('about.deckModal.title')}
                    >
                        <div className="relative w-full max-w-5xl pointer-events-auto rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/10">
                            {/* Glass bg */}
                            <div className="absolute inset-0 bg-[#0D1117]/96 backdrop-blur-xl" />
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

                            <div className="relative">
                                {/* Hero Image Section */}
                                <div className="absolute top-0 left-0 right-0 h-48 overflow-hidden rounded-t-3xl">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={`image-${activeSlide}`}
                                            initial={{ opacity: 0, scale: 1.1 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.4 }}
                                            className="w-full h-full"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D1117] z-10" />
                                            <img
                                                src={current.image}
                                                alt={current.id}
                                                className="w-full h-full object-cover"
                                            />
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                {/* Header */}
                                <div className="px-8 pt-44 pb-4 flex items-center justify-between relative z-20">
                                    <div>
                                        <div className="text-[9px] uppercase tracking-[0.3em] font-black text-primary/60 mb-1">
                                            {t('about.deckModal.label')}
                                        </div>
                                        <h2 className="text-2xl font-bold text-white font-actioness tracking-tight">
                                            {t('about.deckModal.title')}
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

                                {/* Slide navigation tabs */}
                                <div className="px-8 pb-5">
                                    <div className="flex gap-1.5 overflow-x-auto scrollbar-none">
                                        {SLIDES.map((slide, i) => {
                                            const SI = slide.icon;
                                            return (
                                                <button
                                                    key={slide.id}
                                                    onClick={() => {
                                                        setDirection(i > activeSlide ? 1 : -1);
                                                        setActiveSlide(i);
                                                        setIsFlipped(false);
                                                    }}
                                                    className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all ${i === activeSlide
                                                        ? 'bg-white/[0.08] border border-white/15 text-white'
                                                        : 'text-gray-600 hover:text-gray-400 hover:bg-white/[0.03] border border-transparent'
                                                        }`}
                                                >
                                                    <SI className="w-3.5 h-3.5" style={{ color: i === activeSlide ? slide.color : undefined }} />
                                                    <span className="hidden sm:inline">{t(slide.titleKey)}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Slide content — card with flip */}
                                <div className="px-8 pb-4 min-h-[300px] perspective-1000">
                                    <AnimatePresence mode="wait" custom={direction}>
                                        <motion.div
                                            key={`${activeSlide}-${isFlipped}`}
                                            custom={direction}
                                            variants={isFlipped ? undefined : slideVariants}
                                            initial={isFlipped ? { rotateY: 90, opacity: 0 } : 'enter'}
                                            animate={isFlipped ? { rotateY: 0, opacity: 1 } : 'center'}
                                            exit={isFlipped ? { rotateY: -90, opacity: 0 } : 'exit'}
                                            transition={{ duration: 0.35, ease: 'easeInOut' }}
                                            className="cursor-pointer"
                                            onClick={() => setIsFlipped(f => !f)}
                                            title={isFlipped ? t('about.deckModal.clickFront') : t('about.deckModal.clickDetails')}
                                        >
                                            {!isFlipped ? (
                                                /* Front side — overview */
                                                <div className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] relative overflow-hidden">
                                                    {/* Slide number */}
                                                    <div className="absolute top-4 right-4 text-[10px] font-mono text-gray-700">
                                                        SLIDE {activeSlide + 1}/{SLIDES.length}
                                                    </div>

                                                    {/* Accent glow */}
                                                    <div
                                                        className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl pointer-events-none opacity-20"
                                                        style={{ backgroundColor: current.color }}
                                                    />

                                                    {/* Icon */}
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ delay: 0.1, type: 'spring', stiffness: 400 }}
                                                        className="w-14 h-14 rounded-2xl flex items-center justify-center border mb-5"
                                                        style={{
                                                            backgroundColor: `${current.color}15`,
                                                            borderColor: `${current.color}30`,
                                                        }}
                                                    >
                                                        <Icon className="w-7 h-7" style={{ color: current.color }} />
                                                    </motion.div>

                                                    {/* Title */}
                                                    <h3 className="text-xl font-bold text-white font-actioness mb-3">
                                                        {t(current.titleKey)}
                                                    </h3>

                                                    {/* Description */}
                                                    <p className="text-sm text-gray-400 font-parker leading-relaxed mb-5">
                                                        {t(current.contentKey)}
                                                    </p>

                                                    {/* Tap hint */}
                                                    <div className="flex items-center gap-2 text-[10px] text-gray-600 font-mono">
                                                        <div className="w-5 h-5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-500">↻</div>
                                                        {t('about.deckModal.clickDetails')}
                                                    </div>
                                                </div>
                                            ) : (
                                                /* Back side — bullets/details */
                                                <div className="p-6 rounded-2xl border bg-white/[0.03] relative overflow-hidden"
                                                    style={{ borderColor: `${current.color}20` }}>
                                                    <div className="absolute top-4 right-4 text-[10px] font-mono text-gray-700">
                                                        KEY POINTS
                                                    </div>

                                                    <h4 className="text-sm font-bold text-white/60 uppercase tracking-widest font-mono mb-5">
                                                        {t(current.titleKey)}
                                                    </h4>

                                                    {Array.isArray(bullets) && bullets.length > 0 && (
                                                        <div className="space-y-3 mb-5">
                                                            {bullets.map((bullet, i) => (
                                                                <motion.div
                                                                    key={i}
                                                                    initial={{ opacity: 0, x: -8 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: 0.05 + i * 0.06 }}
                                                                    className="flex items-start gap-3"
                                                                >
                                                                    <div
                                                                        className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                                                                        style={{ backgroundColor: current.color }}
                                                                    />
                                                                    <span className="text-sm text-gray-300 font-parker leading-relaxed">{bullet}</span>
                                                                </motion.div>
                                                            ))}
                                                        </div>
                                                    )}

                                                    <div className="flex items-center gap-2 text-[10px] text-gray-600 font-mono">
                                                        <div className="w-5 h-5 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-500">↻</div>
                                                        {t('about.deckModal.clickFront')}
                                                    </div>
                                                </div>
                                            )}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                {/* Navigation + CTA */}
                                <div className="px-8 pb-8">
                                    {/* Arrows */}
                                    <div className="flex items-center justify-between mb-6">
                                        <button
                                            onClick={goPrev}
                                            disabled={activeSlide === 0}
                                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all group"
                                        >
                                            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                                            <span className="text-xs font-bold uppercase tracking-wider">Prev</span>
                                        </button>
                                        <div className="text-[10px] font-mono text-gray-600">
                                            {activeSlide + 1} / {SLIDES.length}
                                        </div>
                                        <button
                                            onClick={goNext}
                                            disabled={activeSlide === SLIDES.length - 1}
                                            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white disabled:opacity-20 disabled:cursor-not-allowed transition-all group"
                                        >
                                            <span className="text-xs font-bold uppercase tracking-wider">Next</span>
                                            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                                        </button>
                                    </div>

                                    {/* CTA — Request Full Deck */}
                                    <div className="p-5 rounded-2xl bg-primary/5 border border-primary/15 text-center">
                                        <p className="text-xs text-gray-500 font-parker mb-4">
                                            {t('about.deckModal.requestText')}
                                        </p>
                                        <Link
                                            to="/contact"
                                            onClick={() => { window.scrollTo(0, 0); onClose(); }}
                                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary text-sm font-bold uppercase tracking-widest transition-all group"
                                        >
                                            {t('about.deckModal.requestBtn')}
                                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
