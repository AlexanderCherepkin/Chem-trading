import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Shield, Paperclip, Languages, RefreshCcw } from 'lucide-react';
import { useAuth } from '@/shared/providers/AuthContext';

interface Message {
    id: string;
    text: string;
    translatedText?: string;
    sender: 'user' | 'manager';
    timestamp: Date;
    isSystem?: boolean;
    language?: string;
}

export default function LiveChat() {
    const { user } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [isTranslating, setIsTranslating] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'SYSTEM_CONNECTED: Secure channel established for 256-bit SSL communication.',
            sender: 'manager',
            timestamp: new Date(),
            isSystem: true
        },
        {
            id: '2',
            text: 'Welcome to the Chem Trading Trade Desk. How can I assist you with your orders today?',
            sender: 'manager',
            timestamp: new Date(),
            language: 'en'
        },
    ]);

    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputValue,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, newMessage]);
        setInputValue('');

        // Mock manager response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                text: 'Received. Our desk is reviewing the current spot prices for your request. One moment...',
                translatedText: 'Получено. Наш отдел проверяет текущие спотовые цены по вашему запросу. Один момент...',
                sender: 'manager',
                timestamp: new Date(),
                language: 'en'
            }]);
        }, 1500);
    };

    const toggleTranslation = () => {
        setIsTranslating(!isTranslating);
    };

    if (!user) return null;

    return (
        <>
            {/* Floating Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Live Chat"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className='fixed bottom-8 right-8 z-[100] w-16 h-16 bg-primary text-background rounded-full shadow-[0_0_30px_rgba(57,255,20,0.4)] flex items-center justify-center'
            >
                <AnimatePresence mode='wait'>
                    {isOpen ? (
                        <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }}>
                            <X size={28} />
                        </motion.div>
                    ) : (
                        <motion.div key="open" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }}>
                            <MessageSquare size={28} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
                        exit={{ opacity: 0, y: 100, scale: 0.9, x: 50 }}
                        className='fixed bottom-28 right-8 z-[100] w-[400px] h-[600px] glass-heavy rounded-[32px] overflow-hidden border border-white/10 shadow-2xl flex flex-col'
                    >
                        {/* Header */}
                        <div className='bg-primary/10 border-b border-white/5 p-6'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-4'>
                                    <div className='relative'>
                                        <div className='w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary border border-primary/30'>
                                            <Shield size={24} />
                                        </div>
                                        <div className='absolute -bottom-1 -right-1 w-4 h-4 bg-primary border-2 border-background rounded-full' />
                                    </div>
                                    <div>
                                        <h4 className='text-white font-bold font-actioness tracking-wide'>Trade Desk Advisor</h4>
                                        <p className='text-[10px] text-primary uppercase font-black tracking-widest'>SECURE_SESSION: ACTIVE</p>
                                    </div>
                                </div>
                                <button
                                    onClick={toggleTranslation}
                                    aria-label="Toggle translation"
                                    className={`p-2 rounded-xl border transition-all ${isTranslating ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-gray-500'}`}
                                    title="AI Auto-Translation"
                                >
                                    <Languages size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Messages */}
                        <div
                            ref={scrollRef}
                            className='flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide'
                        >
                            {messages.map((msg) => (
                                <div
                                    key={msg.id}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[80%] space-y-2`}>
                                        <div className={`p-4 rounded-2xl text-sm font-parker group relative ${msg.isSystem
                                            ? 'bg-white/5 border border-white/5 text-gray-500 font-mono text-[10px] text-center'
                                            : msg.sender === 'user'
                                                ? 'bg-primary text-background font-bold rounded-tr-none'
                                                : 'bg-white/10 text-white rounded-tl-none border border-white/5'
                                            }`}>
                                            {isTranslating && msg.translatedText ? (
                                                <div className='space-y-2'>
                                                    <div className='text-[10px] text-primary/60 font-black uppercase flex items-center gap-1 mb-1'>
                                                        <RefreshCcw size={10} className='animate-spin-slow' /> AI_TRANSLATION
                                                    </div>
                                                    {msg.translatedText}
                                                </div>
                                            ) : (
                                                msg.text
                                            )}
                                        </div>
                                        <div className={`flex items-center gap-2 text-[8px] text-gray-500 font-mono uppercase ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            {msg.language && (
                                                <span className='px-1.5 py-0.5 rounded bg-white/5 border border-white/10'>{msg.language}</span>
                                            )}
                                            {msg.sender === 'manager' && !msg.isSystem && <span className='text-primary'>• VERIFIED</span>}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input */}
                        <div className='p-6 bg-background/50 border-t border-white/5'>
                            <div className='relative'>
                                <input
                                    type="text"
                                    value={inputValue}
                                    onChange={(e) => setInputValue(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type your message..."
                                    className='w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-24 text-sm text-white focus:outline-none focus:border-primary/50 transition-all font-parker'
                                />
                                <div className='absolute right-2 top-2 flex items-center gap-2'>
                                    <button aria-label="Attach File" className='p-2 text-gray-400 hover:text-white transition-colors'>
                                        <Paperclip size={18} />
                                    </button>
                                    <button
                                        onClick={handleSend}
                                        aria-label="Send Message"
                                        className='p-2 bg-primary text-background rounded-xl hover:scale-105 transition-all'
                                    >
                                        <Send size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
