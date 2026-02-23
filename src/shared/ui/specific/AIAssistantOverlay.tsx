import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface AIAssistantOverlayProps {
    activeSection?: string;
    steps?: string[];
}

export default function AIAssistantOverlay({ activeSection, steps }: AIAssistantOverlayProps) {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [currentMessage, setCurrentMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    // Messages based on section or custom steps
    useEffect(() => {
        const getMessage = () => {
            if (steps && steps.length > 0) {
                const index = activeSection === 'hero' ? 0 :
                    activeSection === 'sectors' ? 1 :
                        activeSection === 'pipeline' ? 2 :
                            activeSection === 'globe' ? 3 : 0;
                return steps[index] || steps[0];
            }
            switch (activeSection) {
                case 'hero': return t('activities.premium.aiTourStep1');
                case 'sectors': return t('activities.premium.aiTourStep2');
                case 'pipeline': return t('activities.premium.aiTourStep3');
                case 'globe': return t('activities.premium.aiTourStep4');
                default: return t('activities.premium.aiTourStep1');
            }
        };

        const msg = getMessage();
        setIsTyping(true);
        let i = 0;
        setCurrentMessage('');

        const interval = setInterval(() => {
            setCurrentMessage((prev) => prev + msg.charAt(i));
            i++;
            if (i >= msg.length) {
                clearInterval(interval);
                setIsTyping(false);
            }
        }, 30);

        return () => clearInterval(interval);
    }, [activeSection, t]);

    return (
        <div className="fixed bottom-10 right-10 z-[100] flex flex-col items-end gap-4 pointer-events-none">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 20, scale: 0.9, filter: 'blur(10px)' }}
                        className="w-[320px] glass-heavy p-6 rounded-[32px] border-primary/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto relative overflow-hidden"
                    >
                        {/* Ambient Background Glow */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 blur-[50px] rounded-full" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-2">
                                    <Sparkles size={14} className="text-primary animate-pulse" />
                                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                                        {t('activities.premium.aiInsightTitle')}
                                    </span>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close Assistant"
                                    className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
                                >
                                    <X size={12} className="text-gray-400" />
                                </button>
                            </div>

                            <div className="space-y-4">
                                <div className="text-sm text-white/90 font-parker leading-relaxed min-h-[60px]">
                                    {currentMessage}
                                    {isTyping && <span className="inline-block w-1.5 h-3 bg-primary ml-1 animate-pulse" />}
                                </div>

                                <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                                    <div className="flex-1">
                                        <div className="text-[8px] text-gray-500 uppercase tracking-widest mb-1">
                                            {t('activities.fieldOps.opStatus')}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                                            <span className="text-[10px] font-bold text-white uppercase tracking-tighter">
                                                {t('activities.statusOptimal')}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="h-8 w-[1px] bg-white/5" />
                                    <div className="flex-1">
                                        <div className="text-[8px] text-gray-500 uppercase tracking-widest mb-1">
                                            {t('activities.fieldOps.encryption')}
                                        </div>
                                        <span className="text-[10px] font-bold text-white/60">AES-256</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-1 p-1 bg-[#1A1F26]/80 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.4)] pointer-events-auto"
            >
                <motion.button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle AI Assistant"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${isOpen ? 'bg-primary text-background' : 'bg-white/5 text-primary hover:bg-white/10'
                        }`}
                >
                    <Bot size={20} className={isOpen ? 'animate-bounce' : ''} />
                    {!isOpen && <div className="absolute top-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-[#1A1F26] animate-pulse" />}
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label="Settings"
                    className="w-12 h-12 rounded-full bg-white/5 text-gray-400 flex items-center justify-center hover:bg-white/10 transition-colors"
                >
                    <Bot size={20} />
                </motion.button>
            </motion.div>
        </div>
    );
}
