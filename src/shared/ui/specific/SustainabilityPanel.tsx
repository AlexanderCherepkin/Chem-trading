import { motion } from 'framer-motion';
import { Leaf, Droplets, Wind, ShieldCheck, Info } from 'lucide-react';

const metrics = [
    { label: 'Carbon Saved', value: '1.2k', unit: 'tons', icon: Wind, color: 'text-primary' },
    { label: 'Green Energy', value: '85%', unit: 'usage', icon: Zap, color: 'text-yellow-500' },
    { label: 'Water Recycling', value: '92%', unit: 'efficiency', icon: Droplets, color: 'text-blue-500' },
];

export default function SustainabilityPanel() {
    return (
        <section className='py-24 px-6 relative'>
            <div className='container mx-auto'>
                <div className='max-w-4xl'>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        className='bg-primary/5 border border-primary/20 p-12 rounded-[40px] relative overflow-hidden'
                    >
                        {/* Decorative Leaf Icon Background */}
                        <div className='absolute -right-20 -bottom-20 opacity-5 rotate-12 pointer-events-none'>
                            <Leaf size={400} />
                        </div>

                        <div className='relative z-10'>
                            <div className='flex items-center gap-3 text-primary mb-6 font-mono text-sm'>
                                <Leaf size={18} />
                                <span className='uppercase tracking-widest'>Sustainability Commitments</span>
                            </div>

                            <h2 className='text-3xl md:text-5xl font-bold text-white mb-8 font-actioness uppercase tracking-tight'>
                                Building a <span className='text-primary'>Greener Supply Chain</span>
                            </h2>

                            <p className='text-gray-400 font-parker text-lg mb-12 max-w-2xl leading-relaxed'>
                                We are committed to reducing the carbon footprint of chemical logistics through intermodal efficiency and carbon-neutral certification paths for our partners.
                            </p>

                            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-12'>
                                {metrics.map((m, idx) => (
                                    <motion.div
                                        key={m.label}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className='glass p-6 rounded-2xl border border-white/5'
                                    >
                                        <div className={`p-2 rounded-xl bg-white/5 w-fit mb-4 ${m.color}`}>
                                            <m.icon size={20} />
                                        </div>
                                        <div className='text-2xl font-bold text-white mb-1'>{m.value}</div>
                                        <div className='text-[10px] text-gray-500 uppercase font-black tracking-widest leading-none mb-1'>{m.unit}</div>
                                        <div className='text-xs text-gray-400 font-parker'>{m.label}</div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className='flex flex-wrap gap-4'>
                                <div className='flex items-center gap-2 glass px-4 py-2 rounded-full border border-primary/20'>
                                    <ShieldCheck className='text-primary' size={14} />
                                    <span className='text-[10px] font-bold text-white uppercase tracking-widest'>ISO 14001:2015</span>
                                </div>
                                <div className='flex items-center gap-2 glass px-4 py-2 rounded-full border border-primary/20'>
                                    <ShieldCheck className='text-primary' size={14} />
                                    <span className='text-[10px] font-bold text-white uppercase tracking-widest'>ECOVADIS GOLD</span>
                                </div>
                                <button className='flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px] hover:gap-4 transition-all ml-auto'>
                                    Download Impact Report <Info size={14} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

// Fixed import for Zap
import { Zap } from 'lucide-react';
