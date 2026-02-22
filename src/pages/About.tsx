import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  Shield,
  ChevronRight,
  History,
  Award,
  ArrowUpRight,
  MessageSquare,
  CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

import SEO from '@/components/seo/SEO';
import CompanyHistoryModal from '@/shared/ui/specific/CompanyHistoryModal';
import DeckPreviewModal from '@/shared/ui/specific/DeckPreviewModal';

// Timeline years (text comes from i18n)
const TIMELINE_KEYS = [
  { year: '2012', key: 't1' },
  { year: '2015', key: 't2' },
  { year: '2018', key: 't3' },
  { year: '2021', key: 't4' },
  { year: '2024', key: 't5' },
];

// Stats chart data (labels from i18n)
const STATS_KEYS = [
  {
    key: 's1',
    chartData: [
      { name: '2012', val: 1 },
      { name: '2016', val: 12 },
      { name: '2020', val: 28 },
      { name: '2024', val: 38 },
    ],
    color: '#39FF14'
  },
  {
    key: 's2',
    chartData: [
      { name: '2012', val: 0.1 },
      { name: '2016', val: 0.8 },
      { name: '2020', val: 3.2 },
      { name: '2024', val: 5.2 },
    ],
    color: '#3b82f6'
  },
  {
    key: 's3',
    chartData: [
      { name: '2012', val: 1 },
      { name: '2016', val: 3 },
      { name: '2020', val: 8 },
      { name: '2024', val: 12 },
    ],
    color: '#a855f7'
  }
];

const TESTIMONIAL_KEYS = ['t1', 't2'];

