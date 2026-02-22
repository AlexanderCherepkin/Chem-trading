import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, Sparkles, TrendingUp, Shield, MessageSquare, BrainCircuit, User, RotateCcw } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface ChatMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    isTyping?: boolean;
}

export default function PersonalAIAssistant() {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [isThinking, setIsThinking] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isOpen]);

    // Lock body scroll when chat is open on mobile
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const quickActions = [
        { icon: TrendingUp, label: t('aiAssistant.marketOutlook'), color: 'text-primary' },
        { icon: Shield, label: t('aiAssistant.riskAnalysis'), color: 'text-blue-400' },
        { icon: BrainCircuit, label: t('aiAssistant.tradeSuggestions'), color: 'text-purple-400' },
    ];

    const generateResponse = (input: string) => {
        const lowerInput = input.toLowerCase();

        if (lowerInput.includes('market') || lowerInput.includes('outlook') || lowerInput.includes('рынк') || lowerInput.includes('обзор')) {
            return t('aiAssistant.responses.market');
        }
        if (lowerInput.includes('risk') || lowerInput.includes('риск')) {
            return t('aiAssistant.responses.risk');
        }
        if (lowerInput.includes('trade') || lowerInput.includes('suggestion') || lowerInput.includes('торг') || lowerInput.includes('идеи')) {
            return t('aiAssistant.responses.trade');
        }

        const genericResponses = t('aiAssistant.responses.generic', { returnObjects: true }) as string[];
        return genericResponses[Math.floor(Math.random() * genericResponses.length)];
    };

    const handleReset = () => {
        setMessages([]);
        setMessage('');
        setIsThinking(false);
    };

    const handleSendMessage = (text: string = message) => {
        if (!text.trim() || isThinking) return;

        const userMsg: ChatMessage = {
            id: Date.now().toString(),
            role: 'user',
            content: text
        };

        setMessages(prev => [...prev, userMsg]);
        setMessage('');
        setIsThinking(true);

        const aiId = (Date.now() + 1).toString();

        setMessages(prev => [...prev, {
            id: aiId,
            role: 'assistant',
            content: '',
            isTyping: true
        }]);

        setTimeout(() => {
            const response = generateResponse(text);

            setMessages(prev => prev.map(msg =>
                msg.id === aiId ? { ...msg, content: response, isTyping: false } : msg
            ));

            setIsThinking(false);
        }, 1500 + Math.random() * 1000);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    };

    return (
        <>
            {/* Toggle Button — mobile: bottom-right corner, desktop: offset from edge */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(true)}
                aria-label="Open AI Assistant"
                className='fixed bottom-4 right-4 md:bottom-8 md:right-24 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary text-background flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.4)] hover:shadow-primary/60 transition-shadow'
            >
                <Bot size={28} className="md:hidden" />
                <Bot size={32} className="hidden md:block" />
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className='absolute -top-1 -right-1 w-3.5 h-3.5 md:w-4 md:h-4 bg-white rounded-full border-2 border-primary'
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
                        <div className='p-4 md:p-6 border-b border-white/5 flex items-center justify-between bg-white/5 shrink-0'>
                            <div className='flex items-center gap-3'>
                                <div className='p-2 rounded-xl bg-primary/20 text-primary'>
                                    <Sparkles size={20} />
                                </div>
                                <div>
                                    <h3 className='font-actioness font-bold text-white uppercase tracking-wider text-sm md:text-base'>Artemiy AI</h3>
                                    <span className='text-[10px] text-primary font-mono font-black uppercase tracking-tighter'>{t('aiAssistant.role')}</span>
                                </div>
                            </div>
                            <div className='flex items-center gap-2'>
                                {messages.length > 0 && (
                                    <button
                                        onClick={handleReset}
                                        className='p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-500 hover:text-white'
                                        title='Reset Chat'
                                    >
                                        <RotateCcw size={18} />
                                    </button>
                                )}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className='p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-500 hover:text-white'
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className='flex-grow overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6 flex flex-col'>
                            {messages.length === 0 ? (
                                <>
                                    {/* Insight Card */}
                                    <div className='p-4 md:p-5 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 shrink-0'>
                                        <h4 className='text-xs font-black text-primary uppercase mb-3 flex items-center gap-2'>
                                            <TrendingUp size={14} /> {t('aiAssistant.dailyInsight')}
                                        </h4>
                                        <p className='text-sm text-gray-300 font-parker leading-relaxed'>
                                            {t('aiAssistant.insightText')}
                                        </p>
                                    </div>

                                    {/* Quick Actions */}
                                    <div className='space-y-3 shrink-0'>
                                        <h4 className='text-[10px] font-black text-gray-500 uppercase tracking-widest px-1'>{t('aiAssistant.expertAnalysis')}</h4>
                                        <div className='grid grid-cols-1 gap-2'>
                                            {quickActions.map((action) => (
                                                <button
                                                    key={action.label}
                                                    onClick={() => handleSendMessage(action.label)}
                                                    className='flex items-center gap-3 p-3 md:p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/30 transition-all group active:scale-[0.98]'
                                                >
                                                    <action.icon size={18} className={action.color} />
                                                    <span className='text-sm text-gray-300 group-hover:text-white transition-colors cursor-pointer'>{action.label}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Empty State */}
                                    <div className='mt-auto flex flex-col items-center justify-center py-8 md:py-12 text-center'>
                                        <MessageSquare size={48} className='text-white/5 mb-4' />
                                        <p className='text-xs text-gray-500 uppercase font-black tracking-widest'>{t('aiAssistant.emptyMessage')}</p>
                                    </div>
                                </>
                            ) : (
                                <div className='space-y-4 flex flex-col justify-end min-h-full'>
                                    {messages.map((msg) => (
                                        <motion.div
                                            key={msg.id}
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            className={`flex gap-2 md:gap-3 max-w-[92%] md:max-w-[90%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                                        >
                                            <div className={`shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center ${msg.role === 'user'
                                                ? 'bg-white/10 text-white'
                                                : 'bg-primary/20 text-primary border border-primary/30'
                                                }`}>
                                                {msg.role === 'user' ? <User size={12} /> : <Bot size={12} />}
                                            </div>

                                            <div className={`p-3 rounded-2xl text-sm font-parker leading-relaxed ${msg.role === 'user'
                                                ? 'bg-white/10 text-white rounded-tr-sm'
                                                : 'bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 text-gray-200 rounded-tl-sm'
                                                }`}>
                                                {msg.isTyping ? (
                                                    <div className="flex items-center gap-1 h-5 px-1">
                                                        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                        <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 1, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                    </div>
                                                ) : (
                                                    msg.content
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                    <div ref={messagesEndRef} />
                                </div>
                            )}
                        </div>

                        {/* Input Area — with safe-area for iOS */}
                        <div className='p-4 md:p-6 bg-white/5 border-t border-white/5 shrink-0 safe-area-bottom'>
                            <div className='relative'>
                                <input
                                    type='text'
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder={t('aiAssistant.inputPlaceholder')}
                                    disabled={isThinking}
                                    className='w-full bg-background/50 border border-white/10 rounded-xl py-3 md:py-4 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-primary/50 transition-all font-parker disabled:opacity-50'
                                />
                                <button
                                    onClick={() => handleSendMessage()}
                                    disabled={!message.trim() || isThinking}
                                    className='absolute right-2 top-2 p-2 bg-primary text-background rounded-lg hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center h-[calc(100%-16px)] aspect-square'
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                            <div className='mt-3 md:mt-4 flex items-center gap-2 justify-center'>
                                <div className={`w-1 h-1 rounded-full ${isThinking ? 'bg-orange-400' : 'bg-primary'} animate-pulse`} />
                                <span className='text-[10px] text-gray-500 uppercase font-black'>
                                    {isThinking ? t('aiAssistant.calculating') : t('aiAssistant.ready')}
                                </span>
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
