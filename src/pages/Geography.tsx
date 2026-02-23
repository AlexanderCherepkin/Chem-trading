import { useState, useEffect, useRef, useMemo, useCallback, lazy } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

const Globe = lazy(() => import('react-globe.gl'));
import {
  Clock, Sun, Cloud, CloudRain, Wind,
  Activity,
  Filter, Globe as GlobeIcon,
  History, MapPin, Briefcase,
  ArrowRight, ChevronRight,
  Layers, Maximize2, X, Info, ShieldCheck, TrendingUp, Sparkles,
  Wifi, Cpu
} from 'lucide-react';

import SEO from '@/components/seo/SEO';

import AIAssistantOverlay from '@/shared/ui/specific/AIAssistantOverlay';
import TiltCard from '@/shared/ui/specific/TiltCard';
import { ScrollAudioController } from '@/lib/ScrollAudioController';
import { useModal } from '@/shared/providers/ModalContext';
import LazyMount from '@/shared/ui/common/LazyMount';

// --- Types & Constants ---

interface TradingPlatform {
  id: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  timezone: string;
  type: 'hub' | 'office' | 'platform';
  commodities: string[];
  volume: number; // 0-100
  weather: {
    temp: number;
    condition: 'sunny' | 'cloudy' | 'rainy' | 'windy';
  };
  metrics: {
    latency: string;
    compliance: string;
    throughput: string;
    assets: string[];
  };
  linkedin?: string;
}

const PLATFORMS: TradingPlatform[] = [
  {
    id: 'moscow',
    city: 'Moscow',
    country: 'Russia',
    lat: 55.7558,
    lng: 37.6173,
    timezone: 'Europe/Moscow',
    type: 'hub',
    commodities: ['diesel', 'gasoline', 'jet_a1'],
    volume: 95,
    weather: { temp: -5, condition: 'cloudy' },
    metrics: {
      latency: '12ms',
      compliance: '99.8%',
      throughput: '1.2M bbd',
      assets: []
    }
  },
  {
    id: 'bishkek',
    city: 'Bishkek',
    country: 'Kyrgyzstan',
    lat: 42.8746,
    lng: 74.5698,
    timezone: 'Asia/Bishkek',
    type: 'office',
    commodities: ['lpg', 'refined'],
    volume: 70,
    weather: { temp: 12, condition: 'sunny' },
    metrics: {
      latency: '24ms',
      compliance: '98.5%',
      throughput: '450k bbd',
      assets: []
    }
  },
  {
    id: 'rotterdam',
    city: 'Rotterdam',
    country: 'Netherlands',
    lat: 51.9225,
    lng: 4.47917,
    timezone: 'Europe/Amsterdam',
    type: 'hub',
    commodities: ['crude', 'biofuels'],
    volume: 88,
    weather: { temp: 10, condition: 'rainy' },
    metrics: {
      latency: '8ms',
      compliance: '100%',
      throughput: '2.4M bbd',
      assets: []
    }
  },
  {
    id: 'singapore',
    city: 'Singapore',
    country: 'Singapore',
    lat: 1.3521,
    lng: 103.8198,
    timezone: 'Asia/Singapore',
    type: 'hub',
    commodities: ['marine', 'lpg'],
    volume: 92,
    weather: { temp: 30, condition: 'cloudy' },
    metrics: {
      latency: '15ms',
      compliance: '99.9%',
      throughput: '3.1M bbd',
      assets: []
    }
  },
  {
    id: 'houston',
    city: 'Houston',
    country: 'USA',
    lat: 29.7604,
    lng: -95.3698,
    timezone: 'America/Chicago',
    type: 'hub',
    commodities: ['lng', 'lpg'],
    volume: 85,
    weather: { temp: 24, condition: 'sunny' },
    metrics: {
      latency: '32ms',
      compliance: '99.5%',
      throughput: '1.8M bbd',
      assets: []
    }
  },
  {
    id: 'dubai',
    city: 'Dubai',
    country: 'UAE',
    lat: 25.2048,
    lng: 55.2708,
    timezone: 'Asia/Dubai',
    type: 'hub',
    commodities: ['petrochem', 'base_oils'],
    volume: 80,
    weather: { temp: 35, condition: 'sunny' },
    metrics: {
      latency: '18ms',
      compliance: '99.0%',
      throughput: '900k bbd',
      assets: []
    }
  },
  {
    id: 'shanghai',
    city: 'Shanghai',
    country: 'China',
    lat: 31.2304,
    lng: 121.4737,
    timezone: 'Asia/Shanghai',
    type: 'platform',
    commodities: ['polymers', 'solvents'],
    volume: 75,
    weather: { temp: 18, condition: 'windy' },
    metrics: {
      latency: '28ms',
      compliance: '97.8%',
      throughput: '2.1M bbd',
      assets: []
    }
  },
  {
    id: 'saopaulo',
    city: 'Sao Paulo',
    country: 'Brazil',
    lat: -23.5505,
    lng: -46.6333,
    timezone: 'America/Sao_Paulo',
    type: 'platform',
    commodities: ['ethanol', 'chemicals'],
    volume: 65,
    weather: { temp: 26, condition: 'sunny' },
    metrics: {
      latency: '45ms',
      compliance: '98.2%',
      throughput: '600k bbd',
      assets: []
    }
  }
];

