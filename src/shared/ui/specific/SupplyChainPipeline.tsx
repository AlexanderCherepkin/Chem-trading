import { useState } from 'react';
import { motion } from 'framer-motion';
import PipelineModal from './PipelineModal';
import { useTranslation } from 'react-i18next';
import {
    Factory,
    FlaskConical,
    Truck,
    Ship,
    Box,
    ChevronRight,
    Zap,
    Cpu,
    Boxes
} from 'lucide-react';

const STATIONS = [
    { id: 'source', icon: Factory, color: '#39FF14' },
    { id: 'quality', icon: FlaskConical, color: '#00F0FF' },
    { id: 'rail', icon: Truck, color: '#FF00FF' },
    { id: 'sea', icon: Ship, color: '#39FF14' },
    { id: 'terminal', icon: Box, color: '#00F0FF' },
    { id: 'delivery', icon: Zap, color: '#FFD700' },
];

export default function SupplyChainPipeline() {
    const { t } = useTranslation();
    const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
    const [simLoad, setSimLoad] = useState(85);
    const [simEfficiency, setSimEfficiency] = useState(94);

    const activeStation = STATIONS.find(s => s.id === selectedStepId);
    const ActiveIcon = activeStation?.icon || null;

    return (
        <section className="relative pt-0 pb-[150px] overflow-hidden">
            {/* Simulation Control Overlay */}
            <div className="container mx-auto px-6 mb-16 relative z-30">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="glass-heavy inline-flex flex-wrap items-center gap-8 p-6 rounded-[32px] border-primary/20 shadow-2xl"
                >
                    <div className="flex items-center gap-3">
                        <Cpu className="text-primary animate-spin-slow" size={20} />
                        <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Simulation Mode</span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex flex-col gap-1">
                            <label className="text-[8px] text-gray-500 uppercase tracking-widest">Network Load</label>
                            <input
                                type="range"
                                min="0" max="100"
                                value={simLoad}
                                onChange={(e) => setSimLoad(Number(e.target.value))}
                                className="w-32 accent-primary"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label className="text-[8px] text-gray-500 uppercase tracking-widest">Efficiency Index</label>
                            <input
                                type="range"
                                min="0" max="100"
                                value={simEfficiency}
                                onChange={(e) => setSimEfficiency(Number(e.target.value))}
                                className="w-32 accent-cyan-400"
                            />
                        </div>
                    </div>

                    <div className="h-10 w-[1px] bg-white/10 hidden md:block" />

                    <div className="flex gap-4">
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-white">{simLoad}%</div>
                            <div className="text-[7px] text-gray-500 uppercase tracking-tighter">Throughput</div>
                        </div>
                        <div className="text-center">
                            <div className="text-[10px] font-bold text-cyan-400">{simEfficiency}%</div>
                            <div className="text-[7px] text-gray-500 uppercase tracking-tighter">Response Time</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <div className="container mx-auto px-6 mb-12 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-6"
                >
                    {t('activities.premium.hologramTitle')}
                </motion.div>
                <h2 className="text-3xl md:text-5xl font-actioness font-bold text-white mb-6 uppercase tracking-tight">
                    {t('activities.pipeline.title')}
                </h2>
                <div className="w-20 h-1 bg-primary mx-auto mb-8 rounded-full shadow-[0_0_20px_rgba(57,255,20,0.5)]" />
                <p className="text-gray-400 font-parker text-xl max-w-3xl mx-auto leading-relaxed">
                    {t('activities.pipeline.desc')}
                </p>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {STATIONS.map((station, idx) => (
                        <motion.div
                            key={station.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: idx * 0.1, duration: 0.8 }}
                            className="group h-full perspective-1000"
                            onClick={() => setSelectedStepId(station.id)}
                        >
                            <div className="h-full glass-heavy p-10 rounded-[40px] border-white/5 hover:border-primary/30 transition-all duration-700 relative overflow-hidden flex flex-col justify-between group-hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] group-active:scale-[0.98] transform-style-3d group-hover:rotate-x-2">

                                {/* 3D Background Index */}
                                <div
                                    className="absolute -top-4 -right-4 text-[120px] font-black text-white/[0.04] pointer-events-none select-none italic transition-transform duration-700 group-hover:translate-z-20 group-hover:text-primary/10"
                                    style={{ transform: 'translateZ(-10px)' }}
                                >
                                    0{idx + 1}
                                </div>

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-8">
                                        <div
                                            className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-background transition-all duration-700 shadow-[0_0_50px_rgba(57,255,20,0.1)] group-hover:shadow-[0_0_40px_rgba(57,255,20,0.4)]"
                                            style={{ transform: 'translateZ(30px)' }}
                                        >
                                            <station.icon size={36} />
                                        </div>

                                        <button
                                            onClick={(e) => { e.stopPropagation(); /* Trigger AR */ }}
                                            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[8px] font-black text-white/40 uppercase tracking-widest hover:border-primary/50 hover:text-primary transition-all flex items-center gap-2"
                                        >
                                            <Boxes size={12} />
                                            {t('activities.premium.arView')}
                                        </button>
                                    </div>

                                    <h3
                                        className="text-2xl font-bold text-white mb-4 font-actioness uppercase tracking-widest group-hover:text-primary transition-colors"
                                        style={{ transform: 'translateZ(20px)' }}
                                    >
                                        {t(`activities.pipeline.steps.${station.id}.label`)}
                                    </h3>
                                    <p className="text-gray-400 text-base font-parker leading-relaxed mb-8 opacity-80 group-hover:opacity-100 transition-opacity">
                                        {t(`activities.pipeline.steps.${station.id}.desc`)}
                                    </p>
                                </div>

                                <div className="relative z-10 pt-8 border-t border-white/5 flex items-center justify-between">
                                    <div className="space-y-4 w-full">
                                        <div>
                                            <div className="text-[10px] text-gray-500 uppercase font-black tracking-[0.2em] mb-2">{t('activities.marketRates.trend')}</div>
                                            <div className="flex items-end gap-3">
                                                <div className="text-2xl font-black text-primary font-mono tracking-tighter shadow-primary/20 drop-shadow-md">
                                                    {t(`activities.pipeline.steps.${station.id}.metric`)}
                                                </div>
                                                {/* Simulation Indicator */}
                                                <div className="h-1 bg-primary/20 flex-1 mb-2 rounded-full overflow-hidden">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        animate={{ width: `${simLoad}%` }}
                                                        className="h-full bg-primary"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="flex flex-col">
                                                    <span className="text-[8px] text-gray-600 uppercase">Latency</span>
                                                    <span className="text-[10px] font-bold text-white">{(100 - simEfficiency) * (idx + 1) / 2}ms</span>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[8px] text-gray-600 uppercase">Status</span>
                                                    <span className="text-[10px] font-bold text-primary">LIVE</span>
                                                </div>
                                            </div>

                                            <div
                                                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/50 transition-all"
                                            >
                                                <ChevronRight size={24} className="text-white/20 group-hover:text-primary transition-colors" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Scanline Overlay */}
                                <div className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity duration-700 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <PipelineModal
                isOpen={!!selectedStepId}
                onClose={() => setSelectedStepId(null)}
                stepId={selectedStepId}
                icon={ActiveIcon}
            />
        </section>
    );
}
