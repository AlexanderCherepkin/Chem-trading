import { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Fuel, Droplets, FlaskConical, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

interface Category {
    title: string;
    desc: string;
    icon: React.ElementType;
    link: string;
    color: string;
    glowColor: string;
    borderColor: string;
    iconColor: string;
}

function TiltCard({ cat, idx }: { cat: Category, idx: number }) {
    const { t } = useTranslation();
    const cardRef = useRef<HTMLDivElement>(null);

    // Mouse tracking for tilt
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = (mouseX / width) - 0.5;
        const yPct = (mouseY / height) - 0.5;
        x.set(xPct);
        y.set(yPct);

        // Set CSS variables for the gradient glow
        cardRef.current.style.setProperty('--mouse-x', `${mouseX}px`);
        cardRef.current.style.setProperty('--mouse-y', `${mouseY}px`);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className='group relative perspective-1000 h-full'
        >
            <Link to={cat.link} className='block h-full'>
                <motion.div
                    ref={cardRef}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    style={{
                        rotateX,
                        rotateY,
                        transformStyle: 'preserve-3d',
                    }}
                    className={`relative h-full p-10 rounded-[40px] border border-white/5 bg-gradient-to-br ${cat.color} backdrop-blur-2xl transition-shadow duration-500 hover:shadow-[0_20px_80px_-20px_rgba(0,0,0,0.5)] ${cat.borderColor}`}
                >
                    {/* Dynamic Glow Layer */}
                    <div className='absolute inset-0 rounded-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none'
                        style={{
                            background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${cat.glowColor}, transparent 40%)`
                        }}
                    />

                    <div style={{ transform: 'translateZ(50px)' }} className='relative z-10'>
                        <div className={`w-20 h-20 rounded-3xl bg-black/40 flex items-center justify-center mb-8 border border-white/10 ${cat.iconColor} shadow-inner`}>
                            <cat.icon className='w-10 h-10' />
                        </div>

                        <h3 className='text-3xl font-bold text-white mb-4 font-actioness tracking-widest uppercase'>
                            {cat.title}
                        </h3>

                        <p className='text-gray-400 font-parker text-lg leading-relaxed mb-10 group-hover:text-gray-200 transition-colors'>
                            {cat.desc}
                        </p>

                        <div className='flex items-center gap-3 text-xs font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-primary transition-all group-hover:gap-5'>
                            {t('common.readMore')}
                            <ArrowRight className='w-5 h-5' />
                        </div>
                    </div>

                    {/* Accent Light (Top Left) */}
                    <div className='absolute top-0 left-0 w-full h-full bg-gradient-to-tl from-transparent via-transparent to-white/5 rounded-[40px] pointer-events-none' />
                </motion.div>
            </Link>
        </motion.div>
    );
}

export default function ProductHighlight() {
    const { t } = useTranslation();

    const categories = [
        {
            title: t('products.refined.title'),
            desc: t('products.refined.items.diesel_desc'),
            icon: Fuel,
            link: '/products#refined',
            color: 'from-blue-600/20 to-blue-900/5',
            glowColor: 'rgba(59, 130, 246, 0.15)',
            borderColor: 'group-hover:border-blue-500/50',
            iconColor: 'text-blue-400',
        },
        {
            title: t('products.lpg.title'),
            desc: t('products.lpg.items.propane_desc'),
            icon: Droplets,
            link: '/products#lpg',
            color: 'from-primary/20 to-primary/5',
            glowColor: 'rgba(57, 255, 20, 0.1)',
            borderColor: 'group-hover:border-primary/50',
            iconColor: 'text-primary',
        },
        {
            title: t('products.petrochem.title'),
            desc: t('products.petrochem.items.mtbe_desc'),
            icon: FlaskConical,
            link: '/products#petrochem',
            color: 'from-purple-600/20 to-purple-900/5',
            glowColor: 'rgba(168, 85, 247, 0.15)',
            borderColor: 'group-hover:border-purple-500/50',
            iconColor: 'text-purple-400',
        },
    ];

    return (
        <section className='py-32 px-6 relative overflow-hidden bg-background'>
            {/* Ambient Background Glow */}
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent pointer-events-none' />

            <div className='container mx-auto relative z-10'>
                <div className='grid lg:grid-cols-3 gap-10'>
                    {categories.map((cat, idx) => (
                        <TiltCard key={idx} cat={cat} idx={idx} />
                    ))}
                </div>
            </div>
        </section>
    );
}
