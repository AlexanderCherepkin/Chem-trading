import { motion } from 'framer-motion';
import { Zap, AlertCircle, ArrowRight } from 'lucide-react';

const signals = [
    {
        id: 1,
        type: 'BUY',
        product: 'Diesel Euro-5',
        reason: 'Mediterranean supply dip + seasonal demand spike',
        confidence: '92%',
        impact: 'High',
        time: 'Just now'
    },
    {
        id: 2,
        type: 'HOLD',
        product: 'Methanol',
        reason: 'Price stabilization predicted for next 48h',
        confidence: '78%',
        impact: 'Medium',
        time: '12m ago'
    }
];

export default function AITradingSignals() {

    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                    <div className='p-2 rounded-xl bg-primary/20 text-primary'>
                        <Zap size={18} />
                    </div>
                    <h3 className='text-xl font-bold text-white font-actioness'>AI Trading Signals</h3>
                </div>
                <span className='text-[10px] font-mono text-primary animate-pulse'>REAL_TIME_COMPUTING</span>
            </div>

            <div className='space-y-4 font-parker'>
                {signals.map((signal) => (
                    <motion.div
                        key={signal.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        className='p-5 rounded-2xl bg-white/2 border border-white/5 hover:border-primary/20 transition-all group'
                    >
                        <div className='flex items-start justify-between mb-3'>
                            <div>
                                <div className='flex items-center gap-2 mb-1'>
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${signal.type === 'BUY' ? 'bg-primary text-background' : 'bg-yellow-500/20 text-yellow-500'
                                        }`}>
                                        {signal.type}
                                    </span>
                                    <span className='text-sm font-bold text-white'>{signal.product}</span>
                                </div>
                                <p className='text-xs text-gray-500 leading-relaxed'>{signal.reason}</p>
                            </div>
                            <div className='text-right'>
                                <div className='text-lg font-bold text-primary font-mono'>{signal.confidence}</div>
                                <div className='text-[8px] text-gray-600 uppercase font-black'>Confidence</div>
                            </div>
                        </div>

                        <div className='flex items-center justify-between pt-3 border-t border-white/5'>
                            <div className='flex items-center gap-4'>
                                <div className='flex items-center gap-1.5'>
                                    <AlertCircle size={10} className='text-gray-500' />
                                    <span className='text-[10px] text-gray-500 uppercase font-black'>Impact: {signal.impact}</span>
                                </div>
                                <span className='text-[10px] text-gray-600 font-mono'>{signal.time}</span>
                            </div>
                            <button className='text-[10px] font-black uppercase text-primary hover:text-white flex items-center gap-1 transition-colors'>
                                Execute <ArrowRight size={10} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <button className='w-full py-3 rounded-xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/10 transition-all'>
                View Detailed Analysis Hub
            </button>
        </div>
    );
}