const ROUTES = [
  { start: 'moscow', end: 'bishkek', color: '#39FF14' },
  { start: 'rotterdam', end: 'moscow', color: '#39FF14' },
  { start: 'dubai', end: 'singapore', color: '#39FF14' },
  { start: 'houston', end: 'rotterdam', color: '#39FF14' },
  { start: 'singapore', end: 'shanghai', color: '#39FF14' },
  { start: 'saopaulo', end: 'rotterdam', color: '#39FF14' },
  { start: 'houston', end: 'singapore', color: '#39FF14' },
  { start: 'dubai', end: 'rotterdam', color: '#39FF14' },
  { start: 'shanghai', end: 'houston', color: '#39FF14' },
  { start: 'singapore', end: 'moscow', color: '#39FF14' },
  { start: 'rotterdam', end: 'dubai', color: '#39FF14' },
  { start: 'moscow', end: 'shanghai', color: '#39FF14' }
];

// --- Sub-components ---

const Badge = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6"
  >
    <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
    <span className="text-[10px] font-black text-primary uppercase tracking-widest">{children}</span>
  </motion.div>
);

const IndustrialBackground = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.02]">
      <motion.div style={{ y: y1, rotate }} className="absolute top-[15%] left-[10%] text-primary/20">
        <GlobeIcon size={300} />
      </motion.div>
      <motion.div style={{ y: y1, rotate: rotate }} className="absolute bottom-[10%] right-[20%] text-primary opacity-20">
        <Layers size={500} />
      </motion.div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
};

