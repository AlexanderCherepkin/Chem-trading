import { motion } from 'framer-motion';
import { Calendar, Globe, Zap, TrendingUp, TrendingDown } from 'lucide-react';

const events = [
    {
        time: '14:30',
        currency: 'USD',
        event: 'Retail Sales MoM',
        impact: 'High',
        forecast: '0.4%',
        previous: '0.2%',
        trend: 'up'
    },
    {
        time: '16:00',
        currency: 'EUR',
        event: 'CPI Flash Estimate YoY',
        impact: 'Critical',
        forecast: '2.8%',
        previous: '2.9%',
        trend: 'down'
    },
    {
        time: '18:15',
        currency: 'GBP',
        event: 'BOE Governor Speech',
        impact: 'Moderate',
        forecast: '---',
        previous: '---',
        trend: 'neutral'
    },
];

export default function EconomicCalendar() {
    return (
        <div className='glass p-8 rounded-[32px] border border-white/5 h-full flex flex-col'>
            <div className='flex items-center justify-between mb-8'>
                <div>
                    <div className='flex items-center gap-2 text-primary mb-2'>
                        <Calendar size={18} />
                        <span className='text-[10px] font-black uppercase tracking-widest'>Market Pulse</span>
                    </div>
                    <h3 className='text-2xl font-bold text-white font-actioness'>Economic Calendar</h3>
                </div>
                <div className='flex gap-4 font-mono text-[10px] text-gray-400'>
                    <div className='flex items-center gap-1 text-primary'>
                        <div className='w-1.5 h-1.5 rounded-full bg-primary animate-pulse' />
                        LIVE
                    </div>
                    <span className='bg-white/5 px-2 py-0.5 rounded'>GMT +03:00</span>
                </div>
            </div>

            <div className='flex-1 space-y-3 overflow-y-auto pr-2 scrollbar-hide'>
                {events.map((e, idx) => (
                    <motion.div
                        key={`${e.event}-${idx}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className='p-5 rounded-2xl bg-white/5 border border-white/5 group hover:border-primary/20 transition-all cursor-pointer'
                    >
                        <div className='flex items-center justify-between mb-4'>
                            <div className='flex items-center gap-3'>
                                <span className='text-xs font-mono text-gray-400'>{e.time}</span>
                                <div className='flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10'>
                                    <Globe size={10} className='text-gray-500' />
                                    <span className='text-[10px] font-bold text-white'>{e.currency}</span>
                                </div>
                            </div>

                            <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.1em] shadow-lg
                                ${e.impact === 'Critical' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
                                    e.impact === 'High' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                                        'bg-white/10 text-gray-400 border border-white/10'}
                            `}>
                                <Zap size={8} className={e.impact === 'Critical' ? 'animate-pulse' : ''} /> {e.impact}
                            </div>
                        </div>

                        <h4 className='text-sm font-bold text-white mb-4 font-parker group-hover:text-primary transition-colors'>{e.event}</h4>

                        <div className='grid grid-cols-2 gap-4 border-t border-white/5 pt-4'>
                            <div>
                                <div className='text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1'>Forecast</div>
                                <div className='text-xs font-mono text-white'>{e.forecast}</div>
                            </div>
                            <div>
                                <div className='text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1'>Previous</div>
                                <div className='flex items-center gap-2'>
                                    <span className='text-xs font-mono text-gray-400 text-line-through'>{e.previous}</span>
                                    {e.trend === 'up' && <TrendingUp size={12} className='text-primary' />}
                                    {e.trend === 'down' && <TrendingDown size={12} className='text-red-500' />}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <button className='mt-8 w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:bg-primary/10 hover:text-primary hover:border-primary/20 transition-all'>
                View Full Calendar
            </button>
        </div>
    );
}
