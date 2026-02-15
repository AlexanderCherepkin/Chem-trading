import { useState, useMemo } from 'react';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Area,
    ReferenceLine,
    ComposedChart,
    Line
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, AlertTriangle, Zap, Fingerprint, BrainCircuit, Activity } from 'lucide-react';

const baseData = [
    { date: 'Jan 20', price: 82.5, type: 'historical', sentiment: 0.6 },
    { date: 'Feb 20', price: 84.1, type: 'historical', sentiment: 0.65 },
    { date: 'Mar 20', price: 83.8, type: 'historical', sentiment: 0.62 },
    { date: 'Apr 20', price: 85.2, type: 'historical', sentiment: 0.7 },
    { date: 'May 20', price: 86.4, type: 'historical', sentiment: 0.75 },
    { date: 'Jun 20', price: 87.1, type: 'historical', sentiment: 0.8 },
    { date: 'Jul 20', price: 86.8, type: 'historical', sentiment: 0.78 },
];

const scenarios = {
    baseline: [
        { date: 'Aug 20', price: 87.5, type: 'projection', low: 85, high: 90, sentiment: 0.75 },
        { date: 'Sep 20', price: 88.2, type: 'projection', low: 84, high: 92, sentiment: 0.72 },
        { date: 'Oct 20', price: 89.1, type: 'projection', low: 83, high: 95, sentiment: 0.7 },
        { date: 'Nov 20', price: 89.5, type: 'projection', low: 82, high: 97, sentiment: 0.68 },
    ],
    geopolitical: [
        { date: 'Aug 20', price: 92.1, type: 'projection', low: 88, high: 96, sentiment: 0.4 },
        { date: 'Sep 20', price: 98.4, type: 'projection', low: 90, high: 106, sentiment: 0.3 },
        { date: 'Oct 20', price: 105.2, type: 'projection', low: 95, high: 115, sentiment: 0.25 },
        { date: 'Nov 20', price: 112.5, type: 'projection', low: 100, high: 125, sentiment: 0.2 },
    ],
    recession: [
        { date: 'Aug 20', price: 84.2, type: 'projection', low: 82, high: 87, sentiment: 0.3 },
        { date: 'Sep 20', price: 78.5, type: 'projection', low: 74, high: 83, sentiment: 0.25 },
        { date: 'Oct 20', price: 72.1, type: 'projection', low: 65, high: 79, sentiment: 0.2 },
        { date: 'Nov 20', price: 65.8, type: 'projection', low: 58, high: 73, sentiment: 0.15 },
    ],
};

