import { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Search, Filter, Cpu, Zap, AlertCircle, BarChart3, ShieldCheck, ThermometerSnowflake, ThermometerSun, Clock } from 'lucide-react';
import { useNews } from '@/shared/hooks/useNews';
import type { NewsItem } from '@/shared/types/news';
import SentimentPulse from '@/shared/ui/specific/SentimentPulse';
import DecryptedText from '@/shared/ui/specific/DecryptedText';
import IntelligenceMonitoring from '@/shared/ui/specific/IntelligenceMonitoring';
import SEO from '@/components/seo/SEO';
import { useModal } from '@/shared/providers/ModalContext';

const AI_LABELS = {
  'Price Impact': { icon: <Zap size={12} />, color: 'text-primary', border: 'border-primary/20', bg: 'bg-primary/5', labelKey: 'news.filters.price_impact' },
  'Logistics Alert': { icon: <AlertCircle size={12} />, color: 'text-red-500', border: 'border-red-500/20', bg: 'bg-red-500/5', labelKey: 'news.filters.logistics_alert' },
  'Market Pulse': { icon: <Cpu size={12} />, color: 'text-blue-500', border: 'border-blue-500/20', bg: 'bg-blue-500/5', labelKey: 'news.filters.market_pulse' },
};

const SENTIMENT_CONFIG = {
  positive: { icon: <ThermometerSun size={14} />, labelKey: 'news.modal.sentiments.bullish', color: 'text-primary' },
  neutral: { icon: <ThermometerSnowflake size={14} />, labelKey: 'news.modal.sentiments.stable', color: 'text-gray-400' },
  negative: { icon: <ThermometerSnowflake size={14} />, labelKey: 'news.modal.sentiments.bearish', color: 'text-red-500' },
};

