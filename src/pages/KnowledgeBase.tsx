import { motion } from 'framer-motion';
import {
    BookOpen,
    FileText,
    Search,
    ChevronRight,
    GraduationCap,
    Target,
    Zap,
    TrendingUp,
    Shield
} from 'lucide-react';

const categories = [
    {
        title: 'Trading Fundamentals',
        icon: GraduationCap,
        badge: 'AI_SUMMARIZED',
        color: 'text-blue-400',
        glow: 'shadow-blue-500/20',
        items: [
            'Understanding Spot vs Future Prices',
            'Incoterms 2024: A B2B Guide',
            'Basics of Petrochemical Logistics',
        ]
    },
    {
        title: 'Market Analysis',
        icon: Target,
        badge: 'REALTIME_FEED',
        color: 'text-primary',
        glow: 'shadow-primary/20',
        items: [
            'How to Read Geopolitical Volatility',
            'Supply Chain Resilience Strategies',
            'Currency Hedge for Commodity Trades',
        ]
    },
    {
        title: 'Technical Specs',
        icon: FileText,
        badge: 'VERIFIED_DATA',
        color: 'text-purple-400',
        glow: 'shadow-purple-500/20',
        items: [
            'Diesel Euro-5 Standard Overview',
            'LPG Storage & Handling Security',
            'Chemical Purity Certification Paths',
        ]
    }
];

const faqs = [
    {
        q: "How are prices calculated on the platform?",
        a: "Our smart forecasting uses real-time data from global supply nodes combined with internal logistics efficiency metrics to provide the most accurate spot and future projections."
    },
    {
        q: "What is the typical lead time for a localized order?",
        a: "Lead times vary by region and transport mode (rail, sea, road). Generally, intermodal shipments within Eurasia take 5-12 working days."
    },
    {
        q: "Are the transactions secured by smart contracts?",
        a: "Yes, once an agreement is signed via our platform, a transaction hash is generated and logged for auditability (Phase 3 feature in progress)."
    }
];

