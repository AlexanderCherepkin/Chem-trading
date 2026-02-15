import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useCallback, useRef } from 'react';
import {
    X, Smartphone, Maximize, Rotate3d, Box, Hexagon, Layers,
    Camera, Check, Download, Share2, ZoomIn, Info, Loader2,
    FlaskConical, Droplet, Fuel, Wind, ShieldCheck, Thermometer,
    Zap, Activity, ExternalLink, Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useModal } from '@/shared/providers/ModalContext';

interface ARPreviewProps {
    productId: string;
    productName: string;
    isOpen: boolean;
    onClose: () => void;
}

const PRODUCT_VISUALS: Record<string, {
    theme: 'lab' | 'industrial' | 'energy';
    primaryIcon: any;
    secondaryIcon: any;
    accent: string;
    formula?: string;
    specValue: string;
    specUnit: string;
    shimmerType: 'liquid' | 'gas' | 'viscous';
    captureImage: string;
}> = {
    diesel: { theme: 'industrial', primaryIcon: Fuel, secondaryIcon: Droplet, accent: '#39FF14', specValue: '0.84', specUnit: 'kg/l', shimmerType: 'liquid', captureImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800' },
    gasoline: { theme: 'industrial', primaryIcon: Fuel, secondaryIcon: Activity, accent: '#FFAA00', specValue: '95', specUnit: 'RON', shimmerType: 'liquid', captureImage: 'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?auto=format&fit=crop&q=80&w=800' },
    jet: { theme: 'energy', primaryIcon: Wind, secondaryIcon: Zap, accent: '#00D1FF', specValue: '38', specUnit: 'MJ/kg', shimmerType: 'gas', captureImage: 'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800' },
    propane: { theme: 'lab', primaryIcon: FlaskConical, secondaryIcon: Wind, accent: '#FF00CC', formula: 'C3H8', specValue: '-42', specUnit: '°C BP', shimmerType: 'gas', captureImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800' },
    butane: { theme: 'lab', primaryIcon: FlaskConical, secondaryIcon: Thermometer, accent: '#7000FF', formula: 'C4H10', specValue: '-0.5', specUnit: '°C BP', shimmerType: 'gas', captureImage: 'https://images.unsplash.com/photo-1441113781741-2a5482326779?auto=format&fit=crop&q=80&w=800' },
    mtbe: { theme: 'lab', primaryIcon: FlaskConical, secondaryIcon: ShieldCheck, accent: '#00FFCC', formula: 'C5H12O', specValue: '116', specUnit: 'RON', shimmerType: 'liquid', captureImage: 'https://images.unsplash.com/photo-1532187896946-293690d9359e?auto=format&fit=crop&q=80&w=800' },
    aromatics: { theme: 'lab', primaryIcon: Hexagon, secondaryIcon: Activity, accent: '#FFD700', specValue: 'High', specUnit: 'Purity', shimmerType: 'viscous', captureImage: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800' },
    default: { theme: 'industrial', primaryIcon: Box, secondaryIcon: Layers, accent: '#39FF14', specValue: '99', specUnit: '% Pure', shimmerType: 'liquid', captureImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800' }
};

export default function ARPreview({ productId, productName, isOpen, onClose }: ARPreviewProps) {
    const { setModalOpen } = useModal();
    const visual = PRODUCT_VISUALS[productId as keyof typeof PRODUCT_VISUALS] || PRODUCT_VISUALS.default;

    const [isCapturing, setIsCapturing] = useState(false);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [showSuccess, setShowSuccess] = useState(false);
    const [isThumbnailZoomed, setIsThumbnailZoomed] = useState(false);
    const [flashColor, setFlashColor] = useState('rgba(255, 255, 255, 0.9)');
    const [isInfoExpanded, setIsInfoExpanded] = useState(false);
    const audioContextRef = useRef<AudioContext | null>(null);

    useEffect(() => {
        if (isOpen) {
            setModalOpen(true);
            return () => setModalOpen(false);
        }
    }, [isOpen, setModalOpen]);

    const playShutterSound = useCallback(() => {
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        const ctx = audioContextRef.current;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(1000, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1);

        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.15);
    }, []);

    const handleCapture = async () => {
        if (isCapturing) return;

        setIsCapturing(true);
        playShutterSound();

        // Haptic feedback if supported
        if ('vibrate' in navigator) navigator.vibrate(50);

        // Simulate processing delay
        await new Promise(resolve => setTimeout(resolve, 800));

        setIsCapturing(false);
        setShowSuccess(true);
        setCapturedImage(visual.captureImage); // Set product-specific image

        // Reset success state after 3 seconds
        setTimeout(() => {
            setShowSuccess(false);
        }, 3000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className='fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/90 backdrop-blur-2xl'
                >
                    {/* Background Grid - Project-Specific Context */}
                    <div className='absolute inset-0 opacity-20 pointer-events-none'
                        style={{
                            backgroundImage: visual.theme === 'lab'
                                ? `linear-gradient(rgba(0,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.05) 1px, transparent 1px)`
                                : `radial-gradient(circle at 2px 2px, ${visual.accent}22 1px, transparent 0)`,
                            backgroundSize: '40px 40px'
                        }}
                    >
                        {visual.theme === 'industrial' && (
                            <div className="absolute inset-0 opacity-10 grayscale brightness-50"
                                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?q=80&w=1000)', backgroundSize: 'cover' }} />
                        )}
                        {visual.theme === 'lab' && (
                            <div className="absolute inset-0 opacity-10"
                                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579389083078-4e7018379f7e?q=80&w=1000)', backgroundSize: 'cover' }} />
                        )}
                    </div>

                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className='relative w-full max-w-6xl h-full max-h-[800px] glass-heavy rounded-[40px] border border-white/10 overflow-hidden shadow-[0_0_100px_rgba(57,255,20,0.1)] flex flex-col md:flex-row'
                    >
                        {/* Camera Flash Overlay */}
                        <AnimatePresence>
                            {isCapturing && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                    className='absolute inset-0 z-[100] pointer-events-none'
                                    style={{ backgroundColor: flashColor }}
                                />
                            )}
                        </AnimatePresence>
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className='absolute top-8 right-8 z-50 w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-red-500/20 hover:border-red-500/50 transition-all group'
                        >
                            <X size={24} className='group-hover:rotate-90 transition-transform' />
                        </button>

                        {/* AR Viewport (Simulated) */}
                        <div className='flex-1 relative bg-gradient-to-br from-gray-900 to-black overflow-hidden'>
                            {/* Mobile Frame (Visual Cue) */}
                            <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
                                <div className='w-full h-full max-w-[350px] max-h-[700px] border-[12px] border-white/5 rounded-[60px] relative'>
                                    <div className='absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-white/5 rounded-b-3xl' />
                                </div>
                            </div>

                            {/* Simulated 3D Model Placeholder */}
                            <div className='absolute inset-0 flex items-center justify-center'>
                                <motion.div
                                    animate={{
                                        rotateY: [0, 360],
                                        y: [0, -20, 0]
                                    }}
                                    transition={{
                                        rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
                                        y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                                    }}
                                    className='relative w-64 h-64'
                                >
                                    {/* Geometric 3D Abstract Shape (Dynamic) */}
                                    <div className='absolute inset-0 blur-3xl rounded-full animate-pulse' style={{ backgroundColor: `${visual.accent}33` }} />
                                    <Hexagon size={256} className='opacity-40 absolute inset-0' style={{ color: visual.accent }} strokeWidth={0.5} />
                                    <visual.secondaryIcon size={192} className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' style={{ color: visual.accent }} strokeWidth={1} />
                                    <visual.primaryIcon size={64} className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin-slow' style={{ color: visual.accent }} />

                                    {/* AR Floating Annotation */}
                                    <motion.div
                                        animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        onClick={() => setIsInfoExpanded(!isInfoExpanded)}
                                        className='absolute -top-4 -right-4 md:-top-12 md:-right-12 px-3 py-1.5 md:px-4 md:py-2 rounded-xl bg-black/60 border border-primary/40 backdrop-blur-md cursor-pointer hover:bg-black/80 transition-colors pointer-events-auto group z-20'
                                    >
                                        <div className='flex items-center gap-2'>
                                            <div className='w-2 h-2 rounded-full bg-primary animate-pulse' />
                                            <span className='text-[10px] font-black text-white font-mono uppercase'>{visual.formula || 'STRUCT_V6'}</span>
                                            <Info size={10} className="text-gray-500 group-hover:text-primary transition-colors" />
                                        </div>
                                        <div className='text-[8px] text-primary font-bold mt-1'>{visual.specValue} {visual.specUnit}</div>

                                        {/* Expanded Info Popup */}
                                        <AnimatePresence>
                                            {isInfoExpanded && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                                    className="absolute top-full left-0 mt-2 w-48 p-3 rounded-xl bg-background/95 border border-white/10 shadow-2xl z-[70] backdrop-blur-lg"
                                                >
                                                    <p className="text-[10px] text-primary font-black uppercase mb-2 tracking-tighter">Spatial Analysis Data</p>
                                                    <div className="space-y-1.5">
                                                        <div className="flex justify-between">
                                                            <span className="text-[8px] text-gray-500 uppercase">Viscosity</span>
                                                            <span className="text-[8px] text-white font-mono">{visual.shimmerType}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-[8px] text-gray-500 uppercase">Phase</span>
                                                            <span className="text-[8px] text-white font-mono">{visual.shimmerType === 'gas' ? 'Gaseous' : 'Liquid'}</span>
                                                        </div>
                                                        <div className="h-px bg-white/5 my-1" />
                                                        <p className="text-[9px] text-gray-400 italic leading-tight">
                                                            {visual.theme === 'lab' ? 'Laboratory grade purity verified via spectral scan.' : 'Industrial compliance detected for regional distribution.'}
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                </motion.div>
                            </div>

                            {/* AR UI Overlays */}
                            <div className='absolute inset-0 p-12 flex flex-col justify-between pointer-events-none'>
                                <div className='flex justify-between items-start'>
                                    <div className='space-y-1'>
                                        <p className='text-[10px] text-primary font-black uppercase tracking-[0.2em]'>AR_SCAN_ACTIVE</p>
                                        <h2 className='text-2xl font-bold font-actioness text-white'>{productName}</h2>
                                        <p className='text-xs text-gray-500 font-mono'>REF_ID: {productId.toUpperCase()}</p>
                                    </div>
                                    <div className='flex items-center gap-3 pointer-events-auto'>
                                        <button className='w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white'>
                                            <Rotate3d size={18} />
                                        </button>
                                        <button className='w-10 h-10 rounded-xl bg-primary text-background flex items-center justify-center'>
                                            <Maximize size={18} />
                                        </button>
                                    </div>
                                </div>

                                <div className='flex justify-center'>
                                    <div className='px-6 py-3 rounded-2xl glass-heavy border border-primary/20 flex items-center gap-4 pointer-events-auto'>
                                        <div className='flex items-center gap-2'>
                                            <Smartphone size={16} className='text-primary' />
                                            <span className='text-[10px] text-white font-bold uppercase tracking-wider'>Pointing at floor...</span>
                                        </div>
                                        <div className='w-px h-4 bg-white/10' />
                                        <span className='text-[10px] text-primary font-black uppercase tracking-widest animate-pulse'>CALIBRATING_SPATIAL_SYNC</span>
                                    </div>
                                </div>
                            </div>

                            {/* Corner Scanning Markers */}
                            <div className='absolute top-12 left-12 w-8 h-8 border-t-2 border-l-2 border-primary opacity-50' />
                            <div className='absolute top-12 right-12 w-8 h-8 border-t-2 border-r-2 border-primary opacity-50' />
                            <div className='absolute bottom-12 left-12 w-8 h-8 border-b-2 border-l-2 border-primary opacity-50' />
                            <div className='absolute bottom-12 right-12 w-8 h-8 border-b-2 border-r-2 border-primary opacity-50' />

                            {/* Captured Preview Thumbnail */}
                            <AnimatePresence>
                                {capturedImage && (
                                    <motion.div
                                        initial={{ x: 100, opacity: 0, scale: 0.5 }}
                                        animate={{ x: 0, opacity: 1, scale: 1 }}
                                        exit={{ x: 100, opacity: 0, scale: 0.5 }}
                                        className='absolute bottom-12 right-12 z-[60] group/thumb'
                                    >
                                        {/* Particle burst effect around thumbnail */}
                                        {showSuccess && (
                                            <div className="absolute inset-0 pointer-events-none">
                                                {[...Array(6)].map((_, i) => (
                                                    <motion.div
                                                        key={i}
                                                        initial={{ opacity: 1, scale: 0 }}
                                                        animate={{
                                                            opacity: 0,
                                                            scale: 1,
                                                            x: (Math.random() - 0.5) * 100,
                                                            y: (Math.random() - 0.5) * 100,
                                                            rotate: Math.random() * 360
                                                        }}
                                                        transition={{ duration: 0.8, ease: "easeOut" }}
                                                        className="absolute top-1/2 left-1/2"
                                                    >
                                                        <Star size={12} fill={visual.accent} className="text-white" />
                                                    </motion.div>
                                                ))}
                                            </div>
                                        )}
                                        <div className='relative p-2 bg-white rounded-xl shadow-2xl rotate-3 hover:rotate-0 transition-transform cursor-pointer overflow-hidden'>
                                            <div className='absolute inset-0 bg-primary/20 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center gap-2 z-10'>
                                                <button onClick={(e) => { e.stopPropagation(); setIsThumbnailZoomed(true); }} className='p-1.5 bg-white/20 rounded-lg hover:bg-white/40 transition-colors'><ZoomIn size={14} /></button>
                                                <button className='p-1.5 bg-white/20 rounded-lg hover:bg-white/40 transition-colors'><Share2 size={14} /></button>
                                                <button className='p-1.5 bg-white/20 rounded-lg hover:bg-white/40 transition-colors'><Download size={14} /></button>
                                            </div>
                                            <img
                                                src={capturedImage}
                                                alt="Captured"
                                                className='w-24 h-24 object-cover rounded-lg'
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=200';
                                                }}
                                            />
                                            {/* Mini verified badge on thumbnail */}
                                            <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-primary flex items-center justify-center shadow-lg border border-white/50">
                                                <Check size={8} className="text-background" strokeWidth={4} />
                                            </div>
                                            <div className='mt-2 flex justify-between items-center px-1'>
                                                <div className='w-2 h-2 rounded-full bg-primary animate-pulse' />
                                                <span className='text-[8px] font-black font-mono text-gray-400 uppercase'>IMG_7492</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* Zoomed Thumbnail Overlay */}
                            <AnimatePresence>
                                {isThumbnailZoomed && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onClick={() => setIsThumbnailZoomed(false)}
                                        className='absolute inset-0 z-[150] bg-black/80 backdrop-blur-xl flex items-center justify-center p-12 pointer-events-auto'
                                    >
                                        <motion.div
                                            initial={{ scale: 0.8, rotate: -5 }}
                                            animate={{ scale: 1, rotate: 0 }}
                                            className='relative bg-white p-6 shadow-2xl max-w-2xl w-full group/full'
                                        >
                                            <div className='relative overflow-hidden'>
                                                <img src={capturedImage!} alt="Zoomed" className='w-full h-auto' />
                                                {/* Dynamic Watermark overlay */}
                                                <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-lg border border-white/20">
                                                    <div className="w-4 h-4 rounded-full bg-primary" />
                                                    <span className="text-[8px] font-black text-white tracking-widest uppercase">Verified by ChemTrading AI</span>
                                                </div>
                                            </div>
                                            <div className='mt-6 flex justify-between items-center'>
                                                <div>
                                                    <h3 className='text-gray-900 font-bold font-actioness text-xl'>{productName}</h3>
                                                    <p className='text-gray-400 font-mono text-xs uppercase'>Spatial Data Hash: 0X{productId.toUpperCase()}...{visual.accent.replace('#', '')}</p>
                                                </div>
                                                <div className='flex gap-2'>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            alert('Share link copied to clipboard!');
                                                        }}
                                                        className='px-4 py-2 bg-gray-100 rounded-lg text-gray-600 hover:bg-gray-200 transition-colors'
                                                    >
                                                        Share
                                                    </button>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            alert('Uploading to ChemTrading Cloud...');
                                                        }}
                                                        className='px-4 py-2 bg-primary text-background rounded-lg font-bold hover:brightness-110 transition-all'
                                                    >
                                                        Save to Cloud
                                                    </button>
                                                </div>
                                            </div>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); setIsThumbnailZoomed(false); }}
                                                className='absolute -top-4 -right-4 w-10 h-10 bg-white shadow-lg rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors pointer-events-auto'
                                            >
                                                <X size={20} />
                                            </button>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {/* AR Mode & Help Indicators */}
                            <div className='absolute bottom-12 left-12 z-40 pointer-events-none'>
                                <motion.div
                                    animate={{ opacity: [0.4, 1, 0.4] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className='flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/40 border'
                                    style={{ borderColor: `${visual.accent}55` }}
                                >
                                    <div className='w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]' style={{ backgroundColor: visual.accent, color: visual.accent }} />
                                    <span className='text-[10px] font-black uppercase tracking-widest' style={{ color: visual.accent }}>
                                        {visual.theme === 'lab' ? 'LAB_PRECISION_SYNC' : 'INDUSTRIAL_GRID_LOCK'}
                                    </span>
                                </motion.div>
                            </div>

                            {/* Flash Color Selector (Mini) */}
                            <div className='absolute top-12 left-1/2 -translate-x-1/2 z-40 pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-full bg-white/5 border border-white/10'>
                                {['rgba(255,255,255,0.9)', 'rgba(57,255,20,0.3)', 'rgba(255,100,255,0.3)'].map(c => (
                                    <button
                                        key={c}
                                        onClick={() => setFlashColor(c)}
                                        className={`w-3 h-3 rounded-full border border-white/20 ${flashColor === c ? 'scale-125 ring-2 ring-primary/50' : ''}`}
                                        style={{ backgroundColor: c }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Sidebar Info */}
                        <div className='w-full md:w-[350px] p-12 bg-white/5 flex flex-col border-l border-white/5'>
                            <div className='flex-1 space-y-12'>
                                <section>
                                    <div className='flex items-center gap-3 mb-6'>
                                        <div className='w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary'>
                                            <Box size={20} />
                                        </div>
                                        <div>
                                            <h4 className='text-white font-bold font-actioness uppercase tracking-wider text-sm'>Dimensions</h4>
                                            <p className='text-[10px] text-gray-500 uppercase font-black'>Spatial Analysis</p>
                                        </div>
                                    </div>
                                    <div className='grid grid-cols-2 gap-4'>
                                        <div className='p-4 rounded-2xl bg-white/5 border border-white/5'>
                                            <p className='text-[8px] text-gray-500 uppercase font-black mb-1'>Height</p>
                                            <p className='text-lg font-bold text-white'>2.4m</p>
                                        </div>
                                        <div className='p-4 rounded-2xl bg-white/5 border border-white/5'>
                                            <p className='text-[8px] text-gray-500 uppercase font-black mb-1'>Width</p>
                                            <p className='text-lg font-bold text-white'>1.8m</p>
                                        </div>
                                        <div className='p-4 rounded-2xl bg-white/5 border border-white/5'>
                                            <p className='text-[8px] text-gray-500 uppercase font-black mb-1'>Depth</p>
                                            <p className='text-lg font-bold text-white'>1.2m</p>
                                        </div>
                                        <div className='p-4 rounded-2xl bg-white/5 border border-white/5'>
                                            <p className='text-[8px] text-gray-500 uppercase font-black mb-1'>Weight</p>
                                            <p className='text-lg font-bold text-white'>850kg</p>
                                        </div>
                                    </div>
                                </section>

                                <section>
                                    <div className='flex items-center gap-3 mb-6'>
                                        <div className='w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-sm font-black'>
                                            AI
                                        </div>
                                        <div>
                                            <h4 className='text-white font-bold font-actioness uppercase tracking-wider text-sm'>Placement Advisor</h4>
                                            <p className='text-[10px] text-gray-500 uppercase font-black'>Machine Learning</p>
                                        </div>
                                    </div>
                                    <div className='p-6 rounded-3xl transition-colors duration-500 border relative overflow-hidden group/advisor'
                                        style={{
                                            backgroundColor: `${visual.accent}08`,
                                            borderColor: `${visual.accent}33`
                                        }}>
                                        <div className='absolute top-0 right-0 p-4 opacity-5 group-hover/advisor:opacity-20 transition-opacity'>
                                            <visual.primaryIcon size={40} style={{ color: visual.accent }} />
                                        </div>
                                        <p className='text-[11px] text-gray-300 leading-relaxed font-parker italic relative z-10'>
                                            {visual.theme === 'lab'
                                                ? `"Optimal laboratory conditions detected. Maintain controlled humidity and strictly follow chemical safety protocol P-12."`
                                                : `"Zone ${productId.slice(0, 1).toUpperCase()} identified as optimal. Structural integrity verified for high-capacity placement."`}
                                        </p>
                                        <Link
                                            to={`/products#${productId}`}
                                            onClick={onClose}
                                            className="mt-4 flex items-center gap-1.5 text-[8px] font-black text-white uppercase tracking-widest hover:text-primary transition-colors pointer-events-auto"
                                        >
                                            <ExternalLink size={10} /> View Technical Data Sheet
                                        </Link>
                                    </div>
                                </section>
                            </div>

                            <button
                                onClick={handleCapture}
                                disabled={isCapturing}
                                className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all relative overflow-hidden flex items-center justify-center group ${showSuccess
                                    ? 'bg-green-500 text-white shadow-[0_0_30px_rgba(34,197,94,0.3)]'
                                    : 'bg-primary text-background shadow-[0_0_40px_rgba(57,255,20,0.3)] hover:scale-105 active:scale-95'
                                    }`}
                            >
                                <div className='relative z-10 flex items-center gap-2'>
                                    {isCapturing ? (
                                        <>
                                            <Loader2 size={16} className='animate-spin' />
                                            <span>Processing...</span>
                                        </>
                                    ) : showSuccess ? (
                                        <>
                                            <Check size={16} />
                                            <span>Snapshot Saved</span>
                                        </>
                                    ) : (
                                        <>
                                            <Camera size={16} className='group-hover:rotate-12 transition-transform' />
                                            <span>Capture Snapshot</span>
                                        </>
                                    )}
                                </div>

                                {isCapturing && (
                                    <motion.div
                                        initial={{ width: '0%' }}
                                        animate={{ width: '100%' }}
                                        className='absolute inset-0 bg-white/10 pointer-events-none'
                                        transition={{ duration: 0.8 }}
                                    />
                                )}
                            </button>

                            {/* Help Text */}
                            <p className='mt-4 text-[10px] text-gray-500 text-center uppercase font-black tracking-widest flex items-center justify-center gap-1.5 opacity-60'>
                                <Info size={12} />
                                Point & Capture to export 3D spatial data
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
