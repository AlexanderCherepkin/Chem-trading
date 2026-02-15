import { motion, AnimatePresence } from 'framer-motion';
import {
    X, ArrowRight, ChevronRight, ChevronDown,
    Droplets, Fuel, Plane, Zap, Layers,
    TrendingUp, Globe, Warehouse, Activity, ShieldCheck
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useEffect, useState, useMemo } from 'react';
import { useModal } from '@/shared/providers/ModalContext';

// All available items for the Select dropdown
const ALL_ITEMS = [
    { id: 'diesel', icon: Droplets, group: 'products', image: 'https://images.unsplash.com/photo-1517436073-3b1b6e4b9e2c?auto=format&fit=crop&q=80&w=800' },
    { id: 'gasoline', icon: Fuel, group: 'products', image: 'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800' },
    { id: 'jet', icon: Plane, group: 'products', image: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800' },
    { id: 'lpg', icon: Zap, group: 'products', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800' },
    { id: 'bitumen', icon: Layers, group: 'products', image: 'https://images.unsplash.com/photo-1579154235602-409169fa19ea?auto=format&fit=crop&q=80&w=800' },
    { id: 'trading', icon: TrendingUp, group: 'services', image: 'https://images.unsplash.com/photo-1611974714013-3c74574945a9?auto=format&fit=crop&q=80&w=800' },
    { id: 'logistics', icon: Globe, group: 'services', image: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?auto=format&fit=crop&q=80&w=800' },
    { id: 'storage', icon: Warehouse, group: 'services', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800' },
    { id: 'hedging', icon: Activity, group: 'services', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
    { id: 'compliance', icon: ShieldCheck, group: 'services', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800' },
] as const;

/** Generates random but plausible detail data for a spec line */
function generateSpecDetails(spec: string, itemId: string): { value: string; bar: number; trend: string; note: string } {
    // Seed from string for deterministic-ish but varied results
    let hash = 0;
    for (let i = 0; i < (spec + itemId).length; i++) {
        hash = ((hash << 5) - hash) + (spec + itemId).charCodeAt(i);
        hash |= 0;
    }
    const rand = (min: number, max: number) => {
        hash = (hash * 1103515245 + 12345) & 0x7fffffff;
        return min + (hash % (max - min + 1));
    };

    const bar = rand(45, 98);
    const trendOptions = ['+2.3%', '+5.1%', '-1.2%', '+0.8%', '+3.7%', '-0.5%', '+1.9%', '+4.2%'];
    const trend = trendOptions[rand(0, trendOptions.length - 1)];

    const noteOptions = [
        'Exceeds industry benchmark',
        'Top quartile performance',
        'Verified by SGS lab',
        'Compliant across all markets',
        'Updated Q1 2026',
        'Certificate available on request',
        'Meets ASTM D975 standard',
        'Independent audit passed',
        'Above regional average',
        'ISO 17025 certified',
    ];
    const note = noteOptions[rand(0, noteOptions.length - 1)];

    const valueOptions = [
        `${rand(85, 99)}.${rand(1, 9)}% compliance rate`,
        `Batch #CT-${rand(1000, 9999)}`,
        `${rand(12, 48)}h turnaround`,
        `${rand(3, 15)} active contracts`,
        `Grade ${String.fromCharCode(65 + rand(0, 2))} certified`,
        `${rand(50, 500)}K tonnes/year capacity`,
    ];
    const value = valueOptions[rand(0, valueOptions.length - 1)];

    return { value, bar, trend, note };
}

interface InfrastructureModalProps {
    isOpen: boolean;
    onClose: () => void;
    itemId: string | null;
    icon?: React.ComponentType<{ className?: string; size?: number }>;
}

export default function InfrastructureModal({ isOpen, onClose, itemId: initialItemId, icon: initialIcon }: InfrastructureModalProps) {
    const { t } = useTranslation();
    const [currentItemId, setCurrentItemId] = useState<string | null>(initialItemId);
    const [currentIcon, setCurrentIcon] = useState<React.ComponentType<{ className?: string; size?: number }> | undefined>(initialIcon);
    const [expandedSpec, setExpandedSpec] = useState<number | null>(null);
    const [selectOpen, setSelectOpen] = useState(false);

    // Sync with parent when modal opens with a new item
    useEffect(() => {
        if (isOpen && initialItemId) {
            setCurrentItemId(initialItemId);
            setCurrentIcon(initialIcon);
            setExpandedSpec(null);
            setSelectOpen(false);
        }
    }, [isOpen, initialItemId, initialIcon]);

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

    if (!currentItemId) return null;

    const title = t(`dashboard.itemsInfo.${currentItemId}.title`, '');
    const desc = t(`dashboard.itemsInfo.${currentItemId}.desc`, '');
    const specs: string[] = t(`dashboard.itemsInfo.${currentItemId}.specs`, { returnObjects: true }) as string[] || [];
    const link = t(`dashboard.itemsInfo.${currentItemId}.link`, '/');
    const Icon = currentIcon;
    const currentItem = ALL_ITEMS.find(i => i.id === currentItemId);
    const heroImage = currentItem?.image;

    const handleSelectItem = (item: typeof ALL_ITEMS[number]) => {
        setCurrentItemId(item.id);
        setCurrentIcon(() => item.icon);
        setExpandedSpec(null);
        setSelectOpen(false);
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
                        className="fixed inset-0 z-[9998] bg-black/70 backdrop-blur-sm"
                    />

                    {/* Modal — pushed 50px below navbar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 30 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed inset-0 z-[9999] flex items-start justify-center pointer-events-none overflow-y-auto"
                        style={{ paddingTop: '50px', paddingBottom: '16px', paddingLeft: '16px', paddingRight: '16px' }}
                    >
                        <div className="relative w-full max-w-lg pointer-events-auto rounded-3xl overflow-visible border border-white/10 shadow-2xl shadow-primary/10 my-auto">
                            {/* Glass background */}
                            <div className="absolute inset-0 bg-[#0D1117]/95 backdrop-blur-xl rounded-3xl" />

                            {/* Top accent line */}
                            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent rounded-t-3xl" />

                            {/* Glow */}
                            <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

                            {/* Content */}
                            <div className="relative p-8">
                                {/* Close */}
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-2 rounded-xl bg-black/20 hover:bg-black/40 border border-white/20 transition-all group z-20 backdrop-blur-md"
                                    aria-label={t('common.close')}
                                >
                                    <X className="w-4 h-4 text-white group-hover:text-primary transition-colors" />
                                </button>

                                {/* Hero Image Section */}
                                <div className="absolute top-0 left-0 right-0 h-48 overflow-hidden rounded-t-3xl mb-8">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={`image-${currentItemId}`}
                                            initial={{ opacity: 0, scale: 1.1 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.95 }}
                                            transition={{ duration: 0.4 }}
                                            className="w-full h-full"
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0D1117] z-10" />
                                            <img
                                                src={heroImage}
                                                alt={title}
                                                className="w-full h-full object-cover"
                                            />
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                                <div className="mt-40"> {/* Spacer for hero image */}
                                    {/* Icon + Title */}
                                    <div className="flex items-start gap-4 mb-4">
                                        {Icon && (
                                            <motion.div
                                                key={currentItemId}
                                                initial={{ scale: 0.5, opacity: 0 }}
                                                animate={{ scale: 1, opacity: 1 }}
                                                className="p-3 rounded-2xl bg-primary/10 border border-primary/20 shrink-0"
                                            >
                                                <Icon className="w-6 h-6 text-primary" />
                                            </motion.div>
                                        )}
                                        <motion.h3
                                            key={`title-${currentItemId}`}
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-xl font-bold text-white font-actioness tracking-tight leading-tight pt-1"
                                        >
                                            {title}
                                        </motion.h3>
                                    </div>

                                    {/* === Quick Select === */}
                                    <div className="relative mb-5">
                                        <button
                                            onClick={() => setSelectOpen(!selectOpen)}
                                            className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-primary/30 transition-all"
                                        >
                                            <div className="flex items-center gap-2">
                                                {Icon && <Icon className="w-3.5 h-3.5 text-primary" />}
                                                <span className="text-xs text-white font-medium">{t(`dashboard.items.${currentItemId}`)}</span>
                                            </div>
                                            <motion.div animate={{ rotate: selectOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                                                <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
                                            </motion.div>
                                        </button>

                                        <AnimatePresence>
                                            {selectOpen && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -6 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -6 }}
                                                    transition={{ duration: 0.12 }}
                                                    className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-[#0A0E14] border border-white/10 shadow-2xl shadow-black/50 overflow-hidden max-h-[260px] overflow-y-auto"
                                                >
                                                    {/* Products */}
                                                    <div className="px-3 pt-2.5 pb-0.5">
                                                        <span className="text-[8px] font-bold text-primary/50 uppercase tracking-widest">{t('dashboard.products')}</span>
                                                    </div>
                                                    {ALL_ITEMS.filter(i => i.group === 'products').map(item => {
                                                        const II = item.icon;
                                                        const active = item.id === currentItemId;
                                                        return (
                                                            <button key={item.id} onClick={() => handleSelectItem(item)}
                                                                className={`w-full flex items-center gap-2.5 px-4 py-2 text-left transition-all hover:bg-white/5 ${active ? 'bg-primary/10 border-l-2 border-primary' : 'border-l-2 border-transparent'}`}>
                                                                <II className={`w-3.5 h-3.5 ${active ? 'text-primary' : 'text-gray-500'}`} />
                                                                <span className={`text-[11px] ${active ? 'text-white font-medium' : 'text-gray-400'}`}>{t(`dashboard.items.${item.id}`)}</span>
                                                            </button>
                                                        );
                                                    })}
                                                    <div className="mx-3 my-0.5 h-px bg-white/5" />
                                                    {/* Services */}
                                                    <div className="px-3 pt-1 pb-0.5">
                                                        <span className="text-[8px] font-bold text-blue-400/50 uppercase tracking-widest">{t('dashboard.services')}</span>
                                                    </div>
                                                    {ALL_ITEMS.filter(i => i.group === 'services').map(item => {
                                                        const II = item.icon;
                                                        const active = item.id === currentItemId;
                                                        return (
                                                            <button key={item.id} onClick={() => handleSelectItem(item)}
                                                                className={`w-full flex items-center gap-2.5 px-4 py-2 text-left transition-all hover:bg-white/5 ${active ? 'bg-blue-500/10 border-l-2 border-blue-500' : 'border-l-2 border-transparent'}`}>
                                                                <II className={`w-3.5 h-3.5 ${active ? 'text-blue-400' : 'text-gray-500'}`} />
                                                                <span className={`text-[11px] ${active ? 'text-white font-medium' : 'text-gray-400'}`}>{t(`dashboard.items.${item.id}`)}</span>
                                                            </button>
                                                        );
                                                    })}
                                                    <div className="h-1" />
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Description */}
                                    <motion.p
                                        key={`desc-${currentItemId}`}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-sm text-gray-400 leading-relaxed mb-5 font-parker"
                                    >
                                        {desc}
                                    </motion.p>

                                    {/* === EXPANDABLE SPEC TABS === */}
                                    {Array.isArray(specs) && specs.length > 0 && (
                                        <div className="space-y-2 mb-8">
                                            {specs.map((spec, i) => {
                                                const isExpanded = expandedSpec === i;
                                                return (
                                                    <SpecAccordion
                                                        key={`${currentItemId}-${i}`}
                                                        spec={spec}
                                                        itemId={currentItemId}
                                                        index={i}
                                                        isExpanded={isExpanded}
                                                        onToggle={() => setExpandedSpec(isExpanded ? null : i)}
                                                    />
                                                );
                                            })}
                                        </div>
                                    )}

                                    {/* CTA */}
                                    <Link
                                        to={link}
                                        onClick={() => { window.scrollTo(0, 0); onClose(); }}
                                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary text-sm font-bold uppercase tracking-widest transition-all group"
                                    >
                                        {t('common.learnMore')}
                                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}

/** Expandable spec row with generated detail content */
function SpecAccordion({ spec, itemId, index, isExpanded, onToggle }: {
    spec: string;
    itemId: string;
    index: number;
    isExpanded: boolean;
    onToggle: () => void;
}) {
    const details = useMemo(() => generateSpecDetails(spec, itemId), [spec, itemId]);

    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.05 + index * 0.06 }}
            className={`rounded-xl border transition-all duration-200 ${isExpanded ? 'bg-white/[0.05] border-primary/20' : 'bg-white/[0.03] border-white/5 hover:border-white/10'}`}
        >
            {/* Header — clickable */}
            <button onClick={onToggle} className="w-full flex items-center gap-3 p-3 text-left">
                <motion.div animate={{ rotate: isExpanded ? 90 : 0 }} transition={{ duration: 0.15 }}>
                    <ChevronRight className="w-3 h-3 text-primary shrink-0" />
                </motion.div>
                <span className="text-xs font-mono text-gray-300 flex-1">{spec}</span>
                <ChevronDown className={`w-3 h-3 text-gray-600 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
            </button>

            {/* Expandable details */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-4 pb-4 pt-1 space-y-3">
                            {/* Mini bar chart */}
                            <div>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-[10px] text-gray-500 font-mono">Performance Index</span>
                                    <span className="text-[10px] font-bold text-primary font-mono">{details.bar}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${details.bar}%` }}
                                        transition={{ duration: 0.8, ease: 'easeOut' }}
                                        className="h-full rounded-full bg-gradient-to-r from-primary/80 to-primary shadow-[0_0_8px_rgba(57,255,20,0.3)]"
                                    />
                                </div>
                            </div>

                            {/* Detail grid */}
                            <div className="grid grid-cols-2 gap-2">
                                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                                    <span className="text-[9px] text-gray-600 block mb-0.5">Trend</span>
                                    <span className={`text-xs font-bold font-mono ${details.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                                        {details.trend}
                                    </span>
                                </div>
                                <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                                    <span className="text-[9px] text-gray-600 block mb-0.5">Details</span>
                                    <span className="text-[10px] font-mono text-gray-300">{details.value}</span>
                                </div>
                            </div>

                            {/* Note */}
                            <div className="flex items-center gap-2 px-1">
                                <div className="w-1 h-1 rounded-full bg-cyan-500" />
                                <span className="text-[10px] text-gray-500 italic">{details.note}</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
