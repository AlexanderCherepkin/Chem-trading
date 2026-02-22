import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Cloud, CloudRain, Sun, Wind, Ship, Truck, Train, Plane, Loader2, MapPin, Timer } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Region {
    id: string;
    city: string;
    country: string;
    timezone: string;
    description: string;
    deliveryTime: string;
    weather: {
        temp: number;
        condition: 'sunny' | 'cloudy' | 'rainy' | 'windy';
    };
    logistics: {
        deliveryType: string;
        level: string;
        hubs: string;
        transport: ('ship' | 'truck' | 'train' | 'plane')[];
    };
    gradient: string;
}

const WeatherIcon = ({ condition }: { condition: Region['weather']['condition'] }) => {
    switch (condition) {
        case 'sunny': return <Sun className="w-4 h-4 text-yellow-500" />;
        case 'rainy': return <CloudRain className="w-4 h-4 text-blue-400" />;
        case 'windy': return <Wind className="w-4 h-4 text-teal-400" />;
        default: return <Cloud className="w-4 h-4 text-gray-400" />;
    }
};

const TransportIcon = ({ type }: { type: Region['logistics']['transport'][0] }) => {
    switch (type) {
        case 'ship': return <Ship className="w-3.5 h-3.5" />;
        case 'truck': return <Truck className="w-3.5 h-3.5" />;
        case 'train': return <Train className="w-3.5 h-3.5" />;
        case 'plane': return <Plane className="w-3.5 h-3.5" />;
    }
};

const RegionCard = ({ region }: { region: Region }) => {
    const { t } = useTranslation();
    const [time, setTime] = useState('');

    useEffect(() => {
        const update = () => {
            setTime(new Intl.DateTimeFormat('en-GB', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                timeZone: region.timezone,
                hour12: false
            }).format(new Date()));
        };
        update();
        const timer = setInterval(update, 1000);
        return () => clearInterval(timer);
    }, [region.timezone]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5 }}
            viewport={{ once: true }}
            className={`relative h-[180px] rounded-2xl border border-white/5 bg-gradient-to-br ${region.gradient} backdrop-blur-md overflow-hidden group cursor-pointer`}
        >
            {/* Background SVG Grid Pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <svg width="100%" height="100%">
                    <pattern id={`pattern-${region.id}`} x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    </pattern>
                    <rect width="100%" height="100%" fill={`url(#pattern-${region.id})`} />
                </svg>
            </div>

            {/* Content Container */}
            <div className="relative p-4 h-full flex flex-col justify-between z-10">
                {/* Header: Time & Weather */}
                <div className="flex justify-between items-start">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-1.5 text-[10px] font-mono text-primary/80 uppercase tracking-tighter">
                            <Clock className="w-3 h-3 animate-pulse" />
                            <span>{t('dashboard.globalRegions.localTime')}</span>
                        </div>
                        <span className="text-xl font-bold font-mono text-white tracking-widest mt-1">
                            {time || <Loader2 className="w-4 h-4 animate-spin" />}
                        </span>
                    </div>
                    <div className="flex flex-col items-end">
                        <WeatherIcon condition={region.weather.condition} />
                        <span className="text-xs font-bold text-white mt-1">{region.weather.temp}°C</span>
                    </div>
                </div>

                {/* Body: City & Country */}
                <div className="mt-2 transition-all duration-300 group-hover:translate-y-[-10px]">
                    <h4 className="text-lg font-bold text-white leading-none">{region.city}</h4>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider">{region.country}</p>
                </div>

                {/* Enhanced Footer Logistics Overlay (Hover) */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-x-0 bottom-0 p-4 bg-black/95 backdrop-blur-xl border-t border-white/10 flex flex-col gap-2.5 transition-all duration-300 opacity-0 group-hover:opacity-100 z-20 h-full"
                >
                    {/* Header row */}
                    <div className="flex justify-between items-center">
                        <span className="text-[9px] font-bold text-primary uppercase tracking-widest">{region.logistics.deliveryType}</span>
                        <div className="flex gap-1.5">
                            {region.logistics.transport.map(tr => (
                                <span key={tr} className="p-1 rounded-md bg-white/5 text-gray-400 hover:text-primary transition-colors">
                                    <TransportIcon type={tr} />
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Description */}
                    <p className="text-[10px] text-gray-400 leading-relaxed line-clamp-3">
                        {region.description}
                    </p>

                    {/* Info rows */}
                    <div className="flex flex-col gap-1.5">
                        <div className="flex items-center gap-1.5 text-[10px]">
                            <MapPin className="w-3 h-3 text-primary shrink-0" />
                            <span className="text-gray-300">
                                <span className="text-white font-medium">{t('dashboard.globalRegions.role')}:</span> {region.logistics.level}
                            </span>
                        </div>
                        <div className="text-[10px] text-gray-400">
                            <span className="text-gray-200">{t('dashboard.globalRegions.mainHubs')}:</span> {region.logistics.hubs}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px]">
                            <Timer className="w-3 h-3 text-cyan-400 shrink-0" />
                            <span className="text-cyan-300 font-medium">
                                {t('dashboard.globalRegions.estimatedDelivery')}: {region.deliveryTime}
                            </span>
                        </div>
                    </div>

                    {/* Animated progress bar */}
                    <div className="mt-auto h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100%' }}
                            transition={{ duration: 1 }}
                            className="h-full bg-primary shadow-[0_0_10px_#39FF14]"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Corner Glow Effect */}
            <div className={`absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity bg-primary`} />
        </motion.div>
    );
};