const HubModal = ({ platform, onClose }: { platform: TradingPlatform; onClose: () => void }) => {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={onClose} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative w-full max-w-5xl bg-[#0A0D10] border border-white/10 rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl"
      >
        {/* Left Side: Visual/Context */}
        <div className="w-full md:w-2/5 relative h-64 md:h-auto border-b md:border-b-0 md:border-r border-white/10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-50" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

          <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
              <MapPin className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-4xl font-actioness font-bold text-white uppercase">
              {t(`geography.premium.platforms.${platform.id}.city`)}
            </h2>
            <p className="text-primary/60 font-mono tracking-widest mt-2">
              {t(`geography.premium.platforms.${platform.id}.country`)}
            </p>
          </div>

          <div className="absolute bottom-8 left-8 right-8 flex justify-between text-[10px] font-mono text-gray-500">
            <span>{t('geography.premium.modId')}: {platform.id.toUpperCase()}_v4</span>
            <span>{t('geography.premium.intelLvl')}: ALPHA</span>
          </div>
        </div>

        {/* Right Side: Data/Scrollable */}
        <div className="flex-1 p-8 md:p-12 overflow-y-auto max-h-[80vh]">
          <div className="flex justify-between items-start mb-12">
            <div>
              <Badge>{t('geography.premium.selectedIntel')}</Badge>
              <h3 className="text-2xl font-bold text-white">{t('geography.premium.geosphereTitle')}</h3>
            </div>
            <button
              onClick={onClose}
              aria-label="Close details"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Activity size={18} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{t('geography.premium.metrics.latency')}</div>
                  <div className="text-xl font-bold text-white font-mono">{platform.metrics.latency}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{t('geography.premium.metrics.compliance')}</div>
                  <div className="text-xl font-bold text-white font-mono">{platform.metrics.compliance}</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{t('geography.premium.metrics.throughput')}</div>
                  <div className="text-xl font-bold text-white font-mono">{platform.metrics.throughput}</div>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
                  <WeatherIcon condition={platform.weather.condition} />
                </div>
                <div>
                  <div className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{t('geography.premium.metrics.weather')}</div>
                  <div className="text-xl font-bold text-white font-mono">{platform.weather.temp}°C</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8">
            <div className="text-xs font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
              <Info size={14} />
              {t('geography.premium.operationalAssets')}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(t(`geography.premium.platforms.${platform.id}.assets`, { returnObjects: true }) as string[]).map(asset => (
                <div key={asset} className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-sm text-gray-400 font-medium">
                  {asset}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const WeatherIcon = ({ condition }: { condition: TradingPlatform['weather']['condition'] }) => {
  switch (condition) {
    case 'sunny': return <Sun className="w-4 h-4 text-yellow-500" />;
    case 'rainy': return <CloudRain className="w-4 h-4 text-blue-400" />;
    case 'windy': return <Wind className="w-4 h-4 text-teal-400" />;
    default: return <Cloud className="w-4 h-4 text-gray-400" />;
  }
};

const RealTimeTicker = () => {
  const [prices, setPrices] = useState([
    { symbol: 'DIESEL', price: 842.50, change: 1.2 },
    { symbol: 'LPG', price: 512.20, change: -0.8 },
    { symbol: 'JET-A1', price: 924.15, change: 0.5 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrices(prev => prev.map(p => ({
        ...p,
        price: p.price + (Math.random() - 0.5) * 2,
        change: p.change + (Math.random() - 0.5) * 0.1
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-6 items-center px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/5 overflow-hidden">
      <div className="flex items-center gap-2 text-[10px] font-bold text-primary animate-pulse">
        <Activity className="w-3 h-3" />
        <span>LIVE_MARKETS:</span>
      </div>
      {prices.map(p => (
        <div key={p.symbol} className="flex items-center gap-2 whitespace-nowrap">
          <span className="text-[10px] font-mono text-gray-400">{p.symbol}</span>
          <span className="text-xs font-mono font-bold text-white">${p.price.toFixed(2)}</span>
          <span className={`text-[9px] font-mono ${p.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {p.change >= 0 ? '+' : ''}{p.change.toFixed(2)}%
          </span>
        </div>
      ))}
    </div>
  );
};

const AINewsSection = () => {
  const { t } = useTranslation();

  const newsItems = [
    { title: t('geography.aiNews.news1.title'), desc: t('geography.aiNews.news1.desc'), time: '2m ago', url: 'https://www.bloomberg.com/energy' },
    { title: t('geography.aiNews.news2.title'), desc: t('geography.aiNews.news2.desc'), time: '15m ago', url: 'https://www.reuters.com/business/energy/' },
    { title: t('geography.aiNews.news3.title'), desc: t('geography.aiNews.news3.desc'), time: '1h ago', url: 'https://www.ft.com/commodities' },
  ];

  return (
    <div className="mt-40 relative pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
        <div>
          <Badge>{t('geography.aiNews.title')}</Badge>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary animate-pulse">
              <Sparkles size={24} />
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
              {t('geography.aiNews.label')}<span className="text-primary">.</span>
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
          <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
          <span className="text-[10px] font-mono text-primary font-black uppercase tracking-[0.2em]">
            {t('geography.aiNews.tickerLabel')}: {t('geography.aiNews.statusActive')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {newsItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="group p-8 rounded-[40px] bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-primary/30 transition-all duration-500 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
              <Sparkles size={120} className="text-primary" />
            </div>

            <div className="flex justify-between items-start mb-6">
              <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{item.time}</div>
              <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                <Briefcase size={14} />
              </div>
            </div>

            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary transition-colors">{item.title}</h3>
            <p className="text-sm text-gray-400 font-parker leading-relaxed mb-8">{item.desc}</p>

            <motion.a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 duration-300"
            >
              {t('common.readMore')} <ArrowRight size={10} />
            </motion.a>

            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
          </motion.div>
        ))}
      </div>

      {/* Decorative Suitcase/Briefcase in the "sole" area */}
      <div className="absolute -bottom-20 -right-20 opacity-[0.03] pointer-events-none">
        <Briefcase size={400} className="text-primary rotate-12" />
      </div>
    </div>
  );
};



export default function Geography() {
  const { t } = useTranslation();
  const globeEl = useRef<any>(null);
  const audioController = useRef<ScrollAudioController | null>(null);
  const { scrollYProgress } = useScroll();
  const { setModalOpen } = useModal();

  const [selectedPlatform, setSelectedPlatform] = useState<TradingPlatform | null>(null);
  const [hoveredPlatform, setHoveredPlatform] = useState<TradingPlatform | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState('live');
  const [isZenMode, setIsZenMode] = useState(false);
  const isHistoryView = viewMode === 'history';
  const [dimensions, setDimensions] = useState({ width: 800, height: 600 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Init Audio
  useEffect(() => {
    audioController.current = new ScrollAudioController('/audio/ambient_tech.webm');
    audioController.current.init();
    setCurrentTime(new Date());

    return () => {
      audioController.current?.stop();
    };
  }, []);

  // Sync scroll with audio gain
  useEffect(() => {
    return scrollYProgress.onChange(v => {
      if (audioController.current) {
        audioController.current.handleScroll(v);
      }
    });
  }, [scrollYProgress]);

  // Resize handling
  useEffect(() => {
    const handleResize = () => {
      const target = isZenMode ? window : containerRef.current;
      if (target) {
        setDimensions({
          width: isZenMode ? window.innerWidth : (containerRef.current?.offsetWidth || 800),
          height: isZenMode ? window.innerHeight : (containerRef.current?.offsetHeight || 600),
        });
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isZenMode]);

  const arcData = useMemo(() => {
    return ROUTES.map(route => {
      const start = PLATFORMS.find(p => p.id === route.start)!;
      const end = PLATFORMS.find(p => p.id === route.end)!;
      return {
        startLat: start.lat,
        startLng: start.lng,
        endLat: end.lat,
        endLng: end.lng,
        color: isHistoryView ? 'rgba(255, 255, 255, 0.2)' : 'rgba(57, 255, 20, 0.4)'
      };
    });
  }, [isHistoryView]);

  const filteredPlatforms = useMemo(() => {
    if (filter === 'all') return PLATFORMS;
    const filterKey = filter.toString().toLowerCase();
    return PLATFORMS.filter(p => p.commodities.some(c => c.toLowerCase() === filterKey));
  }, [filter]);

  const handlePlatformClick = useCallback((platform: any) => {
    setSelectedPlatform(platform as TradingPlatform);
    setModalOpen(true);
    if (globeEl.current) {
      globeEl.current.pointOfView({ lat: platform.lat, lng: platform.lng, altitude: 1.2 }, 1000);
    }
  }, [setModalOpen]);

  const getBgColor = () => {
    const hour = currentTime.getHours();
    if (hour >= 5 && hour < 12) return 'from-amber-600/20 via-background to-background'; // Morning
    if (hour >= 12 && hour < 18) return 'from-blue-600/20 via-background to-background'; // Day
    if (hour >= 18 && hour < 22) return 'from-purple-600/20 via-background to-background'; // Evening
    return 'from-emerald-600/20 via-background to-background'; // Night
  };

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const gradientRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  return (
    <div className={`min-h-screen bg-[#0D1117] text-white selection:bg-primary selection:text-black relative overflow-hidden transition-all duration-700`}>
      <AnimatePresence>
        {!isZenMode && (
          <SEO
            title={t('geography.title')}
            description={t('geography.subtitle')}
            url="/geography"
          />
        )}
      </AnimatePresence>

      {/* Ambient Background */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-b ${getBgColor()} pointer-events-none transition-colors duration-[10000ms]`}
        style={{ y: backgroundY, rotate: gradientRotate }}
      />
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] pointer-events-none" />

      <IndustrialBackground />


      <AIAssistantOverlay
        activeSection="hero"
        steps={[
          t('geography.premium.aiTour.step1'),
          t('geography.premium.aiTour.step2'),
          t('geography.premium.aiTour.step3'),
          t('geography.premium.aiTour.step4')
        ]}
      />

      <main className="relative z-10 pt-40 pb-20 container mx-auto px-6">

        {/* Header Section */}
        {!isZenMode && (
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-24">
            <div className="max-w-2xl">
              <div className="flex items-center gap-6 mb-6 opacity-60">
                {/* Left Tech Info */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-[8px] font-mono tracking-widest text-primary">
                    <MapPin size={10} />
                    {t('geography.premium.coordinates')}: <span className="text-white">52.3676° N / 4.9041° E</span>
                  </div>
                  <div className="flex items-center gap-2 text-[8px] font-mono tracking-widest text-primary">
                    <Wifi size={10} />
                    {t('geography.premium.signalStrength')}: <span className="text-white">92%</span>
                  </div>
                </div>

                <div className="w-px h-3 bg-white/20" />

                {/* Right Tech Info */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-[8px] font-mono tracking-widest text-primary">
                    <span className="text-white">4K_SECURE</span>
                    {t('geography.premium.streamQuality')}
                    <Activity size={10} />
                  </div>
                  <div className="flex items-center gap-2 text-[8px] font-mono tracking-widest text-primary">
                    <span className="text-white">SSL_ACTIVE</span>
                    {t('geography.premium.encryptLink')}
                    <Cpu size={10} />
                  </div>
                </div>
              </div>

              <Badge>{t('geography.premium.badge')}</Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-none tracking-tighter mb-8 uppercase">
                {t('geography.title')}<span className="text-primary">.</span>
              </h1>
              <p className="text-xl text-gray-400 font-parker leading-relaxed">
                {t('geography.subtitle')}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="hidden lg:block"
            >
              <RealTimeTicker />
            </motion.div>
          </div>
        )}

        <div className={`grid gap-8 ${isZenMode ? '' : 'grid-cols-1 lg:grid-cols-4 h-[800px]'}`}>

          {/* Control Sidebar */}
          {!isZenMode && (
            <div className="col-span-1 space-y-6">
              {/* Filters Card */}
              <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-2 mb-8">
                  <Filter className="w-4 h-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-widest text-white">{t('geography.premium.systemFilters')}</h2>
                </div>
                <div className="space-y-3">
                  {['all', 'lpg', 'diesel', 'chemicals'].map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 group ${filter === f ? 'bg-primary text-black shadow-[0_0_20px_rgba(57,255,20,0.3)]' : 'hover:bg-white/5 text-gray-400'}`}
                    >
                      <span className="text-[10px] font-black uppercase tracking-widest">
                        {f === 'all' ? t('geography.premium.hud.filterAll') :
                          f === 'lpg' ? t('geography.premium.hud.filterLpg') :
                            f === 'diesel' ? t('geography.premium.hud.filterDiesel') :
                              t('geography.premium.hud.filterChem')}
                      </span>
                      <ChevronRight className={`w-4 h-4 transition-transform ${filter === f ? 'rotate-90' : 'group-hover:translate-x-1'}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* View Switcher */}
              <div className="p-8 rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-2 mb-8">
                  <Layers className="w-4 h-4 text-primary" />
                  <h2 className="text-sm font-bold uppercase tracking-widest text-white">{t('geography.premium.viewMode')}</h2>
                </div>
                <div className="flex bg-black/40 p-1.5 rounded-2xl border border-white/5">
                  <button
                    onClick={() => setViewMode('live')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black transition-all ${!isHistoryView ? 'bg-primary text-black shadow-[0_0_15px_rgba(57,255,20,0.2)]' : 'text-gray-400 hover:text-white'}`}
                  >
                    <GlobeIcon className="w-3 h-3" />
                    {t('geography.premium.liveOps')}
                  </button>
                  <button
                    onClick={() => setViewMode('history')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black transition-all ${isHistoryView ? 'bg-white/20 text-white' : 'text-gray-400 hover:text-white'}`}
                  >
                    <History className="w-3 h-3" />
                    {t('geography.premium.history')}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Globe Viewport */}
          <div
            ref={containerRef}
            className={`relative rounded-[40px] border border-white/10 overflow-hidden group shadow-2xl transition-all duration-700
              ${isZenMode ? 'fixed inset-0 z-[100] rounded-0 border-none m-0 bg-black' : 'col-span-1 lg:col-span-3 bg-black/60'}`}
          >

            {/* Overlay HUD */}
            <div className="absolute top-10 left-10 z-20 pointer-events-none">
              <div className="flex items-center gap-6">
                <div className="h-16 w-[1px] bg-gradient-to-b from-primary to-transparent" />
                <div>
                  <div className="text-[10px] font-mono text-primary/60 uppercase tracking-widest">{t('geography.premium.systemProjection')}</div>
                  <div className="text-2xl font-black text-white uppercase tracking-tighter">{t('geography.premium.geosphereTitle')}</div>
                </div>
              </div>
            </div>

            <div className="absolute top-10 right-10 z-20 pointer-events-none text-right">
              <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">{t('geography.premium.latency')}: 24ms</div>
              <div className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">{filteredPlatforms.length} {t('geography.premium.nodesOnline')}</div>
              <div className="text-[10px] font-mono text-primary uppercase tracking-widest animate-pulse mt-1">{ROUTES.length} {t('geography.premium.activeFlows')}</div>
            </div>

            <div className="absolute bottom-10 left-10 z-[110] flex gap-4">
              <button
                onClick={() => globeEl.current.pointOfView({ altitude: 2.5 }, 1000)}
                aria-label="Reset View"
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all duration-300 backdrop-blur-md"
              >
                <Maximize2 size={24} className="rotate-45" />
              </button>

              <button
                onClick={() => setIsZenMode(!isZenMode)}
                aria-label="Toggle Zen Mode"
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 backdrop-blur-2xl border
                  ${isZenMode
                    ? 'bg-red-500/20 border-red-500/40 text-red-500 hover:bg-red-500/30'
                    : 'bg-primary/20 border-primary/40 text-primary hover:bg-primary/30 shadow-[0_0_30px_rgba(57,255,20,0.2)]'
                  }`}
              >
                <Maximize2 className={`w-6 h-6 transition-transform duration-500 ${isZenMode ? 'rotate-180 scale-90' : ''}`} />
              </button>

              {isZenMode && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="px-6 py-3 bg-black/60 backdrop-blur-xl border border-white/10 rounded-full flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-[10px] font-black text-white uppercase tracking-[0.2em]">MISSION_CONTROL: ZEN_MODE_ACTIVE</span>
                </motion.div>
              )}
            </div>

            {/* Actual Globe */}
            {/* Actual Globe */}
            <LazyMount fallback={<div className="w-full h-full min-h-[500px] flex items-center justify-center bg-black/40 backdrop-blur-md rounded-[40px] border border-white/5"><div className="w-8 h-8 relative"><div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin"></div><div className="absolute inset-2 border-r-2 border-blue-500 rounded-full animate-spin-reverse"></div></div></div>}>
              <Globe
                ref={globeEl}
                width={dimensions.width}
                height={dimensions.height}
                backgroundColor="rgba(0,0,0,0)"
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"

                // Points (Platforms)
                pointsData={filteredPlatforms}
                pointLat="lat"
                pointLng="lng"
                pointColor={() => '#39FF14'}
                pointRadius={0.6}
                pointAltitude={0.01}
                onPointClick={handlePlatformClick}
                onPointHover={(p) => setHoveredPlatform(p as TradingPlatform)}

                // HTML Labels for Cyrillic Support
                htmlElementsData={filteredPlatforms}
                htmlElement={(p: any) => {
                  const el = document.createElement('div');
                  el.innerHTML = `
                  <div class="pointer-events-none flex flex-col items-center">
                    <div class="px-3 py-1 bg-black/80 backdrop-blur-md border border-white/10 rounded-lg text-[10px] font-black text-white uppercase tracking-widest whitespace-nowrap shadow-2xl">
                      ${t(`geography.premium.platforms.${p.id}.city`)}
                    </div>
                    <div class="w-1 h-8 bg-gradient-to-t from-primary/40 to-transparent"></div>
                  </div>
                `;
                  return el;
                }}
                htmlAltitude={0.02}

                // Arcs (Routes)
                arcsData={arcData}
                arcStartLat="startLat"
                arcStartLng="startLng"
                arcEndLat="endLat"
                arcEndLng="endLng"
                arcColor="color"
                arcDashLength={0.6}
                arcDashGap={2}
                arcDashAnimateTime={1500}
                arcStroke={0.4}
                arcAltitudeAutoScale={0.3}
                arcAltitude={() => Math.random() * 0.4 + 0.1} // Variance for overlap

                // Atmosphere
                atmosphereColor="#39FF14"
                atmosphereAltitude={0.2}

                // Interaction
                enablePointerInteraction={true}
              />

              {/* Hover Overlay Tooltip */}
              <AnimatePresence>
                {hoveredPlatform && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[120%] z-30 pointer-events-none p-6 bg-black/90 backdrop-blur-2xl border border-primary/40 rounded-[24px] shadow-2xl min-w-[200px]"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="text-xl font-bold text-white uppercase tracking-tighter">
                          {t(`geography.premium.platforms.${hoveredPlatform.id}.city`)}
                        </div>
                        <div className="text-[10px] text-primary/60 font-mono tracking-widest">
                          {t(`geography.premium.platforms.${hoveredPlatform.id}.country`)}
                        </div>
                      </div>
                      <WeatherIcon condition={hoveredPlatform.weather.condition} />
                    </div>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1 mb-2">
                        {hoveredPlatform.commodities.map((c) => (
                          <span key={c} className="px-1.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-[8px] text-gray-400 uppercase tracking-widest font-bold">
                            {t(`geography.premium.commodities.${c}`)}
                          </span>
                        ))}
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-mono">
                        <span className="text-gray-500 uppercase">{t('geography.premium.tradingVolume')}</span>
                        <span className="text-primary font-bold">{hoveredPlatform.volume}%</span>
                      </div>
                      <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${hoveredPlatform.volume}%` }}
                          className="h-full bg-primary"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </LazyMount>
          </div>
        </div>

        {/* Region Hubs Grid */}
        <div className="mt-32">
          <Badge>{t('geography.premium.regionalNodes')}</Badge>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLATFORMS.filter(p => ['hub', 'office'].includes(p.type)).map((platform, idx) => (
              <TiltCard key={platform.id}>
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => handlePlatformClick(platform)}
                  className="w-full h-full p-8 text-left relative overflow-hidden group"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="flex justify-between items-start mb-8">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 group-hover:text-primary group-hover:border-primary/30 transition-all duration-500">
                      <MapPin size={24} />
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-600 transition-all duration-500 group-hover:translate-x-2 group-hover:text-primary" />
                  </div>

                  <h3 className="text-2xl font-black text-white uppercase tracking-tighter group-hover:text-primary transition-colors duration-500">{platform.city}</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-[0.2em] font-medium mt-1">{platform.country}</p>

                  <div className="mt-12 flex items-center gap-4 text-[10px] font-mono text-gray-500">
                    <div className="flex items-center gap-2">
                      <Clock size={12} />
                      <span>UTC {platform.timezone === 'Europe/Moscow' ? '+3' : platform.timezone === 'Asia/Bishkek' ? '+6' : '+?'}</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-white/10" />
                    <div className="flex items-center gap-2">
                      <Activity size={12} />
                      <span className="text-primary font-bold">{platform.volume}%</span>
                    </div>
                  </div>
                </motion.button>
              </TiltCard>
            ))}
          </div>
        </div>

        <AINewsSection />
      </main>

      <AnimatePresence>
        {selectedPlatform && (
          <HubModal
            platform={selectedPlatform}
            onClose={() => {
              setSelectedPlatform(null);
              setModalOpen(false);
            }}
          />
        )}
      </AnimatePresence>

      <style>{`
        .neon-text-lg {
          text-shadow: 0 0 30px rgba(57, 255, 20, 0.4);
        }
        canvas {
          outline: none;
        }
      `}</style>
    </div >
  );
}
