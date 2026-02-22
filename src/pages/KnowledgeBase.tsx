import { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Fuse from 'fuse.js';
import {
    BookOpen,
    FileText,
    Search,
    ChevronRight,
    GraduationCap,
    Target,
    Zap,
    TrendingUp,
    Shield,
    X,
} from 'lucide-react';
import { useModal } from '@/shared/providers/ModalContext';

export default function KnowledgeBase() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [isTriageOpen, setIsTriageOpen] = useState(false);
    const [triageCategory, setTriageCategory] = useState('');
    const [triageMessage, setTriageMessage] = useState('');
    const [highlightedId, setHighlightedId] = useState<string | null>(null);
    const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);
    const { setModalOpen } = useModal();
    const triggerRef = useRef<HTMLElement | null>(null);

    // Handle hash navigation on mount
    useEffect(() => {
        const hash = window.location.hash.replace('#', '');
        if (hash) {
            setTimeout(() => handleNavigation(hash, 'category'), 500);
        }
    }, []);

    const handleNavigation = (id: string, type: string) => {
        if (type === 'article') {
            triggerRef.current = document.activeElement as HTMLElement;
            setIsComingSoonOpen(true);
            return;
        }

        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 120;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Update hash without jumping
            window.history.pushState(null, '', `#${id}`);

            // A11y: set focus
            element.setAttribute('tabindex', '-1');
            element.focus({ preventScroll: true });

            // Highlight animation
            setHighlightedId(id);
            setTimeout(() => setHighlightedId(null), 2000);

            // Close search results
            setSearchQuery('');
        }
    };

    const handleCloseTriage = () => {
        setIsTriageOpen(false);
        if (triggerRef.current) setTimeout(() => triggerRef.current?.focus(), 100);
    };

    const handleCloseComingSoon = () => {
        setIsComingSoonOpen(false);
        if (triggerRef.current) setTimeout(() => triggerRef.current?.focus(), 100);
    };

    // Sync with global modal context to hide tickers/header
    useEffect(() => {
        setModalOpen(isTriageOpen || isComingSoonOpen);
        return () => setModalOpen(false);
    }, [isTriageOpen, isComingSoonOpen, setModalOpen]);

    // Categories data with icons and colors
    const categoryConfigs = [
        { key: 'trading', icon: GraduationCap, color: 'text-blue-400', glow: 'shadow-blue-500/20', badge: 'AI_SUMMARIZED' },
        { key: 'market', icon: Target, color: 'text-primary', glow: 'shadow-primary/20', badge: 'REALTIME_FEED' },
        { key: 'technical', icon: FileText, color: 'text-purple-400', glow: 'shadow-purple-500/20', badge: 'VERIFIED_DATA' },
    ];

    const faqKeys = ['price', 'leadTime', 'security'];

    // Search logic using Fuse.js
    const searchData = useMemo(() => {
        const data: any[] = [];

        // Add categories and items to search
        categoryConfigs.forEach(config => {
            const title = t(`common.knowledgeBase.categories.${config.key}.title`);
            const items = t(`common.knowledgeBase.categories.${config.key}.items`, { returnObjects: true }) as any;

            data.push({ type: 'category', title, key: config.key, id: `cat-${config.key}` });
            Object.entries(items).forEach(([key, item]: [string, any]) => {
                data.push({ type: 'article', title: item, category: title, id: `article-${config.key}-${key}` });
            });
        });

        // Add FAQs to search
        faqKeys.forEach(key => {
            data.push({
                type: 'faq',
                title: t(`common.knowledgeBase.faqs.${key}.q`),
                content: t(`common.knowledgeBase.faqs.${key}.a`),
                key,
                id: `faq-${key}`
            });
        });

        return data;
    }, [t]);

    const fuse = useMemo(() => new Fuse(searchData, {
        keys: ['title', 'content'],
        threshold: 0.3,
    }), [searchData]);

    const searchResults = useMemo(() => {
        if (!searchQuery) return null;
        return fuse.search(searchQuery).map(r => r.item);
    }, [searchQuery, fuse]);

    const handleTriageSubmit = () => {
        // In a real app, we'd save this to state or a session and then navigate
        setIsTriageOpen(false);
        navigate('/contact', { state: { triageCategory, triageMessage } });
    };

    return (
        <div className='min-h-screen pb-24 px-6 overflow-hidden relative bg-background'>
            {/* Background Decorative Mesh */}
            <div className='fixed inset-0 z-0 pointer-events-none'>
                <div className='absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-primary/5 rounded-full blur-[140px] mix-blend-screen' />
                <div className='absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px] mix-blend-screen' />
            </div>

            <div className='container mx-auto relative z-10 pt-[180px] md:pt-[200px]'>
                {/* Header */}
                <div className='max-w-4xl mb-24'>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className='flex items-center gap-3 text-primary mb-6 font-mono text-xs font-black'
                    >
                        <div className='p-1.5 rounded-lg bg-primary/20'>
                            <BookOpen size={16} />
                        </div>
                        <span className='uppercase tracking-[0.3em]'>Intelligence Hub / v2.0</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className='text-4xl md:text-6xl lg:text-7xl font-actioness font-bold uppercase tracking-tight leading-[0.9] text-white mb-12 flex flex-col'
                    >
                        <span className="whitespace-nowrap">{t('common.knowledgeBase.title')}</span>
                        <span className='text-primary whitespace-nowrap'>{t('common.knowledgeBase.subtitle')}</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className='text-gray-400 text-xl font-parker max-w-2xl mb-12 leading-relaxed'
                    >
                        {t('common.knowledgeBase.description')}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className='relative group max-w-2xl'
                    >
                        <div className='absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/5 to-transparent rounded-2xl blur-md opacity-0 group-focus-within:opacity-100 transition-opacity duration-500' />
                        <div className='relative flex items-center bg-white/5 border border-white/10 rounded-2xl'>
                            <Search className='ml-6 text-gray-500 group-focus-within:text-primary transition-colors' size={24} aria-hidden="true" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder={t('common.knowledgeBase.searchPlaceholder')}
                                className='w-full bg-transparent py-6 px-6 text-white focus:outline-none font-parker text-lg'
                                role="combobox"
                                aria-expanded={searchQuery.length > 0}
                                aria-controls="search-results-list"
                                aria-autocomplete="list"
                            />
                            {searchQuery && (
                                <button onClick={() => setSearchQuery('')} className='mr-4 text-gray-500 hover:text-white' aria-label="Clear search">
                                    <X size={20} />
                                </button>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Search Results Overlay */}
                <div aria-live="polite" className="sr-only">
                    {searchQuery && searchResults ? `${searchResults.length} results found` : ''}
                </div>
                <AnimatePresence>
                    {searchQuery && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className='max-w-2xl mb-12 glass-heavy rounded-2xl border border-white/10 overflow-hidden z-20 relative'
                        >
                            <div className='p-6 space-y-4' role="listbox" id="search-results-list">
                                {searchResults && searchResults.length > 0 ? (
                                    searchResults.map((result, i) => (
                                        <button
                                            key={i}
                                            role="option"
                                            onClick={() => handleNavigation(result.id, result.type)}
                                            className='w-full text-left p-4 hover:bg-white/5 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-white/10 group/item focus:outline-none focus:bg-white/5 focus:border-primary/30'
                                        >
                                            <div className='flex items-center gap-2 mb-1'>
                                                <span className='text-[10px] font-mono text-primary uppercase group-hover/item:text-white transition-colors'>{result.type}</span>
                                                {result.category && <span className='text-[10px] font-mono text-gray-500 uppercase'>/ {result.category}</span>}
                                            </div>
                                            <h4 className='text-white font-bold group-hover/item:text-primary transition-colors'>{result.title}</h4>
                                            {result.content && <p className='text-gray-400 text-sm line-clamp-2 mt-2 font-parker'>{result.content}</p>}
                                        </button>
                                    ))
                                ) : (
                                    <div className='text-center py-8 text-gray-500 font-parker uppercase tracking-widest text-sm'>
                                        No results found
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Categories Grid */}
                <div className='grid md:grid-cols-3 gap-8 mb-32'>
                    {categoryConfigs.map((config, idx) => {
                        const items = t(`common.knowledgeBase.categories.${config.key}.items`, { returnObjects: true }) as any;
                        return (
                            <motion.div
                                key={config.key}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                id={`cat-${config.key}`}
                                className={`glass-heavy p-8 rounded-[32px] group border-white/5 hover:border-primary/20 transition-all duration-500 relative overflow-hidden flex flex-col h-full ${config.glow} ${highlightedId === `cat-${config.key}` ? 'ring-2 ring-primary bg-primary/10' : ''}`}
                            >
                                <div className='flex items-center justify-between mb-8'>
                                    <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${config.color} group-hover:scale-110 transition-transform duration-500 border border-white/10`}>
                                        <config.icon size={28} />
                                    </div>
                                    <span className={`text-[10px] font-mono font-black border px-2 py-1 rounded-lg ${config.color} border-current/20 bg-current/5`}>
                                        {config.badge}
                                    </span>
                                </div>

                                <h3 className='text-2xl font-bold text-white mb-6 font-actioness tracking-wide uppercase'>
                                    {t(`common.knowledgeBase.categories.${config.key}.title`)}
                                </h3>

                                <ul className='space-y-4 mb-8 flex-grow'>
                                    {Object.entries(items).map(([subKey, label]: [string, any]) => (
                                        <li key={subKey}>
                                            <button
                                                onClick={() => handleNavigation(`article-${config.key}-${subKey}`, 'article')}
                                                className='flex items-center justify-between w-full group/link text-sm text-gray-400 hover:text-white transition-colors font-parker leading-relaxed text-left'
                                            >
                                                <span className='flex-1 pr-4'>{label}</span>
                                                <ChevronRight size={16} className='opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all' />
                                            </button>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => {
                                        const externalLinks: Record<string, string> = {
                                            trading: 'https://www.investopedia.com/terms/t/trading.asp',
                                            market: 'https://www.bloomberg.com/markets',
                                            technical: 'https://en.wikipedia.org/wiki/Technical_analysis'
                                        };
                                        window.open(externalLinks[config.key], '_blank', 'noopener,noreferrer');
                                    }}
                                    className='w-full py-4 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white hover:bg-white/10 transition-all'
                                >
                                    {t('common.readMore')}
                                </button>
                            </motion.div>
                        );
                    })}
                </div>

                {/* FAQ Section */}
                <div className='grid lg:grid-cols-5 gap-16 items-start'>
                    <div className='lg:col-span-2'>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className='text-4xl md:text-6xl font-bold text-white mb-8 font-actioness leading-[0.9] uppercase'>
                                {t('common.knowledgeBase.support.title')}
                            </h2>
                            <p className='text-gray-400 text-lg font-parker mb-12'>
                                {t('common.knowledgeBase.support.description')}
                            </p>
                            <div className='space-y-4'>
                                <button className='flex items-center gap-4 p-5 rounded-[24px] bg-white/5 border border-white/5 text-white font-bold w-full hover:bg-primary hover:text-background transition-all group'>
                                    <div className='p-2 rounded-xl bg-white/10 group-hover:bg-background/20 transition-colors'>
                                        <Shield size={20} />
                                    </div>
                                    <div className='text-left'>
                                        <div className='text-sm uppercase tracking-widest font-black'>{t('common.knowledgeBase.support.partner.title')}</div>
                                        <div className='text-[10px] font-parker opacity-60'>{t('common.knowledgeBase.support.partner.desc')}</div>
                                    </div>
                                </button>
                                <button
                                    onClick={(e) => {
                                        triggerRef.current = e.currentTarget;
                                        setIsTriageOpen(true);
                                    }}
                                    className='flex items-center gap-4 p-5 rounded-[24px] bg-white/5 border border-white/5 text-white font-bold w-full hover:border-primary/50 transition-all group'
                                >
                                    <div className='p-2 rounded-xl bg-white/10 group-hover:bg-primary/20 group-hover:text-primary transition-colors'>
                                        <Zap size={20} />
                                    </div>
                                    <div className='text-left'>
                                        <div className='text-sm uppercase tracking-widest font-black text-gray-300'>{t('common.knowledgeBase.support.triage.title')}</div>
                                        <div className='text-[10px] font-parker opacity-60'>{t('common.knowledgeBase.support.triage.desc')}</div>
                                    </div>
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    <div className='lg:col-span-3 space-y-4'>
                        {faqKeys.map((key, idx) => (
                            <motion.div
                                key={key}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                id={`faq-${key}`}
                                className={`glass-heavy p-8 rounded-[32px] border-white/5 hover:border-white/20 transition-all duration-300 ${highlightedId === `faq-${key}` ? 'ring-2 ring-primary bg-primary/10' : ''}`}
                            >
                                <div className='flex items-start gap-6'>
                                    <span className='text-primary text-sm font-mono font-black pt-1'>0{idx + 1}</span>
                                    <div className='space-y-4'>
                                        <h4 className='text-xl font-bold text-white font-parker tracking-tight leading-snug'>
                                            {t(`common.knowledgeBase.faqs.${key}.q`)}
                                        </h4>
                                        <p className='text-gray-400 text-base leading-relaxed font-parker'>
                                            {t(`common.knowledgeBase.faqs.${key}.a`)}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Newsletter Box */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className='mt-32 p-16 rounded-[48px] bg-gradient-to-br from-primary/20 via-background to-background border border-primary/20 text-center relative overflow-hidden'
                >
                    <div className='absolute top-[-20%] left-[-10%] w-[40%] h-[150%] bg-primary/10 rounded-full blur-[100px] skew-x-12 -z-10' />

                    <div className='inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8'>
                        <TrendingUp size={14} /> {t('common.knowledgeBase.newsletter.badge')}
                    </div>
                    <h2 className='text-4xl md:text-7xl font-bold text-white mb-8 font-actioness uppercase tracking-tighter'>
                        {t('common.knowledgeBase.newsletter.title')} <br className='md:hidden' />
                        <span className='text-primary'>{t('common.knowledgeBase.newsletter.subtitle')}</span>
                    </h2>
                    <p className='text-gray-400 text-xl font-parker max-w-2xl mx-auto mb-12'>
                        {t('common.knowledgeBase.newsletter.desc')}
                    </p>
                    <form className='max-w-xl mx-auto flex flex-col sm:flex-row gap-4' onSubmit={e => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder={t('common.knowledgeBase.newsletter.placeholder')}
                            className='flex-1 bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-white focus:outline-none focus:border-primary/50 transition-all font-parker text-lg'
                        />
                        <button className='bg-primary text-background font-black uppercase tracking-[0.2em] text-xs px-12 py-5 rounded-2xl hover:bg-white transition-all shadow-lg hover:shadow-primary/20'>
                            {t('common.knowledgeBase.newsletter.button')}
                        </button>
                    </form>
                    <p className='mt-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest'>
                        {t('common.knowledgeBase.newsletter.disclaimer')}
                    </p>
                </motion.div>
            </div>

            {/* Support Triage Modal */}
            <AnimatePresence>
                {isTriageOpen && (
                    <div className='fixed inset-0 z-[100] flex items-center justify-center p-6'>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={handleCloseTriage}
                            className='absolute inset-0 bg-background/80 backdrop-blur-xl'
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className='relative w-full max-w-lg glass-heavy p-8 border-white/10 overflow-hidden'
                            style={{ borderRadius: '40px' }}
                        >
                            <div className='flex justify-between items-center mb-8'>
                                <h3 className='text-2xl font-bold text-white font-actioness uppercase tracking-tight'>
                                    {t('common.knowledgeBase.triageModal.title')}
                                </h3>
                                <button onClick={handleCloseTriage} className='p-2 hover:bg-white/10 rounded-full transition-colors' aria-label="Close modal">
                                    <X className='text-gray-400' />
                                </button>
                            </div>

                            <div className='space-y-6'>
                                <div>
                                    <label className='block text-xs font-black text-primary uppercase tracking-widest mb-4'>
                                        {t('common.knowledgeBase.triageModal.category')}
                                    </label>
                                    <div className='grid grid-cols-1 gap-2'>
                                        {['partner', 'tech', 'commercial'].map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setTriageCategory(cat)}
                                                className={`p-4 rounded-2xl text-left border transition-all ${triageCategory === cat
                                                    ? 'bg-primary/20 border-primary text-white'
                                                    : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                                                    }`}
                                            >
                                                <span className='font-parker'>{t(`common.knowledgeBase.triageModal.categories.${cat}`)}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className='block text-xs font-black text-primary uppercase tracking-widest mb-4'>
                                        {t('common.knowledgeBase.triageModal.message')}
                                    </label>
                                    <textarea
                                        value={triageMessage}
                                        onChange={e => setTriageMessage(e.target.value)}
                                        className='w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-primary/50 transition-all font-parker min-h-[120px]'
                                        placeholder="..."
                                    />
                                </div>

                                <div className='flex gap-4 pt-4'>
                                    <button
                                        onClick={handleCloseTriage}
                                        className='flex-1 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all'
                                    >
                                        {t('common.knowledgeBase.triageModal.cancel')}
                                    </button>
                                    <button
                                        onClick={handleTriageSubmit}
                                        disabled={!triageCategory || !triageMessage}
                                        className='flex-1 py-4 rounded-2xl bg-primary text-background font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                                    >
                                        {t('common.knowledgeBase.triageModal.proceed')}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Coming Soon Modal */}
            <AnimatePresence>
                {isComingSoonOpen && (
                    <div className='fixed inset-0 z-[110] flex items-center justify-center p-6'>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={handleCloseComingSoon}
                            className='absolute inset-0 bg-background/90 backdrop-blur-2xl'
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className='relative w-full max-w-md glass-heavy p-12 border-primary/20 text-center overflow-hidden'
                            style={{ borderRadius: '48px' }}
                        >
                            <div className='absolute -top-24 -right-24 w-48 h-48 bg-primary/20 rounded-full blur-[60px]' />

                            <div className='w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mx-auto mb-8 border border-primary/20'>
                                <Zap size={40} className='text-primary animate-pulse' />
                            </div>

                            <h3 className='text-3xl font-bold text-white font-actioness uppercase tracking-tight mb-4'>
                                Upcoming Intelligence
                            </h3>
                            <p className='text-gray-400 font-parker text-lg mb-10 leading-relaxed'>
                                This deep-dive analysis is currently being processed by our AI nodes. Join the network to receive instant decryption alerts.
                            </p>

                            <div className='space-y-4'>
                                <input
                                    type="email"
                                    placeholder="Enter your work email"
                                    className='w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-center focus:outline-none focus:border-primary/50 transition-all font-parker'
                                />
                                <button
                                    onClick={handleCloseComingSoon}
                                    className='w-full py-5 rounded-2xl bg-primary text-background font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-lg shadow-primary/20'
                                >
                                    Join Decryption List
                                </button>
                                <button
                                    onClick={handleCloseComingSoon}
                                    className='w-full py-4 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors'
                                >
                                    Close Intelligence Node
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