// Force HMR update
export default function News() {
  const { t, i18n } = useTranslation();
  const { news, isLoading: loading } = useNews();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);
  const { setModalOpen } = useModal();

  // Notify global modal state
  useEffect(() => {
    if (selectedItem) {
      setModalOpen(true);
    } else {
      setModalOpen(false);
    }
    return () => setModalOpen(false);
  }, [selectedItem, setModalOpen]);

  const isEn = i18n.language === 'en';

  const { sentimentData, aggregatedSentiment } = useMemo(() => {
    if (news.length === 0) return { sentimentData: undefined, aggregatedSentiment: { label: 'STABLE', change: '+0.0%' } };

    // Create a time series from the news items
    const sorted = [...news].sort((a, b) => new Date(a.published_at).getTime() - new Date(b.published_at).getTime());

    const data = sorted.map((item) => {
      const value = item.sentiment === 'positive' ? 80 + Math.random() * 20
        : item.sentiment === 'negative' ? 20 + Math.random() * 20
          : 50 + Math.random() * 20;

      return {
        time: new Date(item.published_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        value: Math.floor(value),
        label: item.sentiment === 'positive' ? 'Bullish' : item.sentiment === 'negative' ? 'Bearish' : 'Stable'
      };
    });

    const positiveCount = news.filter(n => n.sentiment === 'positive').length;
    const negativeCount = news.filter(n => n.sentiment === 'negative').length;
    const total = news.length;

    let label = 'STABLE';
    let changePercentage = 0;

    if (positiveCount > negativeCount) {
      label = 'BULLISH';
      changePercentage = (positiveCount / total) * 15;
    } else if (negativeCount > positiveCount) {
      label = 'BEARISH';
      changePercentage = -(negativeCount / total) * 15;
    }

    return {
      sentimentData: data,
      aggregatedSentiment: {
        label,
        change: `${changePercentage >= 0 ? '+' : ''}${changePercentage.toFixed(1)}%`
      }
    };
  }, [news]);

  const filteredNews = useMemo(() => {
    return news.filter(item => {
      const title = (isEn ? item.title_en : item.title) || item.title || item.title_en || '';
      const content = (isEn ? item.content_en : item.content) || item.content || item.content_en || '';
      const matchesSearch = (title + content).toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'all' || item.ai_label === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [news, searchQuery, activeFilter, isEn]);

  return (
    <div className='pb-20 min-h-screen bg-[#050505]'>
      <SEO
        title={t('news.title')}
        description={t('news.subtitle')}
        url='/news'
      />

      <div className='container mx-auto px-6 pt-[180px] md:pt-[200px]'>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className='text-center mb-16'
        >
          <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-mono text-[10px] font-black uppercase tracking-[0.3em] mb-8'>
            <Cpu size={14} className="animate-spin-slow" /> {t('news.ai_protocol')}
          </div>
          <h1 className='text-4xl md:text-6xl lg:text-7xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-12'>
            {t('news.title')}
          </h1>
        </motion.div>

        {/* Market Intelligence Widget */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16'>
          <div className='lg:col-span-2 p-8 rounded-[40px] bg-white/5 border border-white/5 backdrop-blur-xl relative overflow-hidden group'>
            <div className='absolute top-0 right-0 p-8 flex gap-4'>
              <div className='text-right'>
                <p className='text-[10px] text-gray-500 uppercase font-black'>{t('news.aggregated_sentiment')}</p>
                <p className='text-2xl font-bold text-white font-mono'>
                  {aggregatedSentiment.label} <span className={aggregatedSentiment.change.startsWith('+') ? 'text-primary' : 'text-red-500'}>{aggregatedSentiment.change}</span>
                </p>
              </div>
            </div>

            <div className='max-w-md'>
              <h3 className='text-2xl font-actioness font-bold text-white mb-2 uppercase tracking-tight'>{t('news.market_pulse')}</h3>
              <p className='text-sm text-gray-400 font-parker leading-relaxed'>
                {t('news.market_pulse_desc')}
              </p>
            </div>

            <SentimentPulse data={sentimentData} />
          </div>

          <div className='p-8 rounded-[40px] bg-primary/5 border border-primary/20 backdrop-blur-xl flex flex-col justify-between group hover:bg-primary/10 transition-all duration-500'>
            <div>
              <div className='flex items-center gap-2 mb-4'>
                <ShieldCheck className='text-primary' size={20} />
                <p className='text-[10px] text-primary font-black uppercase tracking-widest'>{t('news.verification_active')}</p>
              </div>
              <h4 className='text-xl font-bold text-white font-actioness mb-2'>{t('news.strategic_alert')}</h4>
              <p className='text-xs text-gray-400 font-parker uppercase tracking-tighter'>
                {t('news.monitoring', { count: 1240 })}
              </p>
            </div>

            <div className='mt-8 flex items-center justify-between'>
              <div className='space-y-1'>
                <p className='text-[8px] text-gray-500 uppercase font-bold'>{t('news.system_status')}</p>
                <p className='text-[10px] text-primary font-mono'>{t('news.optimal_encryption')}</p>
              </div>
              <div className='w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:scale-110 transition-transform'>
                <Zap size={20} className='text-primary animate-pulse' />
              </div>
            </div>
          </div>
        </div>

        {/* Global Intelligence Network Section Removed */}

        {/* Incoming Intel Ticker */}
        <div className='mb-12 overflow-hidden bg-primary/5 border-y border-primary/10 py-2 relative'>
          <div className='absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#050505] to-transparent z-10' />
          <div className='absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#050505] to-transparent z-10' />

          <motion.div
            animate={{ x: [0, -2000] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className='flex items-center gap-12 whitespace-nowrap'
          >
            {news.concat(news).map((item, i) => (
              <div key={i} className='flex items-center gap-4 group/ticker'>
                <div className={`w-1.5 h-1.5 rounded-full ${item.sentiment === 'positive' ? 'bg-primary' : item.sentiment === 'negative' ? 'bg-red-500' : 'bg-gray-400'} animate-pulse`} />
                <span className='text-[10px] font-mono text-gray-500 uppercase tracking-widest'>{t('news.incoming_intel')}:</span>
                <span className='text-[11px] font-bold text-white uppercase tracking-tight group-hover/ticker:text-primary transition-colors'>
                  {isEn ? item.title_en || item.title : item.title}
                </span>
                <span className='text-[10px] font-mono text-primary/50'>[{item.relevance_score}%_REL]</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Filters & Search */}
        <div className='flex flex-col md:flex-row items-center justify-between gap-6 mb-12 p-6 rounded-3xl bg-white/5 border border-white/5 backdrop-blur-xl'>
          <div className='flex items-center gap-4 w-full md:w-auto'>
            <div className='relative w-full md:w-80'>
              <Search className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-500' size={18} />
              <input
                type="text"
                placeholder={t('news.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-all font-parker'
              />
            </div>
          </div>

          <div className='flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide'>
            <Filter size={14} className='text-gray-500 mr-2' />
            {['all', 'Price Impact', 'Logistics Alert', 'Market Pulse'].map((f) => {
              let label = t('news.filters.all');
              if (f === 'Price Impact') label = t('news.filters.price_impact');
              if (f === 'Logistics Alert') label = t('news.filters.logistics_alert');
              if (f === 'Market Pulse') label = t('news.filters.market_pulse');

              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${activeFilter === f
                    ? 'bg-primary border-primary text-background'
                    : 'bg-white/5 border-white/10 text-gray-500 hover:text-white'
                    }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>

        {loading ? (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className='bg-surface/50 border border-white/5 rounded-3xl h-[500px] animate-pulse overflow-hidden'
              >
                <div className="h-48 bg-white/5" />
                <div className="p-6 space-y-4">
                  <div className="h-4 w-1/4 bg-white/5 rounded" />
                  <div className="h-8 w-3/4 bg-white/5 rounded" />
                  <div className="h-20 w-full bg-white/5 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <AnimatePresence mode='popLayout'>
              {filteredNews.map((item, idx) => {
                const sentiment = SENTIMENT_CONFIG[item.sentiment || 'neutral'];
                const label = AI_LABELS[item.ai_label || 'Market Pulse'];

                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.1 }}
                    className='group relative bg-[#0D1117] border border-white/5 rounded-3xl overflow-hidden hover:border-primary/30 transition-all duration-700 flex flex-col shadow-2xl'
                  >
                    {/* Header Image */}
                    {item.image_url && (
                      <div className='aspect-video overflow-hidden relative'>
                        <img
                          src={item.image_url}
                          alt={isEn ? item.title_en || item.title : item.title}
                          className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-75'
                        />
                        <div className='absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-transparent' />

                        {/* AI Label & Score */}
                        <div className='absolute top-4 left-4 flex gap-2'>
                          <div className={`flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border ${label.border} text-[9px] font-black uppercase tracking-widest ${label.color}`}>
                            {label.icon}
                            {t(label.labelKey || 'news.filters.market_pulse')}
                          </div>
                          {item.relevance_score && (
                            <div className='px-2 py-1 rounded-full bg-primary/20 border border-primary/30 text-[9px] font-mono text-primary font-bold'>
                              {item.relevance_score}% REL
                            </div>
                          )}
                        </div>

                        {/* Sentiment Hub */}
                        <div className='absolute top-4 right-4'>
                          <div className={`flex items-center gap-2 px-3 py-1 rounded-lg bg-black/80 border border-white/10 ${sentiment.color}`}>
                            {sentiment.icon}
                            <span className='text-[8px] font-black uppercase tracking-tighter'>{t(sentiment.labelKey)}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className='p-8 flex-1 flex flex-col'>
                      <div className='flex items-center gap-4 text-[9px] text-gray-500 mb-6 font-mono'>
                        <div className="flex items-center gap-1">
                          <Clock size={12} className="text-primary" />
                          {new Date(item.published_at).toLocaleDateString(i18n.language, { day: 'numeric', month: 'short' })}
                        </div>
                        <div className="w-1 h-1 rounded-full bg-white/10" />
                        <div className="flex items-center gap-1">
                          <BarChart3 size={12} />
                          {item.id}
                        </div>
                      </div>

                      <h3 className='text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors font-actioness leading-[1.1] tracking-tight'>
                        {isEn ? item.title_en || item.title : item.title}
                      </h3>

                      {/* AI Summary Block */}
                      <div className='mb-6 p-4 rounded-2xl bg-primary/5 border border-primary/10 relative overflow-hidden group/summary'>
                        <div className='absolute top-0 right-0 p-2'>
                          <ShieldCheck size={12} className='text-primary opacity-40' />
                        </div>
                        <p className='text-[10px] text-primary/80 font-black uppercase tracking-widest mb-2 opacity-50'>
                          {t('news.item.ai_summary_node')}:
                        </p>
                        <p className='text-xs text-gray-300 font-parker leading-relaxed'>
                          {isEn ? item.ai_summary_en || item.ai_summary : item.ai_summary}
                        </p>
                      </div>

                      <p className='text-gray-400 text-sm line-clamp-2 mb-8 leading-relaxed font-parker italic opacity-60'>
                        {isEn ? item.content_en || item.content : item.content}
                      </p>

                      <div className='mt-auto pt-6 border-t border-white/5 flex items-center justify-between'>
                        <button
                          onClick={() => setSelectedItem(item)}
                          className='flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[0.3em] group/btn'
                        >
                          {t('news.item.decrypt_analysis')}
                          <ArrowRight
                            size={14}
                            className='group-hover/btn:translate-x-1 transition-transform text-white'
                          />
                        </button>
                        <div className="flex gap-1">
                          <div className="w-1 h-1 rounded-full bg-primary" />
                          <div className="w-1 h-1 rounded-full bg-primary/40" />
                          <div className="w-1 h-1 rounded-full bg-primary/10" />
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>
        )}

        {!loading && filteredNews.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='text-center py-24 bg-white/5 rounded-[40px] border-2 border-dashed border-white/5 backdrop-blur-sm'
          >
            <Search size={64} className='mx-auto text-gray-700 mb-6 opacity-20' />
            <p className='text-gray-500 font-mono tracking-[0.4em] uppercase text-xs mb-2'>{t('news.no_intel')}</p>
            <p className='text-[8px] text-primary font-black uppercase tracking-widest'>{t('news.encryption_active')}</p>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-[#0D1117] border border-white/10 rounded-[40px] overflow-hidden shadow-3xl max-h-[90vh] overflow-y-auto scrollbar-hide"
            >
              {selectedItem.image_url && (
                <div className="aspect-[21/9] w-full relative">
                  <img
                    src={selectedItem.image_url}
                    className="w-full h-full object-cover"
                    alt={selectedItem.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-transparent" />

                  <button
                    onClick={() => setSelectedItem(null)}
                    className="absolute top-8 right-8 w-12 h-12 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-background transition-all"
                  >
                    <ArrowRight className="rotate-180" size={24} />
                  </button>
                </div>
              )}

              <div className="p-8 md:p-12">
                <div className="flex items-center gap-4 mb-8">
                  <div className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest">
                    {selectedItem.ai_label}
                  </div>
                  <div className="text-[10px] text-gray-500 font-mono">
                    REF_ID: {selectedItem.id} // {new Date(selectedItem.published_at).toLocaleDateString()}
                  </div>
                </div>

                <h2 className="text-4xl md:text-6xl font-actioness font-bold text-white mb-8 leading-tight tracking-tight uppercase">
                  {isEn ? selectedItem.title_en || selectedItem.title : selectedItem.title}
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-8">
                    <div className="p-8 rounded-3xl bg-primary/5 border border-primary/10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-4">
                        <Cpu className="text-primary animate-pulse" size={24} />
                      </div>
                      <h4 className="text-[10px] text-primary font-black uppercase tracking-widest mb-4">{t('news.modal.ai_exec_summary')}:</h4>
                      <div className="text-lg text-gray-300 font-parker leading-relaxed italic">
                        "<DecryptedText text={isEn ? (selectedItem.ai_summary_en || selectedItem.ai_summary || '') : (selectedItem.ai_summary || '')} />"
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-[10px] text-gray-500 font-black uppercase tracking-widest flex items-center gap-2">
                        <BarChart3 size={14} className="text-primary" /> {t('news.modal.sentiment_pulse')}
                      </h4>
                      <div className="flex items-center gap-4">
                        <div className={`px-6 py-3 rounded-2xl bg-${selectedItem.sentiment === 'positive' ? 'primary' : selectedItem.sentiment === 'negative' ? 'red-500' : 'white'}/10 border border-current text-${selectedItem.sentiment === 'positive' ? 'primary' : selectedItem.sentiment === 'negative' ? 'red-500' : 'gray-400'} font-bold uppercase transition-all`}>
                          {t(`news.modal.sentiments.${selectedItem.sentiment || 'stable'}`).toUpperCase()} {t('news.modal.mood')}
                        </div>
                        <div className="text-[10px] text-gray-500 font-mono">
                          {t('news.modal.relevance_hub')}: <span className="text-white">{selectedItem.relevance_score}%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{t('news.modal.decrypted_log')}:</h4>
                    <p className="text-sm text-gray-400 font-parker leading-loose text-justify">
                      {isEn ? selectedItem.content_en || selectedItem.content : selectedItem.content}
                    </p>

                    <div className="pt-8 border-t border-white/5 flex gap-4">
                      <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <p className="text-[10px] text-gray-500 uppercase font-black mb-1">{t('news.modal.impact_scale')}</p>
                        <p className="text-xl font-bold text-white font-mono">{t('news.modal.critical')}</p>
                      </div>
                      <div className="flex-1 p-4 rounded-2xl bg-white/5 border border-white/5 text-center">
                        <p className="text-[10px] text-gray-500 uppercase font-black mb-1">{t('news.modal.time_horizon')}</p>
                        <p className="text-xl font-bold text-white font-mono">{t('news.modal.short_term')}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-16 flex items-center justify-between opacity-50">
                  <div className="text-[8px] text-gray-600 font-mono tracking-widest">
                    {t('news.modal.secured_connection')}
                  </div>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4].map(i => <div key={i} className="w-1 h-1 rounded-full bg-white/20" />)}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <IntelligenceMonitoring />
    </div>
  );
}
