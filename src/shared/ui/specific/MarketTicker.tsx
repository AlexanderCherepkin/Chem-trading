import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const mockPrices = [
    { name: 'Brent Crude', price: '82.45', change: '+1.2%', up: true },
    { name: 'Natural Gas', price: '2.34', change: '-0.4%', up: false },
    { name: 'Naphtha', price: '645.20', change: '+0.8%', up: true },
    { name: 'Methanol', price: '320.15', change: '+2.1%', up: true },
    { name: 'Propane', price: '450.00', change: '-1.2%', up: false },
    { name: 'Benzene', price: '920.80', change: '+0.5%', up: true },
];

export default function MarketTicker() {
    return (
        <div className='w-full bg-transparent py-0.5 md:py-1 overflow-hidden relative z-50'>
            <div className='absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10' />
            <div className='absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10' />

            <motion.div
                className='flex whitespace-nowrap gap-6 md:gap-10 px-4'
                animate={{ x: [0, -1000] }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {[...mockPrices, ...mockPrices].map((item, idx) => (
                    <div key={idx} className='flex items-center gap-3 md:gap-5 group'>
                        <span className='text-[9px] md:text-[10px] font-mono text-white uppercase tracking-[0.2em]'>{item.name}</span>
                        <span className='text-xs md:text-sm font-bold text-white font-parker tracking-tighter'>{item.price}</span>
                        <div className={`flex items-center gap-1.5 text-[9px] md:text-[11px] font-bold ${item.up ? 'text-primary' : 'text-red-500'}`}>
                            {item.up ? <TrendingUp className='w-2.5 h-2.5 md:w-3 md:h-3' /> : <TrendingDown className='w-2.5 h-2.5 md:w-3 md:h-3' />}
                            {item.change}
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
