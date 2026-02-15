import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Factory, Box, Zap, Cpu } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface LogisticsFlowProps {
    type: 'oil' | 'lpg' | 'petro';
}

class Particle {
    x: number;
    y: number;
    size: number;
    speed: number;
    opacity: number;
    targetY: number;
    canvasWidth: number;
    history: { x: number, y: number }[] = [];
    isPacket: boolean;

    constructor(canvasWidth: number, targetY: number) {
        this.canvasWidth = canvasWidth;
        this.x = Math.random() * canvasWidth;
        this.y = -20;
        this.isPacket = Math.random() > 0.8;
        this.size = this.isPacket ? Math.random() * 3 + 2 : Math.random() * 1.5 + 0.5;
        this.speed = this.isPacket ? Math.random() * 5 + 4 : Math.random() * 2 + 1;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.targetY = targetY;
    }

    update() {
        this.history.push({ x: this.x, y: this.y });
        if (this.history.length > (this.isPacket ? 15 : 8)) this.history.shift();

        this.y += this.speed;
        this.opacity -= 0.001;
        return this.y < this.targetY && this.opacity > 0;
    }

    draw(ctx: CanvasRenderingContext2D) {
        // Draw tail
        ctx.beginPath();
        const color = this.isPacket ? 'rgba(0, 240, 255,' : 'rgba(57, 255, 20,';
        ctx.strokeStyle = `${color} ${this.opacity * (this.isPacket ? 0.6 : 0.3)})`;
        ctx.lineWidth = this.isPacket ? 2 : 1;

        if (this.history.length > 0) {
            ctx.moveTo(this.history[0].x, this.history[0].y);
            for (let i = 1; i < this.history.length; i++) {
                ctx.lineTo(this.history[i].x, this.history[i].y);
            }
            ctx.stroke();
        }

        // Draw head
        ctx.shadowBlur = this.isPacket ? 15 : 5;
        ctx.shadowColor = this.isPacket ? '#00F0FF' : '#39FF14';
        ctx.fillStyle = `${color} ${this.opacity})`;

        if (this.isPacket) {
            ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
        } else {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.shadowBlur = 0;
    }
}

export default function LogisticsFlow({ type }: LogisticsFlowProps) {
    const { t } = useTranslation();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<Particle[]>([]);
    const [activeNode, setActiveNode] = useState(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        const resizeCanvas = () => {
            const container = canvas.parentElement;
            if (container) {
                canvas.width = container.clientWidth;
                canvas.height = container.clientHeight;
            }
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw grid
            ctx.strokeStyle = 'rgba(57, 255, 20, 0.04)';
            ctx.lineWidth = 0.5;
            for (let i = 0; i < canvas.width; i += 30) {
                ctx.beginPath();
                ctx.moveTo(i, 0);
                ctx.lineTo(i, canvas.height);
                ctx.stroke();
            }
            for (let i = 0; i < canvas.height; i += 30) {
                ctx.beginPath();
                ctx.moveTo(0, i);
                ctx.lineTo(canvas.width, i);
                ctx.stroke();
            }

            // Update particles
            if (Math.random() > 0.4) {
                particles.current.push(new Particle(canvas.width, canvas.height));
            }

            particles.current = particles.current.filter(p => {
                const isActive = p.update();
                if (isActive) p.draw(ctx);
                return isActive;
            });

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        const nodeInterval = setInterval(() => {
            setActiveNode(current => (current + 1) % 3);
        }, 3000);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
            clearInterval(nodeInterval);
        };
    }, []);

    const getNodeIcon = () => {
        switch (type) {
            case 'oil': return <Zap size={24} />;
            case 'lpg': return <Cpu size={24} />;
            case 'petro': return <Box size={24} />;
            default: return <Box size={24} />;
        }
    };

    const nodes = [
        { id: 0, icon: <Factory size={24} />, label: t('activities.pipeline.steps.source.label') },
        { id: 1, icon: getNodeIcon(), label: t('activities.operationalFlow') },
        { id: 2, icon: <Box size={24} />, label: t('activities.pipeline.steps.terminal.label') },
    ];

    return (
        <div className='relative w-full h-[220px] bg-black/40 rounded-[32px] overflow-hidden border border-white/5'>
            <canvas ref={canvasRef} className='absolute inset-0 z-0' />

            <div className='absolute inset-0 z-10 flex items-center justify-around px-2'>
                {nodes.map((node, idx) => (
                    <div key={node.id} className='flex flex-col items-center gap-3 relative'>
                        <motion.div
                            animate={{
                                scale: activeNode === node.id ? 1.1 : 1,
                                borderColor: activeNode === node.id ? 'rgba(57, 255, 20, 0.6)' : 'rgba(255,255,255,0.05)',
                                backgroundColor: activeNode === node.id ? 'rgba(57, 255, 20, 0.05)' : 'rgba(255,255,255,0.02)'
                            }}
                            className='w-14 h-14 rounded-[20px] glass-heavy border flex items-center justify-center text-primary relative transition-colors duration-700'
                        >
                            {activeNode === node.id && (
                                <>
                                    <motion.div
                                        layoutId="pulse-glow"
                                        className="absolute inset-0 rounded-[20px] bg-primary/20 blur-xl"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: [0, 1, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    />
                                    <motion.div
                                        layoutId="border-active"
                                        className="absolute inset-0 rounded-[20px] border-2 border-primary"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                    />
                                </>
                            )}
                            {node.icon}
                        </motion.div>
                        <span className={`text-[10px] font-black uppercase tracking-[0.3em] transition-colors duration-500 ${activeNode === node.id ? 'text-primary' : 'text-gray-400'}`}>
                            {node.label}
                        </span>

                        {/* Connection points for the visual line effect in mind */}
                        {idx < nodes.length - 1 && (
                            <div className="absolute top-7 -right-12 w-12 h-[1px] bg-gradient-to-r from-primary/30 to-transparent hidden md:block" />
                        )}
                    </div>
                ))}
            </div>

            {/* Premium Scanning laser */}
            <motion.div
                animate={{ top: ['0%', '100%', '0%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-0 right-0 h-[3px] z-0 pointer-events-none"
            >
                <div className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent opacity-40 blur-[1px]" />
                <div className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-primary/10 to-transparent pointer-events-none -translate-y-[100px]" />
            </motion.div>

            {/* Status overlay */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2 opacity-40">
                <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
                <span className="text-[7px] font-mono text-primary font-bold uppercase tracking-widest">{t('activities.fieldOps.activeLink')}</span>
            </div>
        </div>
    );
}
