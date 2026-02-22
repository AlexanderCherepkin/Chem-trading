import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
    height?: string;
    className?: string;
}

export default function SkeletonLoader({ height = '200px', className = '' }: SkeletonLoaderProps) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`w-full rounded-2xl border border-white/5 bg-white/[0.02] flex flex-col gap-4 p-6 relative overflow-hidden ${className}`}
            style={{ minHeight: height }}
        >
            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent z-10" />

            {/* Skeleton lines */}
            <div className="w-full space-y-3 z-0">
                <div className="h-3 bg-white/5 rounded-full w-3/4" />
                <div className="h-3 bg-white/5 rounded-full w-1/2" />
                <div className="h-8 bg-white/5 rounded-lg w-full mt-4" />
                <div className="h-3 bg-white/5 rounded-full w-2/3" />
            </div>
        </motion.div>
    );
}