export default function About() {
  const { t } = useTranslation();
  const [hoveredStat, setHoveredStat] = useState<number | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [deckOpen, setDeckOpen] = useState(false);

  const complianceItems = t('about.complianceItems', { returnObjects: true }) as string[];

  return (
    <>
      <div className='min-h-screen pb-24 relative overflow-hidden bg-background'>
        <SEO title={t('about.title')} description={t('about.description')} url='/about' />

        {/* Ambient Background */}
        <div className='fixed inset-0 z-0 pointer-events-none'>
          <div className='absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-primary/5 rounded-full blur-[160px] opacity-40' />
          <div className='absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[140px] opacity-30' />
        </div>

        <div className='container mx-auto px-4 md:px-6 relative z-10 pt-[120px] md:pt-[200px]'>
          {/* 1. Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className='max-w-5xl mb-16 md:mb-32'
          >
            <div className='inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-primary font-mono text-[10px] font-black uppercase tracking-[0.3em] mb-8'>
              <Shield size={14} /> {t('about.badge')}
            </div>
            <h1 className='text-3xl md:text-4xl lg:text-7xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-6 md:mb-12'>
              {t('about.heading1')} <br />
              <span className='text-primary neon-text-lg'>{t('about.heading2')}</span>
            </h1>
            <p className='text-base md:text-xl lg:text-2xl text-gray-400 font-parker max-w-3xl leading-relaxed'>
              {t('about.intro')}
            </p>
          </motion.div>

          {/* 2. Corporate DNA - Interactive Timeline */}
          <div className='mb-20 md:mb-40'>
            <div className='grid lg:grid-cols-2 gap-10 lg:gap-20 items-start'>
              <div>
                <h2 className='text-3xl md:text-5xl font-bold text-white mb-8 font-actioness uppercase tracking-tight'>
                  {t('about.dnaTitle1')} <br />
                  <span className='text-primary'>{t('about.dnaTitle2')}</span>
                </h2>
                <p className='text-gray-400 text-lg font-parker mb-12 max-w-lg'>
                  {t('about.dnaDesc')}
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setHistoryOpen(true)}
                  className='flex items-center gap-4 p-6 rounded-[24px] bg-white/5 border border-white/10 text-white font-bold group hover:border-primary/50 transition-all'
                >
                  <div className='w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary'>
                    <History size={24} />
                  </div>
                  <div className='text-left'>
                    <div className='text-xs uppercase tracking-widest font-black opacity-60'>{t('about.deepDive')}</div>
                    <div className='text-lg font-actioness'>{t('about.fullHistory')}</div>
                  </div>
                  <ChevronRight className='ml-4 opacity-0 group-hover:opacity-100 transition-opacity' />
                </motion.button>
              </div>

              <div className='space-y-8 relative'>
                {/* Vertical Line */}
                <div className='absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-white/10 to-transparent' />

                {TIMELINE_KEYS.map((event, idx) => (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className='flex items-start gap-6 md:gap-12 group'
                  >
                    <div className='relative z-10'>
                      <div className='w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary font-mono font-black group-hover:bg-primary group-hover:text-background transition-all duration-500'>
                        {event.year}
                      </div>
                    </div>
                    <div>
                      <h3 className='text-xl font-bold text-white mb-2 font-actioness tracking-wide group-hover:text-primary transition-colors'>
                        {t(`about.timeline.${event.key}.title`)}
                      </h3>
                      <p className='text-gray-400 text-sm font-parker leading-relaxed mb-4'>
                        {t(`about.timeline.${event.key}.desc`)}
                      </p>
                      <div className='inline-flex items-center gap-2 text-[10px] font-mono font-black text-gray-500 uppercase tracking-widest'>
                        <Award size={12} /> {t(`about.timeline.${event.key}.impact`)}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Operational Stats - Interactive Cards */}
          <div className='mb-20 md:mb-40'>
            <div className='text-center mb-16'>
              <h2 className='text-3xl md:text-5xl font-bold text-white mb-4 font-actioness uppercase'>{t('about.statsTitle')}</h2>
              <p className='text-gray-500 font-parker text-lg'>{t('about.statsHint')}</p>
            </div>

            <div className='grid md:grid-cols-3 gap-4 md:gap-8'>
              {STATS_KEYS.map((stat, idx) => (
                <motion.div
                  key={stat.key}
                  onMouseEnter={() => setHoveredStat(idx)}
                  onMouseLeave={() => setHoveredStat(null)}
                  className='glass-heavy p-4 md:p-8 rounded-[24px] md:rounded-[40px] border-white/5 hover:border-white/20 transition-all duration-500 relative overflow-hidden group cursor-crosshair'
                >
                  <div className='relative z-10'>
                    <div className='text-sm font-mono font-black text-gray-500 uppercase tracking-[0.2em] mb-4'>{t(`about.stats.${stat.key}.label`)}</div>
                    <div className='text-4xl md:text-6xl font-bold text-white mb-4 font-actioness tracking-tighter'>
                      {t(`about.stats.${stat.key}.value`)}
                    </div>
                    <p className='text-gray-400 font-parker text-sm'>{t(`about.stats.${stat.key}.desc`)}</p>
                  </div>

                  {/* Micro Chart Layer */}
                  <AnimatePresence>
                    {hoveredStat === idx && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className='absolute inset-0 z-0 bg-background/80 backdrop-blur-md p-6 flex flex-col'
                      >
                        <div className='flex items-center justify-between mb-4'>
                          <span className='text-[10px] font-black uppercase tracking-widest text-primary'>{t('about.perfIndex')}</span>
                          <ArrowUpRight className='text-primary' size={20} />
                        </div>
                        <div className='flex-grow -mx-6'>
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stat.chartData}>
                              <defs>
                                <linearGradient id={`grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor={stat.color} stopOpacity={0.4} />
                                  <stop offset="95%" stopColor={stat.color} stopOpacity={0} />
                                </linearGradient>
                              </defs>
                              <Tooltip
                                contentStyle={{ background: '#0D1117', border: '1px solid rgba(255,255,255,0.1)', fontSize: '10px' }}
                                itemStyle={{ color: stat.color }}
                              />
                              <Area
                                type="monotone"
                                dataKey="val"
                                stroke={stat.color}
                                fillOpacity={1}
                                fill={`url(#grad-${idx})`}
                                strokeWidth={3}
                              />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 4. Testimonials Section */}
          <div className='mb-20 md:mb-40 grid lg:grid-cols-2 gap-8 md:gap-16'>
            <div className='glass-heavy p-6 md:p-12 rounded-[24px] md:rounded-[48px] border-white/5'>
              <div className='flex items-center gap-4 mb-12 text-primary'>
                <MessageSquare size={32} />
                <h2 className='text-3xl font-bold text-white font-actioness uppercase'>{t('about.partnersTitle')}</h2>
              </div>
              <div className='space-y-12'>
                {TESTIMONIAL_KEYS.map((key, i) => (
                  <div key={i} className='relative pl-12 border-l-2 border-primary/20'>
                    <p className='text-xl text-gray-300 font-parker italic mb-6 leading-relaxed'>
                      "{t(`about.testimonials.${key}.text`)}"
                    </p>
                    <div className='flex items-center gap-4'>
                      <div className='w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary'>
                        {(t(`about.testimonials.${key}.author`) as string)[0]}
                      </div>
                      <div>
                        <div className='text-white font-bold font-actioness uppercase tracking-widest text-xs'>{t(`about.testimonials.${key}.author`)}</div>
                        <div className='text-gray-500 font-mono text-[10px]'>{t(`about.testimonials.${key}.role`)}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='bg-primary/5 rounded-[24px] md:rounded-[48px] border border-primary/20 p-6 md:p-12 relative overflow-hidden flex flex-col justify-center'>
              <div className='absolute top-[-20%] right-[-10%] w-[60%] h-[150%] bg-primary/10 rounded-full blur-[100px] skew-x-12 -z-10' />
              <h2 className='text-2xl md:text-4xl lg:text-6xl font-bold text-white mb-8 font-actioness uppercase leading-[0.9]'>
                {t('about.complianceTitle1')} <br />
                <span className='text-primary'>{t('about.complianceTitle2')}</span> <br />
                {t('about.complianceTitle3')}
              </h2>
              <ul className='space-y-6 mb-12'>
                {complianceItems.map((item, i) => (
                  <li key={i} className='flex items-center gap-4 text-gray-300 font-parker text-lg'>
                    <CheckCircle2 className='text-primary shrink-0' size={24} />
                    {item}
                  </li>
                ))}
              </ul>
              <button className='group flex items-center gap-3 text-primary font-mono text-xs font-black uppercase tracking-[0.2em]'>
                {t('about.viewLegal')} <ArrowUpRight className='group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform' />
              </button>
            </div>
          </div>

          {/* 5. Final CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className='p-8 md:p-20 rounded-[32px] md:rounded-[64px] bg-gradient-to-br from-primary via-background to-background text-center relative overflow-hidden border border-primary/30'
          >
            <div className='absolute top-0 left-0 w-full h-full bg-[url("/grid.svg")] opacity-10' />
            <div className='relative z-10'>
              <h2 className='text-3xl md:text-5xl lg:text-8xl font-bold text-white mb-8 font-actioness uppercase tracking-tighter leading-none'>
                {t('about.ctaTitle1')} <br />
                <span className='text-background bg-white px-4'>{t('about.ctaTitle2')}</span>
              </h2>
              <p className='text-gray-400 text-base md:text-2xl font-parker max-w-2xl mx-auto mb-8 md:mb-16'>
                {t('about.ctaDesc')}
              </p>
              <div className='flex flex-col sm:flex-row gap-6 justify-center'>
                <Link
                  to='/contact'
                  onClick={() => window.scrollTo(0, 0)}
                  className='w-full sm:w-auto px-8 py-4 md:px-12 md:py-6 rounded-[24px] bg-primary text-background font-black uppercase tracking-widest text-sm hover:bg-white transition-all shadow-xl hover:shadow-primary/20'
                >
                  {t('about.startCollab')}
                </Link>
                <button
                  onClick={() => setDeckOpen(true)}
                  className='w-full sm:w-auto px-8 py-4 md:px-12 md:py-6 rounded-[24px] bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all'
                >
                  {t('about.downloadDeck')}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <CompanyHistoryModal isOpen={historyOpen} onClose={() => setHistoryOpen(false)} />
      <DeckPreviewModal isOpen={deckOpen} onClose={() => setDeckOpen(false)} />
    </>
  );
}
