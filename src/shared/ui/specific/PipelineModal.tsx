import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';

interface PipelineModalProps {
    isOpen: boolean;
    onClose: () => void;
    stepId: string | null;
    icon: React.ComponentType<{ size?: number; className?: string }> | null;
}

import { useModal } from '@/shared/providers/ModalContext';

const PIPELINE_IMAGES: Record<string, string> = {
    source: 'https://images.unsplash.com/photo-1517436073-3b1b6e4b9e2c?auto=format&fit=crop&q=80&w=800',
    pipeline: 'https://images.unsplash.com/photo-1544027960-ca2fc563d42c?auto=format&fit=crop&q=80&w=800',
    terminal: 'https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=800',
    storage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    distribution: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800',
    vessel: 'https://images.unsplash.com/photo-1498084317008-0387e6fa0060?auto=format&fit=crop&q=80&w=800',
    customer: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=800'
};

export default function PipelineModal({ isOpen, onClose, stepId, icon: Icon }: PipelineModalProps) {
    const { t } = useTranslation();
    const { setModalOpen } = useModal();

    // Lock body scroll and notify global modal state
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setModalOpen(true);
        } else {
            document.body.style.overflow = '';
            setModalOpen(false);
        }
        return () => {
            document.body.style.overflow = '';
            setModalOpen(false);
        };
    }, [isOpen, setModalOpen]);

    if (!stepId) return null;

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
                        className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed inset-0 z-[9999] flex items-start justify-center pointer-events-none overflow-y-auto px-6"
                        style={{ paddingTop: '240px' }}
                    >
                        <div className="relative w-full max-w-lg pointer-events-auto rounded-[40px] overflow-hidden border border-white/10 shadow-2xl shadow-primary/10">
                            {/* Glass background */}
                            <div className="absolute inset-0 bg-[#0D1117]/95 backdrop-blur-xl" />

                            {/* Top accent line */}
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />

                            {/* Content */}
                            <div className="relative p-10 md:p-12">
                                {/* Close Button */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-6 right-6 p-2.5 rounded-2xl bg-black/20 hover:bg-black/40 border border-white/20 transition-all group z-20 backdrop-blur-md"
                                >
                                    <X className="w-5 h-5 text-white group-hover:text-primary transition-colors" />
                                </button>

                                {/* Hero Image Area */}
                                <div className="absolute top-0 left-0 right-0 h-48 overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D1117] z-10" />
                                    <motion.img
                                        key={stepId}
                                        initial={{ opacity: 0, scale: 1.1 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        src={PIPELINE_IMAGES[stepId] || PIPELINE_IMAGES.source}
                                        alt={stepId}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Icon Overlay */}
                                <div className="relative mt-20 flex flex-col items-center text-center mb-8 z-10">
                                    <div className="w-24 h-24 rounded-3xl bg-primary/20 backdrop-blur-md border border-primary/20 flex items-center justify-center text-primary mb-6 shadow-2xl">
                                        {Icon && <Icon size={48} />}
                                    </div>
                                    <h3 className="text-3xl font-bold text-white font-actioness uppercase tracking-widest mb-2">
                                        {t(`activities.pipeline.steps.${stepId}.label`)}
                                    </h3>
                                    <div className="text-primary font-mono text-sm tracking-tighter uppercase mb-2">
                                        {t('activities.marketRates.trend')}: {t(`activities.pipeline.steps.${stepId}.metric`)}
                                    </div>
                                    <div className="w-16 h-1 bg-primary/30 rounded-full" />
                                </div>

                                {/* Description */}
                                <div className="space-y-6">
                                    <p className="text-xl text-gray-300 leading-relaxed font-parker text-center">
                                        {t(`activities.pipeline.steps.${stepId}.details`)}
                                    </p>
                                </div>

                                {/* Bottom Button */}
                                <div className="mt-10 flex justify-center">
                                    <button
                                        onClick={onClose}
                                        className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-background text-sm font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)]"
                                    >
                                        {t('common.close')}
                                        <ArrowRight size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Hover Glow Effect at bottom */}
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
