import { useState, useEffect, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface MobileLazySectionProps {
    children: ReactNode;
    /** Skeleton height on mobile (default: 200px) */
    skeletonHeight?: string;
    /** Label shown on the load button */
    label?: string;
}

function useIsMobile(breakpoint = 768) {
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.innerWidth < breakpoint : false
    );

    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
        const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener('change', handler);
        setIsMobile(mq.matches);
        return () => mq.removeEventListener('change', handler);
    }, [breakpoint]);

    return isMobile;
}

export default function MobileLazySection({
    children,
    skeletonHeight = '200px',
    label,
}: MobileLazySectionProps) {
    const { t } = useTranslation();
    const isMobile = useIsMobile();
    const [isLoaded, setIsLoaded] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // On desktop, always render
    if (!isMobile) return <>{children}</>;

    // On mobile, show skeleton until user opts in
    if (!isLoaded) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col items-center justify-center gap-4 p-6"
                style={{ minHeight: skeletonHeight }}
            >
                {/* Skeleton bars */}
                <div className="w-full space-y-3">
                    <div className="h-3 bg-white/5 rounded-full w-3/4 animate-pulse" />
                    <div className="h-3 bg-white/5 rounded-full w-1/2 animate-pulse" />
                    <div className="h-8 bg-white/5 rounded-lg w-full animate-pulse" />
                    <div className="h-3 bg-white/5 rounded-full w-2/3 animate-pulse" />
                </div>

                <div className="text-center mt-2">
                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-3">
                        {label || t('common.heavyContent', 'Heavy content')}
                    </p>
                    <p className="text-xs text-gray-600 mb-4 max-w-[240px] mx-auto">
                        {t('common.heavyContentDesc', 'Loading this section may affect performance on mobile devices.')}
                    </p>
                    <button
                        onClick={() => {
                            setIsLoading(true);
                            // Small delay to show loading state
                            requestAnimationFrame(() => {
                                setTimeout(() => {
                                    setIsLoaded(true);
                                    setIsLoading(false);
                                }, 100);
                            });
                        }}
                        disabled={isLoading}
                        className="px-5 py-2.5 bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-primary/20 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2 mx-auto"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 size={14} className="animate-spin" />
                                {t('common.loading', 'Loading...')}
                            </>
                        ) : (
                            <>
                                <BarChart3 size={14} />
                                {t('common.loadSection', 'Load section')}
                            </>
                        )}
                    </button>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {children}
        </motion.div>
    );
}
