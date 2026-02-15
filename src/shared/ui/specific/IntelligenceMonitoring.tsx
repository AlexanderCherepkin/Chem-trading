import { useState, useEffect } from 'react';
import { Activity, Zap, Cpu, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Metrics {
    latency: number;
    tokensTotal: number;
    tokensLastRequest: number;
    cacheHitRate: number;
    processingTime: number;
}

export default function IntelligenceMonitoring() {
    const [isVisible, setIsVisible] = useState(false);
    const [metrics] = useState<Metrics>({
        latency: 0,
        tokensTotal: 12450,
        tokensLastRequest: 450,
        cacheHitRate: 85,
        processingTime: 1.2
    });

    // Toggle with Ctrl+Shift+I or similar (simulated for dev)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.shiftKey && e.key === 'D') {
                setIsVisible(prev => !prev);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, []);

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed bottom-6 right-6 z-50 w-80 bg-black/90 border border-primary/30 rounded-lg p-4 backdrop-blur-xl shadow-2xl shadow-primary/10 font-mono text-[11px]"
            >
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
                    <div className="flex items-center gap-2 text-primary">
                        <Activity className="w-3 h-3" />
                        <span className="uppercase tracking-widest font-bold">Intel_Metrics_v4</span>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <div className="text-white/40 uppercase">Avg_Latency</div>
                        <div className="text-white flex items-center gap-2">
                            <Clock className="w-3 h-3 text-primary" />
                            {metrics.latency}ms
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-white/40 uppercase">Total_Tokens</div>
                        <div className="text-white flex items-center gap-2">
                            <Zap className="w-3 h-3 text-yellow-400" />
                            {metrics.tokensTotal.toLocaleString()}
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-white/40 uppercase">Process_Time</div>
                        <div className="text-white flex items-center gap-2">
                            <Cpu className="w-3 h-3 text-blue-400" />
                            {metrics.processingTime}s
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-white/40 uppercase">Cache_Hit</div>
                        <div className="text-primary font-bold">
                            {metrics.cacheHitRate}%
                        </div>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/10 space-y-2">
                    <div className="flex justify-between text-[10px]">
                        <span className="text-white/30 uppercase">Last_Prompt_Tokens</span>
                        <span className="text-primary">{metrics.tokensLastRequest}</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.random() * 100}%` }}
                            className="h-full bg-primary"
                        />
                    </div>
                </div>

                <div className="mt-4 text-[9px] text-white/20 italic">
                    Press Ctrl+Shift+D to dismiss console
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
