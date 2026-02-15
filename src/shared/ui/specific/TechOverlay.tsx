import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Wifi, MapPin, Activity, Cpu } from 'lucide-react';

export default function TechOverlay({ nodeId }: { nodeId: string }) {
    const [stats, setStats] = useState({
        lat: '52.3676° N',
        lng: '4.9041° E',
        bitrate: '4240 kbps',
        signal: 94
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                ...prev,
                bitrate: `${Math.floor(Math.random() * 500) + 4000} kbps`,
                signal: Math.floor(Math.random() * 5) + 92
            }));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden font-mono">
            {/* Scanlines Effect */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[size:100%_2px,3px_100%] z-10" />

            {/* Animated Scanning Bar */}
            <motion.div
                initial={{ top: '-10%' }}
                animate={{ top: '110%' }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-20 bg-primary/5 blur-xl z-10"
            />

            {/* Top Left: Metadata */}
            <div className="absolute top-8 left-8 space-y-4 z-20">
                <div className="flex items-center gap-3 text-primary/80">
                    <MapPin size={14} className="animate-pulse" />
                    <div className="text-[10px] tracking-[0.2em] font-black uppercase">
                        {nodeId}_COORDINATES: <span className="text-white ml-2">{stats.lat} / {stats.lng}</span>
                    </div>
                </div>
                <div className="flex items-center gap-3 text-primary/80">
                    <Wifi size={14} />
                    <div className="text-[10px] tracking-[0.2em] font-black uppercase">
                        SIGNAL_STRENGTH: <span className="text-white ml-2">{stats.signal}%</span>
                    </div>
                </div>
            </div>

            {/* Top Right: System Status */}
            <div className="absolute top-8 right-8 text-right space-y-4 z-20">
                <div className="flex items-center justify-end gap-3 text-primary/80">
                    <div className="text-[10px] tracking-[0.2em] font-black uppercase">
                        STREAM_QUALITY: <span className="text-white ml-2">4K_SECURE</span>
                    </div>
                    <Activity size={14} />
                </div>
                <div className="flex items-center justify-end gap-3 text-primary/80">
                    <div className="text-[10px] tracking-[0.2em] font-black uppercase">
                        ENCRYPT_LINK: <span className="text-white ml-2">SSL_ACTIVE</span>
                    </div>
                    <Cpu size={14} />
                </div>
            </div>

            {/* Bottom Left: Live Bitrate Graph (Visual Placeholder) */}
            <div className="absolute bottom-32 left-8 flex items-end gap-1 h-8 z-20 opacity-50">
                {[...Array(12)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{ height: [10, 30, 15, 25, 20] }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: i * 0.1,
                            ease: "easeInOut"
                        }}
                        className="w-1 bg-primary/40 rounded-t-sm"
                    />
                ))}
                <div className="ml-2 text-[8px] text-primary font-black uppercase tracking-widest">{stats.bitrate}</div>
            </div>

            {/* Radar Element Bottom Right */}
            <div className="absolute bottom-32 right-8 z-20 opacity-40">
                <div className="relative w-16 h-16 rounded-full border border-primary/30 flex items-center justify-center">
                    <div className="absolute inset-0 bg-primary/5 rounded-full" />
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-r border-primary/60 rounded-full"
                    >
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_#39FF14]" />
                    </motion.div>
                    <div className="w-1 h-px bg-primary/40" />
                    <div className="h-1 w-px bg-primary/40" />
                </div>
            </div>

            {/* Viewport Corners */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-primary/40" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-primary/40" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-primary/40" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-primary/40" />
        </div>
    );
}
