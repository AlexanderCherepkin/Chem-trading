import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, TrendingUp, Shield, MessageSquare, BrainCircuit } from 'lucide-react';

export default function PersonalAIAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');

    const quickActions = [
        { icon: TrendingUp, label: 'Market Outlook', color: 'text-primary' },
        { icon: Shield, label: 'Risk Analysis', color: 'text-blue-400' },
        { icon: BrainCircuit, label: 'Trade Suggestions', color: 'text-purple-400' },
    ];

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                className='fixed bottom-8 right-24 z-50 w-16 h-16 rounded-full bg-primary text-background flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)] hover:shadow-primary/60 transition-shadow'
            >
                <Bot size={32} />
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className='absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full border-2 border-primary'
                />
            </motion.button>

            {/* Sidebar / Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%', opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: '100%', opacity: 0 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className='fixed top-0 right-0 h-full w-full md:w-[400px] z-[60] glass-heavy border-l border-white/10 shadow-2xl flex flex-col'
                    >
                        {/* Header */}
                        <div className='p-6 border-b border-white/5 flex items-center justify-between bg-white/5'>
                            <div className='flex items-center gap-3'>
                                <div className='p-2 rounded-xl bg-primary/20 text-primary'>
                                    <Sparkles size={20} />
                                </div>
                                <div>
                                    <h3 className='font-actioness font-bold text-white uppercase tracking-wider'>Artemiy AI</h3>
                                    <span className='text-[10px] text-primary font-mono font-black uppercase tracking-tighter'>Personal Trading Partner</span>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className='p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-500 hover:text-white'
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Content */}
                        <div className='flex-grow overflow-y-auto p-6 space-y-8'>
                            {/* Insight Card */}
                            <div className='p-5 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20'>
                                <h4 className='text-xs font-black text-primary uppercase mb-3 flex items-center gap-2'>
                                    <TrendingUp size={14} /> Daily Insight
                                </h4>
                                <p className='text-sm text-gray-300 font-parker leading-relaxed'>
                                    Analysis indicates a potential supply tightening in the Mediterranean hub. Brent exposure recommended for hedge positions.
                                </p>
                            </div>

                            {/* Quick Actions */}
                            <div className='space-y-3'>
                                <h4 className='text-[10px] font-black text-gray-500 uppercase tracking-widest px-1'>Expert Analysis</h4>
                                <div className='grid grid-cols-1 gap-2'>
                                    {quickActions.map((action) => (
                                        <button
                                            key={action.label}
                                            className='flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all group'
                                        >
                                            <action.icon size={18} className={action.color} />
                                            <span className='text-sm text-gray-300 group-hover:text-white transition-colors'>{action.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Chat History (Empty Placeholder) */}
                            <div className='mt-auto flex flex-col items-center justify-center py-12 text-center'>
                                <MessageSquare size={48} className='text-white/5 mb-4' />
                                <p className='text-xs text-gray-500 uppercase font-black tracking-widest'>How can I assist your trades today?</p>
                            </div>
                        </div>

                        {/* Input Area */}
                        <div className='p-6 bg-white/5 border-t border-white/5'>
                            <div className='relative'>
                                <input
                                    type='text'
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder='Ask anything...'
                                    className='w-full bg-background/50 border border-white/10 rounded-xl py-4 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-primary/50 transition-all font-parker'
                                />
                                <button className='absolute right-2 top-2 p-2 bg-primary text-background rounded-lg hover:scale-105 transition-transform'>
                                    <Send size={18} />
                                </button>
                            </div>
                            <div className='mt-4 flex items-center gap-2 justify-center'>
                                <div className='w-1 h-1 rounded-full bg-primary animate-pulse' />
                                <span className='text-[10px] text-gray-500 uppercase font-black'>Artemiy is ready to calculate</span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Overlay */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsOpen(false)}
                    className='fixed inset-0 bg-background/60 backdrop-blur-sm z-[55]'
                />
            )}
        </>
    );
}
