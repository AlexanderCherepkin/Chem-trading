import { motion } from 'framer-motion';
import { ShieldCheck, Award, Zap, CheckCircle2 } from 'lucide-react';

const certificates = [
    { name: 'REACH', icon: ShieldCheck, color: 'text-blue-400', glow: 'shadow-blue-500/20' },
    { name: 'ISO 9001', icon: Award, color: 'text-primary', glow: 'shadow-primary/20' },
    { name: 'ISO 14001', icon: Zap, color: 'text-purple-400', glow: 'shadow-purple-500/20' },
    { name: 'Safety First', icon: CheckCircle2, color: 'text-orange-400', glow: 'shadow-orange-500/20' },
];

const partners = [
    'Rosneft', 'Sibur', 'SOCAR', 'KazMunayGas', 'TotalEnergies', 'Shell', 'Gazprom', 'Lukoil'
];

export default function TrustMarquee() {
    return (
        <section className='py-24 bg-surface/10 border-y border-white/5 relative overflow-hidden'>
            {/* Background Ambient Light */}
            <div className='absolute top-0 left-1/4 w-96 h-96 bg-primary/5 blur-[120px] rounded-full pointer-events-none' />
            <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none' />

            <div className='container mx-auto px-6 mb-20'>
                <div className='flex flex-wrap justify-center gap-8 md:gap-16'>
                    {certificates.map((cert, idx) => (
                        <motion.div
                            key={cert.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className='group relative cursor-pointer'
                        >
                            <div className={`w-24 h-24 rounded-2xl bg-white/2 border border-white/10 flex flex-col items-center justify-center p-4 transition-all duration-500 group-hover:border-primary/40 group-hover:bg-white/5 group-hover:-translate-y-2 group-hover:shadow-2xl ${cert.glow}`}>
                                <cert.icon className={`w-8 h-8 mb-2 transition-colors duration-500 ${cert.color} group-hover:text-white`} />
                                <span className='text-[10px] font-black font-mono text-white/30 uppercase tracking-widest text-center group-hover:text-white transition-colors'>
                                    {cert.name}
                                </span>

                                {/* Inner Glow */}
                                <div className='absolute inset-0 bg-primary/0 group-hover:bg-primary/5 rounded-2xl transition-all duration-500' />
                            </div>

                            {/* Active Indicator */}
                            <div className='absolute -bottom-4 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 group-hover:w-8 transition-all duration-500' />
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className='relative'>
                {/* Gradient Masks */}
                <div className='absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-background to-transparent z-10' />
                <div className='absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-background to-transparent z-10' />

                <div className='flex overflow-x-hidden'>
                    <motion.div
                        className='flex gap-24 py-6 items-center whitespace-nowrap'
                        animate={{ x: [0, -1500] }}
                        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    >
                        {[...partners, ...partners, ...partners].map((partner, idx) => (
                            <div key={idx} className='group flex items-center gap-4 cursor-pointer'>
                                <span className='text-4xl md:text-6xl font-black text-white/5 uppercase font-actioness tracking-[0.3em] group-hover:text-primary/40 group-hover:scale-110 transition-all duration-700 pointer-events-auto'>
                                    {partner}
                                </span>
                                <div className='w-2 h-2 rounded-full bg-white/5 group-hover:bg-primary/20 transition-colors' />
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
