import { motion } from 'framer-motion';
import { Landmark, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const buyRateData = [
    { pair: 'USD / KGS', buy: '89.50', sell: '90.20', up: true },
    { pair: 'EUR / KGS', buy: '97.10', sell: '98.05', up: false },
    { pair: 'RUB / KGS', buy: '0.985', sell: '1.02', up: true },
    { pair: 'KZT / KGS', buy: '0.198', sell: '0.215', up: true },
    { label: 'Diesel (Spot)', buy: '78,500', unit: 'KGS/t', up: true },
    { label: 'Gasoline AI-92', buy: '62,200', unit: 'KGS/t', up: false },
    { label: 'Propane-Butane', buy: '42,000', unit: 'KGS/t', up: true },
];

export default function FooterTicker() {

    return (
        <div className='w-full bg-transparent py-0.5 md:py-1 overflow-hidden relative z-40'>
            <div className='absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10' />
            <div className='absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10' />

            <motion.div
                className='flex whitespace-nowrap gap-4 md:gap-8 px-6'
                animate={{ x: [0, -1200] }}
                transition={{
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {[...buyRateData, ...buyRateData].map((item, idx) => (
                    <div key={idx} className='flex items-center gap-4 group'>
                        <div className='flex items-center gap-2'>
                            <Landmark size={14} className='text-primary/60' />
                            <span className='text-[9px] md:text-[10px] font-mono text-white uppercase tracking-widest'>
                                {'pair' in item ? item.pair : item.label}
                            </span>
                        </div>

                        <div className='flex items-center gap-3'>
                            <div className='flex flex-col'>
                                <span className='text-[8px] md:text-[9px] text-white/70 uppercase font-black tracking-tighter leading-none mb-0.5'>Buy Rate</span>
                                <span className='text-xs md:text-sm font-bold text-white font-mono leading-none'>
                                    {'pair' in item ? item.buy : item.buy}
                                    {'unit' in item && <span className='text-[9px] ml-1.5 text-gray-400 font-normal'>{item.unit}</span>}
                                </span>
                            </div>

                            <div className={`flex items-center self-end mb-0.5 ${item.up ? 'text-primary' : 'text-red-500'}`}>
                                {item.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                            </div>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