export default function GlobalRegions() {
    const { t } = useTranslation();

    const regionsData: Region[] = [
        {
            id: 'houston',
            city: t('dashboard.globalRegions.cities.houston.city'),
            country: t('dashboard.globalRegions.cities.houston.country'),
            timezone: 'America/Chicago',
            description: t('dashboard.globalRegions.cities.houston.description'),
            deliveryTime: t('dashboard.globalRegions.cities.houston.deliveryTime'),
            weather: { temp: 24, condition: 'sunny' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.houston.type'),
                level: t('dashboard.globalRegions.cities.houston.level'),
                hubs: t('dashboard.globalRegions.cities.houston.hubs'),
                transport: ['ship', 'truck', 'train'],
            },
            gradient: 'from-blue-600/20 to-cyan-500/20',
        },
        {
            id: 'rotterdam',
            city: t('dashboard.globalRegions.cities.rotterdam.city'),
            country: t('dashboard.globalRegions.cities.rotterdam.country'),
            timezone: 'Europe/Amsterdam',
            description: t('dashboard.globalRegions.cities.rotterdam.description'),
            deliveryTime: t('dashboard.globalRegions.cities.rotterdam.deliveryTime'),
            weather: { temp: 12, condition: 'rainy' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.rotterdam.type'),
                level: t('dashboard.globalRegions.cities.rotterdam.level'),
                hubs: t('dashboard.globalRegions.cities.rotterdam.hubs'),
                transport: ['ship', 'truck', 'train'],
            },
            gradient: 'from-fuchsia-600/20 to-purple-500/20',
        },
        {
            id: 'dubai',
            city: t('dashboard.globalRegions.cities.dubai.city'),
            country: t('dashboard.globalRegions.cities.dubai.country'),
            timezone: 'Asia/Dubai',
            description: t('dashboard.globalRegions.cities.dubai.description'),
            deliveryTime: t('dashboard.globalRegions.cities.dubai.deliveryTime'),
            weather: { temp: 35, condition: 'sunny' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.dubai.type'),
                level: t('dashboard.globalRegions.cities.dubai.level'),
                hubs: t('dashboard.globalRegions.cities.dubai.hubs'),
                transport: ['ship', 'truck', 'plane'],
            },
            gradient: 'from-cyan-600/20 to-blue-500/20',
        },
        {
            id: 'singapore',
            city: t('dashboard.globalRegions.cities.singapore.city'),
            country: t('dashboard.globalRegions.cities.singapore.country'),
            timezone: 'Asia/Singapore',
            description: t('dashboard.globalRegions.cities.singapore.description'),
            deliveryTime: t('dashboard.globalRegions.cities.singapore.deliveryTime'),
            weather: { temp: 29, condition: 'cloudy' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.singapore.type'),
                level: t('dashboard.globalRegions.cities.singapore.level'),
                hubs: t('dashboard.globalRegions.cities.singapore.hubs'),
                transport: ['ship', 'truck', 'plane'],
            },
            gradient: 'from-purple-600/20 to-pink-500/20',
        },
        {
            id: 'moscow',
            city: t('dashboard.globalRegions.cities.moscow.city'),
            country: t('dashboard.globalRegions.cities.moscow.country'),
            timezone: 'Europe/Moscow',
            description: t('dashboard.globalRegions.cities.moscow.description'),
            deliveryTime: t('dashboard.globalRegions.cities.moscow.deliveryTime'),
            weather: { temp: -8, condition: 'cloudy' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.moscow.type'),
                level: t('dashboard.globalRegions.cities.moscow.level'),
                hubs: t('dashboard.globalRegions.cities.moscow.hubs'),
                transport: ['train', 'truck', 'ship'],
            },
            gradient: 'from-green-600/20 to-emerald-500/20',
        },
        {
            id: 'shanghai',
            city: t('dashboard.globalRegions.cities.shanghai.city'),
            country: t('dashboard.globalRegions.cities.shanghai.country'),
            timezone: 'Asia/Shanghai',
            description: t('dashboard.globalRegions.cities.shanghai.description'),
            deliveryTime: t('dashboard.globalRegions.cities.shanghai.deliveryTime'),
            weather: { temp: 18, condition: 'windy' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.shanghai.type'),
                level: t('dashboard.globalRegions.cities.shanghai.level'),
                hubs: t('dashboard.globalRegions.cities.shanghai.hubs'),
                transport: ['ship', 'train', 'truck'],
            },
            gradient: 'from-blue-600/20 to-indigo-500/20',
        },
        {
            id: 'saopaulo',
            city: t('dashboard.globalRegions.cities.saopaulo.city'),
            country: t('dashboard.globalRegions.cities.saopaulo.country'),
            timezone: 'America/Sao_Paulo',
            description: t('dashboard.globalRegions.cities.saopaulo.description'),
            deliveryTime: t('dashboard.globalRegions.cities.saopaulo.deliveryTime'),
            weather: { temp: 26, condition: 'sunny' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.saopaulo.type'),
                level: t('dashboard.globalRegions.cities.saopaulo.level'),
                hubs: t('dashboard.globalRegions.cities.saopaulo.hubs'),
                transport: ['ship', 'truck'],
            },
            gradient: 'from-rose-600/20 to-orange-500/20',
        },
        {
            id: 'capetown',
            city: t('dashboard.globalRegions.cities.capetown.city'),
            country: t('dashboard.globalRegions.cities.capetown.country'),
            timezone: 'Africa/Johannesburg',
            description: t('dashboard.globalRegions.cities.capetown.description'),
            deliveryTime: t('dashboard.globalRegions.cities.capetown.deliveryTime'),
            weather: { temp: 22, condition: 'windy' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.capetown.type'),
                level: t('dashboard.globalRegions.cities.capetown.level'),
                hubs: t('dashboard.globalRegions.cities.capetown.hubs'),
                transport: ['ship', 'truck', 'train'],
            },
            gradient: 'from-teal-600/20 to-blue-500/20',
        },
        {
            id: 'sydney',
            city: t('dashboard.globalRegions.cities.sydney.city'),
            country: t('dashboard.globalRegions.cities.sydney.country'),
            timezone: 'Australia/Sydney',
            description: t('dashboard.globalRegions.cities.sydney.description'),
            deliveryTime: t('dashboard.globalRegions.cities.sydney.deliveryTime'),
            weather: { temp: 21, condition: 'sunny' },
            logistics: {
                deliveryType: t('dashboard.globalRegions.cities.sydney.type'),
                level: t('dashboard.globalRegions.cities.sydney.level'),
                hubs: t('dashboard.globalRegions.cities.sydney.hubs'),
                transport: ['ship', 'truck'],
            },
            gradient: 'from-amber-600/20 to-yellow-500/20',
        },
    ];

    return (
        <section className="w-full mt-8 md:mt-12 mb-12 md:mb-20 px-4">
            {/* Section Header */}
            <div className="flex flex-col items-center mb-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 mb-4"
                >
                    <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-primary" />
                    <h2 className="text-xl md:text-3xl font-actioness text-white uppercase tracking-[0.2em]">{t('dashboard.globalRegions.title')}</h2>
                    <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-primary" />
                </motion.div>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-gray-400 text-sm max-w-2xl font-parker tracking-wide"
                >
                    {t('dashboard.globalRegions.subtitle')}
                </motion.p>
            </div>

            {/* Regions Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
                {regionsData.map((region) => (
                    <RegionCard key={region.id} region={region} />
                ))}
            </div>

            {/* Bottom Insight Bar */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="mt-8 md:mt-12 p-4 md:p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-wrap justify-center gap-6 md:gap-12 text-center"
            >
                <div className="flex flex-col gap-1">
                    <span className="text-2xl font-bold text-white font-mono">15+</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t('dashboard.globalRegions.insights.hubs')}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-2xl font-bold text-white font-mono">24/7</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t('dashboard.globalRegions.insights.monitoring')}</span>
                </div>
                <div className="flex flex-col gap-1">
                    <span className="text-2xl font-bold text-white font-mono">50+</span>
                    <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t('dashboard.globalRegions.insights.corridors')}</span>
                </div>
            </motion.div>
        </section>
    );
}
