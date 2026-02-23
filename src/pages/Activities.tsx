import { useRef, useState, useEffect, lazy } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Zap,
  Droplets,
  FlaskConical,
  Activity,
  Shield,
  Globe2,
  ChevronRight,
  Settings,
  Wind,
  Ship,
  Box,
  Cpu
} from 'lucide-react';

import SEO from '../components/seo/SEO';
import LogisticsFlow from '../shared/ui/specific/LogisticsFlow';
import NetworkState from '../shared/ui/specific/NetworkState';
import TiltCard from '../shared/ui/specific/TiltCard';
import LazyMount from '../shared/ui/common/LazyMount';
import { ScrollAudioController } from '../lib/ScrollAudioController';

// Heavy components lazy loaded to improve initial JS execution time
// Note: LogisticsFlow is NOT lazy loaded because it is immediately visible in the first view (LCP candidate or shortly after).
const Globe3D = lazy(() => import('../shared/ui/specific/Globe3D'));
const SupplyChainPipeline = lazy(() => import('../shared/ui/specific/SupplyChainPipeline'));
const TechOverlay = lazy(() => import('../shared/ui/specific/TechOverlay'));
const AIAssistantOverlay = lazy(() => import('../shared/ui/specific/AIAssistantOverlay'));

// --- Components ---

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
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -800]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const rotateFast = useTransform(rotate, (v) => v * 1.5);
  const rotateReverse = useTransform(rotate, (v) => v * -0.5);
  const rotateBack = useTransform(rotate, (v) => v * 0.2);
  const rotateMid = useTransform(rotate, (v) => v * -0.8);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.02]">
      {/* Front layer - Slow rotation */}
      <motion.div style={{ y: y1, rotate }} className="absolute top-[15%] left-[10%] text-primary/20">
        <Settings size={300} />
      </motion.div>
      <motion.div style={{ y: y2, rotate: rotateMid }} className="absolute top-[40%] right-[5%] text-white">
        <Wind size={400} />
      </motion.div>

      {/* Mid layer - Fast movement */}
      <motion.div style={{ y: y2, rotate: rotateFast }} className="absolute bottom-[10%] right-[20%] text-primary opacity-20">
        <Cpu size={500} />
      </motion.div>
      <motion.div style={{ y: y1, rotate: rotateReverse }} className="absolute top-[60%] left-[10%] text-white">
        <FlaskConical size={350} />
      </motion.div>

      {/* Back layer - Static / Slow */}
      <motion.div style={{ y: y3, rotate: rotateBack }} className="absolute top-[10%] right-[35%] text-primary/10">
        <Ship size={400} />
      </motion.div>
      <motion.div style={{ y: y2, rotate: rotateMid }} className="absolute bottom-[20%] left-[30%] text-primary/10">
        <Box size={250} />
      </motion.div>

      {/* Decorative lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
    </div>
  );
};

const MetricBox = ({ label, value, unit, icon: Icon }: any) => (
  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
      <Icon size={20} />
    </div>
    <div>
      <div className="text-[8px] text-gray-500 uppercase font-black tracking-widest mb-1">{label}</div>
      <div className="flex items-baseline gap-1">
        <span className="text-xl font-bold text-white font-mono">{value}</span>
        <span className="text-[10px] text-gray-400">{unit}</span>
      </div>
    </div>
  </div>
);

const MarketPrice = ({ label, price, change }: any) => {
  return (
    <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 backdrop-blur-sm">
      <div className="text-[8px] text-primary/60 uppercase font-black tracking-widest mb-2">{label}</div>
      <div className="flex justify-between items-end">
        <div className="text-2xl font-black text-white font-mono leading-none">${price}</div>
        <div className={`text-[10px] font-bold ${change.startsWith('+') ? 'text-primary' : 'text-red-500'}`}>
          {change}
        </div>
      </div>
    </div>
  );
};

// --- MAIN PAGE ---

export default function Activities() {
  const { t } = useTranslation();
  const containerRef = useRef<HTMLDivElement>(null);
  const audioController = useRef<ScrollAudioController | null>(null);

  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeVideoId, setActiveVideoId] = useState('ROTTERDAM_T1');
  const [activeSection, setActiveSection] = useState<'hero' | 'sectors' | 'pipeline' | 'globe' | 'ops' | 'cta'>('hero');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const gradientRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);

    // Initialize Audio Controller
    audioController.current = new ScrollAudioController('/audio/activities.webm');
    audioController.current.init();

    return () => {
      clearInterval(timer);
      if (audioController.current) {
        audioController.current.stop();
      }
    };
  }, []);

  useEffect(() => {
    return scrollYProgress.on("change", v => {
      if (audioController.current) {
        audioController.current.handleScroll(v);
      }
    });
  }, [scrollYProgress]);

  // Time-based background styles
  const getBgColor = () => {
    const hour = currentTime.getHours();
    if (hour >= 5 && hour < 12) return 'from-amber-600/20 via-background to-background'; // Morning
    if (hour >= 12 && hour < 18) return 'from-blue-600/20 via-background to-background'; // Day
    if (hour >= 18 && hour < 22) return 'from-purple-600/20 via-background to-background'; // Evening
    return 'from-emerald-600/20 via-background to-background'; // Night
  };

  const sectors = [
    {
      id: 'oil',
      type: 'oil',
      title: t('activities.trading_oil'),
      desc: t('activities.trading_oil_desc'),
      icon: Zap,
      metrics: { load: '94%', eff: '0.98', vessels: '12' },
      rates: { price: '82.45', change: '+1.24%' }
    },
    {
      id: 'lpg',
      type: 'lpg',
      title: t('activities.trading_lpg'),
      desc: t('activities.trading_lpg_desc'),
      icon: Droplets,
      metrics: { load: '88%', eff: '0.94', vessels: '8' },
      rates: { price: '542.10', change: '-0.85%' }
    },
    {
      id: 'petro',
      type: 'petro',
      title: t('activities.trading_petro'),
      desc: t('activities.trading_petro_desc'),
      icon: FlaskConical,
      metrics: { load: '91%', eff: '0.96', vessels: '6' },
      rates: { price: '1,240.00', change: '+2.15%' }
    }
  ];

  return (
    <div className='min-h-screen relative bg-background overflow-hidden' ref={containerRef}>
      <SEO
        title={t('activities.title')}
        description={t('activities.subtitle')}
      />

      {/* Ambient Background */}
      <motion.div
        className={`fixed inset-0 bg-gradient-to-b ${getBgColor()} pointer-events-none transition-colors duration-[10000ms]`}
        style={{ y: backgroundY, rotate: gradientRotate }}
      />
      <div className="fixed inset-0 bg-[url('/grid.svg')] opacity-[0.02] pointer-events-none" />

      <IndustrialBackground />

      {/* Hero Section */}
      <motion.section
        onViewportEnter={() => setActiveSection('hero')}
        className='relative pt-[100px] md:pt-[150px] pb-12 md:pb-20 px-4 md:px-6'
      >
        <div className='container mx-auto max-w-6xl'>
          <Badge>{t('activities.badge')}</Badge>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-end'>
            <div>
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className='text-[10.5vw] sm:text-5xl md:text-6xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter mb-6 md:mb-8 uppercase break-keep'
              >
                {t('activities.title')}<span className='text-primary'>.</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className='text-base md:text-xl text-gray-400 max-w-2xl font-parker leading-relaxed'
              >
                {t('activities.subtitle')}
              </motion.p>
            </div>

            <div className='flex flex-wrap gap-4 lg:justify-end'>
              <MetricBox label={t('activities.networkHealth')} value="99.9" unit="%" icon={Activity} />
              <MetricBox label={t('activities.activeRoutes')} value="142" unit={t('activities.unitNodes')} icon={Globe2} />
            </div>
          </div>
        </div>
      </motion.section>

      {/* Trading Sectors - 3D Cards */}
      <motion.section
        onViewportEnter={() => setActiveSection('sectors')}
        className='pt-12 md:pt-20 pb-12 md:pb-[100px] px-4 md:px-6'
      >
        <div className='container mx-auto max-w-6xl'>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8'>
            {sectors.map((sector, idx) => (
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <TiltCard className="h-full">
                  <div className='glass-heavy p-4 md:p-8 rounded-[24px] md:rounded-[40px] border-white/5 flex flex-col h-full group hover:border-primary/20 transition-colors duration-500'>
                    <div className="flex justify-between items-start mb-8">
                      <div className='w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-background transition-all duration-500'>
                        <sector.icon size={28} />
                      </div>
                      <div className="text-[10px] font-black text-white/20 uppercase tracking-widest pt-2">
                        {t('activities.sector')}
                      </div>
                    </div>

                    <h3 className='text-2xl font-bold text-white mb-4 uppercase tracking-tight font-actioness'>
                      {sector.title}
                    </h3>
                    <p className='text-gray-400 text-sm leading-relaxed mb-8 flex-grow font-parker opacity-80 group-hover:opacity-100 transition-opacity'>
                      {sector.desc}
                    </p>

                    <div className='mb-8'>
                      <MarketPrice
                        label={t('activities.marketRates.title')}
                        price={sector.rates.price}
                        change={sector.rates.change}
                      />
                    </div>

                    <div className='space-y-4 pt-6 border-t border-white/5'>
                      <div className='flex justify-between items-center text-[10px] font-black tracking-widest uppercase'>
                        <span className='text-gray-500'>{t('activities.assetsLoad')}</span>
                        <span className='text-primary'>{sector.metrics.load}</span>
                      </div>
                      <div className='w-full h-1 bg-white/5 rounded-full overflow-hidden'>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: sector.metrics.load }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className='h-full bg-primary shadow-[0_0_10px_rgba(57,255,20,0.5)]'
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4 mt-6">
                        <div>
                          <div className="text-[8px] text-gray-500 uppercase tracking-tighter mb-1">{t('activities.efficiencyIndex')}</div>
                          <div className="text-lg font-bold text-white font-mono">{sector.metrics.eff}</div>
                        </div>
                        <div>
                          <div className="text-[8px] text-gray-500 uppercase tracking-tighter mb-1">{t('activities.activeVessels')}</div>
                          <div className="text-lg font-bold text-white font-mono">{sector.metrics.vessels}</div>
                        </div>
                      </div>
                    </div>

                    <div className='mt-8'>
                      <div className='text-[10px] text-gray-400 uppercase font-black tracking-widest mb-4'>{t('activities.operationalFlow')}</div>
                      <LogisticsFlow type={sector.type as any} />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Supply Chain Pipeline (Horizontal Infinite) */}
      <motion.div onViewportEnter={() => setActiveSection('pipeline')}>
        <LazyMount fallback={<div className="h-[600px] w-full container mx-auto bg-white/5 animate-pulse rounded-[40px]" />}>
          <SupplyChainPipeline />
        </LazyMount>
      </motion.div>

      {/* Strategic Globe Section */}
      <motion.section
        onViewportEnter={() => setActiveSection('globe')}
        className='pt-0 pb-12 md:pb-[100px] relative text-center'
      >
        <div className='container mx-auto px-4 md:px-6 relative z-10'>
          <div className='max-w-4xl mx-auto text-center mb-16'>
            <motion.h2
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className='text-3xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6 font-actioness'
            >
              {t('activities.globe.title')}
            </motion.h2>
            <p className='text-xl text-gray-400 font-parker max-w-2xl mx-auto'>
              {t('activities.globe.desc')}
            </p>
          </div>

          <div className='h-[350px] md:h-[600px] w-full rounded-[24px] md:rounded-[60px] overflow-hidden border border-white/5 glass-heavy relative'>
            <LazyMount fallback={<div className="w-full h-full bg-[#0D1117] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" /></div>}>
              <Globe3D />
            </LazyMount>

            {/* Map Overlay Filters */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 flex flex-col gap-2 md:gap-4">
              {['All', 'Oil', 'LPG', 'Chem'].map((filter) => (
                <button key={filter} className="px-4 py-2 rounded-xl glass-heavy border border-white/5 text-[10px] font-black text-white/50 uppercase tracking-widest hover:text-primary hover:border-primary/40 transition-all text-left flex items-center gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${filter === 'All' ? 'bg-primary' : 'bg-white/20'}`} />
                  {t(`activities.globe.filter${filter}`)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Field Operations Feed (Video) */}
      <motion.section
        onViewportEnter={() => setActiveSection('ops')}
        className='pt-0 pb-12 md:pb-[100px] bg-black/50'
      >
        <div className='container mx-auto px-4 md:px-6'>
          <div className='flex flex-col lg:flex-row gap-12'>
            <div className='lg:w-1/3'>
              <div className='sticky top-32'>
                <Badge>{t('activities.fieldOps.sysLink')}</Badge>
                <h2 className='text-2xl md:text-4xl lg:text-6xl font-black text-white mb-6 md:mb-8 uppercase tracking-tighter leading-none font-actioness'>
                  {t('activities.fieldOps.title')}
                </h2>

                <div className='space-y-6'>
                  {['ROTTERDAM_T1', 'SINGAPORE_H4', 'KAZAKHSTAN_P2'].map((nodeId) => (
                    <button
                      key={nodeId}
                      onClick={() => setActiveVideoId(nodeId)}
                      className={`w-full group flex items-center justify-between p-6 rounded-3xl border transition-all duration-500 ${activeVideoId === nodeId ? 'bg-primary/10 border-primary/30' : 'bg-white/5 border-white/5 hover:border-white/10'}`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full ${activeVideoId === nodeId ? 'bg-primary animate-pulse shadow-[0_0_10px_rgba(57,255,20,0.5)]' : 'bg-white/20'}`} />
                        <div className="text-left">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="text-[10px] text-gray-500 font-black tracking-widest uppercase">{nodeId}</div>
                            {/* Signal indicators */}
                            <div className="flex items-end gap-[1px] h-2">
                              {[1, 2, 3, 4].map(bar => (
                                <div
                                  key={bar}
                                  className={`w-[2px] rounded-t-sm transition-colors ${bar <= 3 || (activeVideoId === nodeId && bar <= 4) ? 'bg-primary' : 'bg-white/10'}`}
                                  style={{ height: `${bar * 25}%` }}
                                />
                              ))}
                            </div>
                          </div>
                          <div className={`text-lg font-bold ${activeVideoId === nodeId ? 'text-white' : 'text-white/40 group-hover:text-white/60'}`}>
                            {t('activities.fieldOps.opStatus')}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className={activeVideoId === nodeId ? 'text-primary' : 'text-white/20'} />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className='lg:w-2/3'>
              <div className='relative aspect-video rounded-[24px] md:rounded-[40px] overflow-hidden border border-white/5 bg-black'>
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className='w-full h-full object-cover opacity-60 blend-multiply'
                >
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-oil-pump-working-on-a-sunny-day-3510-large.mp4" type="video/mp4" />
                </video>

                {/* Technical Overlay */}
                <LazyMount fallback={<div className="absolute inset-0 bg-transparent" />}>
                  <TechOverlay nodeId={activeVideoId} />
                </LazyMount>

                <div className='absolute inset-0 p-4 md:p-8 flex flex-col justify-between pointer-events-none'>
                  <div className='flex justify-between items-start'>
                    <div className='flex items-center gap-3 px-4 py-2 rounded-xl bg-red-500/20 text-red-500 border border-red-500/30 backdrop-blur-md'>
                      <div className='w-2 h-2 rounded-full bg-red-500 animate-ping' />
                      <span className='text-[10px] font-black tracking-widest'>{t('activities.fieldOps.rec')}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-white text-[10px] font-mono tracking-widest mb-1 shadow-lg">{currentTime.toLocaleTimeString()}</div>
                      <div className="text-primary/60 text-[8px] font-mono tracking-tight">{t('activities.fieldOps.secure')}</div>
                    </div>
                  </div>

                  <div className='glass-heavy p-4 md:p-8 rounded-2xl md:rounded-3xl border-white/10 flex items-end justify-between backdrop-blur-xl'>
                    <div>
                      <div className="text-xl md:text-3xl font-black text-white mb-2 font-actioness uppercase">{activeVideoId}</div>
                      <div className="flex items-center gap-4 text-[10px] text-gray-500 font-black tracking-[0.2em]">
                        <span className="flex items-center gap-2"><Activity size={12} className="text-primary" /> {t('activities.fieldOps.camSignal')}: {t('activities.fieldOps.rec')}</span>
                        <span className="flex items-center gap-2"><Shield size={12} className="text-primary" /> {t('activities.fieldOps.encryption')}: AES-256</span>
                      </div>
                    </div>
                    <div className='hidden md:block w-48'>
                      <NetworkState
                        activeId={activeVideoId}
                        onSelect={() => { }}
                        nodes={[
                          { id: 'ROTTERDAM_T1', label: 'Rotterdam', location: 'Netherlands' },
                          { id: 'SINGAPORE_H4', label: 'Singapore', location: 'Singapore' },
                          { id: 'KAZAKHSTAN_P2', label: 'Kazakhstan', location: 'Central Asia' },
                        ]}
                      />
                    </div>
                  </div>
                </div>

                {/* Glitch Overlay Effect */}
                <div className="absolute inset-0 bg-primary/5 mix-blend-color-dodge opacity-20 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <motion.section
        onViewportEnter={() => setActiveSection('cta')}
        className="pt-0 pb-12 md:pb-[100px] px-4 md:px-6"
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="relative group p-1 rounded-[50px] overflow-hidden"
          >
            {/* Animated Border */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/50 via-blue-500/50 to-primary/50 animate-spin-slow opacity-30 blur-2xl group-hover:opacity-100 transition-opacity" />

            <div className="relative bg-[#020202] rounded-[24px] md:rounded-[48px] p-6 md:p-12 lg:p-24 overflow-hidden text-center border border-white/5">
              {/* Background Text */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-black text-white/[0.02] pointer-events-none select-none uppercase tracking-tighter whitespace-nowrap">
                {t('activities.cta.title2')}
              </div>

              <div className="relative z-10">
                <Badge>{t('activities.fieldOps.sysLink')}</Badge>
                <h2 className="text-3xl md:text-5xl lg:text-8xl font-black text-white mb-6 md:mb-8 uppercase tracking-tighter leading-tight font-actioness">
                  {t('activities.cta.title1')} <br />
                  <span className="text-primary">{t('activities.cta.title2')}</span>
                </h2>
                <p className="text-base md:text-xl text-gray-400 font-parker max-w-2xl mx-auto mb-8 md:mb-12">
                  {t('activities.cta.desc')}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                  <Link
                    to="/products"
                    onClick={() => window.scrollTo(0, 0)}
                    className="w-full sm:w-auto block"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full h-full px-10 py-5 bg-primary text-background rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white transition-all shadow-[0_0_30px_rgba(57,255,20,0.3)] text-center flex items-center justify-center"
                    >
                      {t('activities.cta.btn1')}
                    </motion.div>
                  </Link>

                  <Link
                    to="/contact"
                    onClick={() => window.scrollTo(0, 0)}
                    className="w-full sm:w-auto block"
                  >
                    <motion.div
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full h-full px-10 py-5 bg-transparent text-white border border-white/10 rounded-2xl font-black uppercase tracking-widest text-xs transition-all text-center flex items-center justify-center"
                    >
                      {t('activities.cta.btn2')}
                    </motion.div>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <LazyMount fallback={<div className="hidden" />}>
        <AIAssistantOverlay activeSection={activeSection} />
      </LazyMount>

      {/* Footer space */}
      <div className="h-20" />
    </div>
  );
}