export default function KnowledgeBase() {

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
                        className='text-5xl md:text-8xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-12'
                    >
                        Market Intelligence <br />
                        <span className='text-primary'>& Expert Insights</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className='text-gray-400 text-xl font-parker max-w-2xl mb-12 leading-relaxed'
                    >
                        Access our proprietary data layer and professional global trading intelligence hub.
                        Powered by machine learning and multi-node logistical audit trails.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className='relative group max-w-2xl'
                    >
                        <div className='absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/5 to-transparent rounded-2xl blur-md opacity-0 group-focus-within:opacity-100 transition-opacity duration-500' />
                        <div className='relative flex items-center bg-white/5 border border-white/10 rounded-2xl'>
                            <Search className='ml-6 text-gray-500 group-focus-within:text-primary transition-colors' size={24} />
                            <input
                                type="text"
                                placeholder="Search predictive reports, market guides, or trading FAQ..."
                                className='w-full bg-transparent py-6 px-6 text-white focus:outline-none font-parker text-lg'
                            />
                            <div className='mr-4 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[10px] font-black text-gray-500 uppercase tracking-widest'>
                                Enter to search
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Categories Grid */}
                <div className='grid md:grid-cols-3 gap-8 mb-32'>
                    {categories.map((cat, idx) => (
                        <motion.div
                            key={cat.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className={`glass-heavy p-8 rounded-[32px] group border-white/5 hover:border-primary/20 transition-all duration-500 relative overflow-hidden flex flex-col h-full ${cat.glow}`}
                        >
                            <div className='flex items-center justify-between mb-8'>
                                <div className={`w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center ${cat.color} group-hover:scale-110 transition-transform duration-500 border border-white/10`}>
                                    <cat.icon size={28} />
                                </div>
                                <span className={`text-[10px] font-mono font-black border px-2 py-1 rounded-lg ${cat.color} border-current/20 bg-current/5`}>
                                    {cat.badge}
                                </span>
                            </div>

                            <h3 className='text-2xl font-bold text-white mb-6 font-actioness tracking-wide uppercase'>{cat.title}</h3>

                            <ul className='space-y-4 mb-8 flex-grow'>
                                {cat.items.map((item) => (
                                    <li key={item}>
                                        <a href="#" className='flex items-center justify-between group/link text-sm text-gray-400 hover:text-white transition-colors font-parker leading-relaxed'>
                                            <span className='flex-1 pr-4'>{item}</span>
                                            <ChevronRight size={16} className='opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-1 transition-all' />
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <button className='w-full py-4 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-500 hover:text-white hover:bg-white/10 transition-all'>
                                View Library
                            </button>
                        </motion.div>
                    ))}
                </div>

                {/* FAQ Section with interactive accordion-feel */}
                <div className='grid lg:grid-cols-5 gap-16 items-start'>
                    <div className='lg:col-span-2'>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className='text-4xl md:text-6xl font-bold text-white mb-8 font-actioness leading-[0.9] uppercase'>
                                Support <br />
                                <span className='text-primary'>& Operations</span>
                            </h2>
                            <p className='text-gray-400 text-lg font-parker mb-12'>
                                Standard operating procedures and frequently asked questions for enterprise partners.
                                For direct assistance, use our automated AI Support Triage.
                            </p>
                            <div className='space-y-4'>
                                <button className='flex items-center gap-4 p-5 rounded-[24px] bg-white/5 border border-white/5 text-white font-bold w-full hover:bg-primary hover:text-background transition-all group'>
                                    <div className='p-2 rounded-xl bg-white/10 group-hover:bg-background/20 transition-colors'>
                                        <Shield size={20} />
                                    </div>
                                    <div className='text-left'>
                                        <div className='text-sm uppercase tracking-widest font-black'>Partner Support</div>
                                        <div className='text-[10px] font-parker opacity-60'>Direct encrypted communication</div>
                                    </div>
                                </button>
                                <button className='flex items-center gap-4 p-5 rounded-[24px] bg-white/5 border border-white/5 text-white font-bold w-full hover:border-primary/50 transition-all group'>
                                    <div className='p-2 rounded-xl bg-white/10 group-hover:bg-primary/20 group-hover:text-primary transition-colors'>
                                        <Zap size={20} />
                                    </div>
                                    <div className='text-left'>
                                        <div className='text-sm uppercase tracking-widest font-black text-gray-300'>AI Triage Hub</div>
                                        <div className='text-[10px] font-parker opacity-60'>Instant FAQ query resolution</div>
                                    </div>
                                </button>
                            </div>
                        </motion.div>
                    </div>

                    <div className='lg:col-span-3 space-y-4'>
                        {faqs.map((faq, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className='glass-heavy p-8 rounded-[32px] border-white/5 hover:border-white/20 transition-all duration-300'
                            >
                                <div className='flex items-start gap-6'>
                                    <span className='text-primary text-sm font-mono font-black pt-1'>0{idx + 1}</span>
                                    <div className='space-y-4'>
                                        <h4 className='text-xl font-bold text-white font-parker tracking-tight leading-snug'>
                                            {faq.q}
                                        </h4>
                                        <p className='text-gray-400 text-base leading-relaxed font-parker'>
                                            {faq.a}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Newsletter Box - Premiumized */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className='mt-32 p-16 rounded-[48px] bg-gradient-to-br from-primary/20 via-background to-background border border-primary/20 text-center relative overflow-hidden'
                >
                    <div className='absolute top-[-20%] left-[-10%] w-[40%] h-[150%] bg-primary/10 rounded-full blur-[100px] skew-x-12 -z-10' />

                    <div className='inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8'>
                        <TrendingUp size={14} /> Global Market Signals
                    </div>
                    <h2 className='text-4xl md:text-7xl font-bold text-white mb-8 font-actioness uppercase tracking-tighter'>
                        Intelligence <br className='md:hidden' />
                        <span className='text-primary'>Direct to Inbox</span>
                    </h2>
                    <p className='text-gray-400 text-xl font-parker max-w-2xl mx-auto mb-12'>
                        Join 2,500+ enterprise traders receiving our weekly predictive market analysis and logistical risk reports.
                    </p>
                    <form className='max-w-xl mx-auto flex flex-col sm:flex-row gap-4'>
                        <input
                            type="email"
                            placeholder="Professional work email"
                            className='flex-1 bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-white focus:outline-none focus:border-primary/50 transition-all font-parker text-lg'
                        />
                        <button className='bg-primary text-background font-black uppercase tracking-[0.2em] text-xs px-12 py-5 rounded-2xl hover:bg-white transition-all shadow-lg hover:shadow-primary/20'>
                            Join Intelligence
                        </button>
                    </form>
                    <p className='mt-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest'>
                        GDPR Compliant · Weekly Insights · Zero Spam
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