export default function PredictiveChart() {
    const [activeScenario, setActiveScenario] = useState<keyof typeof scenarios>('baseline');
    const [showXai, setShowXai] = useState(true);

    const chartData = useMemo(() => {
        const scenarioData = scenarios[activeScenario].map(item => ({
            ...item,
            xai: activeScenario === 'geopolitical' ? "Supply chain disruption from Eurasian conflict" :
                activeScenario === 'recession' ? "Global demand contraction leading to price drops" :
                    "Normal market growth and logistics efficiency"
        }));
        return [...baseData, ...scenarioData];
    }, [activeScenario]);

    const CustomTooltip = ({ active, payload, label }: any) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className='glass p-4 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-xl max-w-[240px]'>
                    <div className='flex items-center justify-between mb-4'>
                        <p className='text-[10px] font-mono text-gray-400 uppercase tracking-widest'>{label}</p>
                        {data.xai && showXai && <BrainCircuit size={14} className='text-primary animate-pulse' />}
                    </div>

                    <div className='space-y-3'>
                        <div className='flex items-center justify-between gap-4'>
                            <span className='text-xs text-gray-500'>Price:</span>
                            <span className='text-lg font-bold text-white'>${data.price || data.predicted || '---'}</span>
                        </div>

                        {data.xai && showXai && (
                            <div className='p-2 rounded-lg bg-primary/5 border border-primary/10'>
                                <div className='flex items-center gap-1.5 text-[8px] font-black text-primary uppercase tracking-widest mb-1'>
                                    <Activity size={10} /> AI_LOGIC_DRIVER
                                </div>
                                <p className='text-[10px] text-gray-300 leading-tight font-parker italic'>
                                    "{data.xai}"
                                </p>
                            </div>
                        )}

                        {data.sentiment && (
                            <div className='flex items-center justify-between gap-4'>
                                <span className='text-xs text-gray-500'>Sentiment:</span>
                                <span className={`text-[10px] font-black uppercase ${data.sentiment > 0.6 ? 'text-primary' : data.sentiment < 0.4 ? 'text-red-500' : 'text-yellow-500'}`}>
                                    {(data.sentiment * 100).toFixed(0)}% Bull
                                </span>
                            </div>
                        )}

                        <div className='flex items-center gap-2 mt-2 pt-2 border-t border-white/5'>
                            <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest ${data.type === 'historical' ? 'bg-white/10 text-white/60' : 'bg-primary/20 text-primary'
                                }`}>
                                {data.type}
                            </span>
                        </div>
                    </div>
                </div>
            );
        }
        return null;
    };

    return (
        <div className='w-full'>
            <div className='flex flex-col md:flex-row items-center justify-between mb-8 gap-6'>
                <div>
                    <h4 className='text-xl font-bold text-white mb-2 font-actioness'>Smart Forecasting</h4>
                    <p className='text-xs text-gray-400 font-parker italic flex items-center gap-2'>
                        <Info size={14} className='text-primary' />
                        AI-driven scenarios based on current market volatility and supply node health.
                    </p>
                </div>

                <div className='flex items-center gap-4 bg-white/5 p-1 rounded-2xl border border-white/5 overflow-hidden font-parker'>
                    <button
                        onClick={() => setShowXai(!showXai)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${showXai ? 'bg-primary/20 text-primary border border-primary/30' : 'text-gray-500 hover:text-white'}`}
                    >
                        <BrainCircuit size={14} />
                        XAI Insights
                    </button>
                    <div className='w-px h-4 bg-white/10 mx-1' />
                    {(Object.keys(scenarios) as (keyof typeof scenarios)[]).map((s) => (
                        <button
                            key={s}
                            onClick={() => setActiveScenario(s)}
                            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeScenario === s
                                ? 'bg-primary text-background shadow-lg shadow-primary/20'
                                : 'text-gray-500 hover:text-white'
                                }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            <div className='flex items-center gap-6 mb-4 px-2'>
                <div className='flex items-center gap-2'>
                    <div className='w-2 h-2 rounded-full bg-primary/20 border border-primary/50' />
                    <span className='text-[10px] text-gray-500 uppercase font-black tracking-widest'>Confidence Area</span>
                </div>
                <div className='flex items-center gap-2'>
                    <Fingerprint size={12} className='text-primary' />
                    <span className='text-[10px] text-gray-400 uppercase font-bold tracking-widest leading-none'>
                        Sentiment: <span className='text-primary'>{activeScenario === 'geopolitical' ? 'Very Bearish' : activeScenario === 'recession' ? 'Extremely Bearish' : 'Bullish Sentiment'}</span>
                    </span>
                </div>
            </div>

            <div className='h-[350px] w-full relative group'>
                <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#39FF14" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                        <XAxis
                            dataKey="date"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#6b7280', fontSize: 10, fontFamily: 'monospace' }}
                            dy={10}
                        />
                        <YAxis
                            hide
                            domain={['dataMin - 15', 'dataMax + 15']}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#39FF14', strokeWidth: 1, strokeDasharray: '4 4' }} />

                        {/* 95% Confidence Interval Area */}
                        <Area type='monotone' dataKey='high' stroke='none' fill='#39FF14' fillOpacity={0.03} connectNulls />
                        <Area type='monotone' dataKey='low' stroke='none' fill='#39FF14' fillOpacity={0.03} connectNulls />

                        {/* Price Area */}
                        <Area
                            type="monotone"
                            dataKey="price"
                            stroke="#39FF14"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                            animationDuration={1500}
                            connectNulls
                        />

                        {/* Sentiment Line */}
                        <Line
                            yAxisId="sentimentAxis"
                            type='step'
                            dataKey='sentiment'
                            stroke='#39FF14'
                            strokeWidth={1}
                            strokeDasharray='5 5'
                            dot={false}
                            strokeOpacity={0.4}
                        />
                        <YAxis yAxisId="sentimentAxis" hide domain={[0, 1]} />
                        <ReferenceLine yAxisId="sentimentAxis" y={0.5} stroke='#ffffff10' strokeDasharray='3 3' />
                    </ComposedChart>
                </ResponsiveContainer>

                <AnimatePresence mode='wait'>
                    {activeScenario === 'geopolitical' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className='absolute top-4 right-4 z-10 glass p-4 rounded-2xl border border-red-500/20 max-w-[200px]'
                        >
                            <div className='flex items-center gap-2 text-red-500 mb-2'>
                                <AlertTriangle size={16} />
                                <span className='text-[10px] font-black uppercase tracking-widest'>High Volatility</span>
                            </div>
                            <p className='text-[10px] text-gray-400 leading-relaxed font-parker'>
                                Geopolitical tensions in Eurasia likely to trigger $20+ price surge per MT.
                            </p>
                        </motion.div>
                    )}

                    {activeScenario === 'baseline' && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className='absolute top-4 right-4 z-10 glass p-4 rounded-2xl border border-primary/20 max-w-[200px]'
                        >
                            <div className='flex items-center gap-2 text-primary mb-2'>
                                <Zap size={16} />
                                <span className='text-[10px] font-black uppercase tracking-widest'>Optimized Path</span>
                            </div>
                            <p className='text-[10px] text-gray-400 leading-relaxed font-parker'>
                                Steady growth supported by intermodal logistics efficiency.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div className='mt-8 flex gap-8'>
                <div className='flex items-center gap-3'>
                    <div className='w-2 h-2 rounded-full bg-gray-600' />
                    <span className='text-[10px] font-mono text-gray-500 uppercase tracking-widest'>Historical Data</span>
                </div>
                <div className='flex items-center gap-3'>
                    <div className='w-2 h-2 rounded-full bg-primary' />
                    <span className='text-[10px] font-mono text-primary uppercase tracking-widest'>AI PROJECTION</span>
                </div>
            </div>
        </div>
    );
}
