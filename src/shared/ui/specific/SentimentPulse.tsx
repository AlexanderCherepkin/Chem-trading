import { AreaChart, Area, Tooltip, ResponsiveContainer } from 'recharts';

interface SentimentData {
    time: string;
    value: number;
    label: string;
}

interface SentimentPulseProps {
    data?: SentimentData[];
}

const DEFAULT_DATA = [
    { time: '08:00', value: 65, label: 'Stable' },
    { time: '10:00', value: 72, label: 'Bullish' },
    { time: '12:00', value: 68, label: 'Bullish' },
    { time: '14:00', value: 85, label: 'High Volatility' },
    { time: '16:00', value: 78, label: 'Bullish' },
    { time: '18:00', value: 92, label: 'Extreme Bullish' },
    { time: '20:00', value: 88, label: 'Bullish' },
];

export default function SentimentPulse({ data = DEFAULT_DATA }: SentimentPulseProps) {
    return (
        <div className='w-full h-[120px] relative mt-4'>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#39FF14" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Tooltip
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                                return (
                                    <div className="bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded-lg">
                                        <p className="text-[10px] text-white font-mono uppercase tracking-widest">{payload[0].payload.time}</p>
                                        <p className="text-xs text-primary font-bold">{payload[0].payload.label}</p>
                                        <p className="text-[10px] text-gray-400">Score: {payload[0].value}</p>
                                    </div>
                                );
                            }
                            return null;
                        }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#39FF14"
                        fillOpacity={1}
                        fill="url(#colorValue)"
                        strokeWidth={2}
                    />
                </AreaChart>
            </ResponsiveContainer>

            <div className='absolute top-0 left-0 w-full flex justify-between pointer-events-none'>
                <span className='text-[8px] text-gray-500 font-black uppercase tracking-widest'>Intelligence_Pulse</span>
                <span className='text-[8px] text-primary font-black uppercase tracking-widest animate-pulse'>Live_Feed</span>
            </div>
        </div>
    );
}
