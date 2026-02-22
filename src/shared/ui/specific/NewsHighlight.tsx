import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { getSupabase } from '@/lib/supabase';
import type { NewsItem } from '@/shared/types/news';
import { Link } from 'react-router-dom';

export default function NewsHighlight() {
    const { t, i18n } = useTranslation();
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const supabase = await getSupabase();
                const { data, error } = await supabase
                    .from('news')
                    .select('*')
                    .order('published_at', { ascending: false })
                    .limit(2);

                if (error) throw error;
                setNews(data || []);
            } catch (err) {
                console.error('Error fetching news:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    const isEn = i18n.language === 'en';

    if (loading || news.length === 0) return null;

    return (
        <section className='py-24 px-6 relative'>
            <div className='container mx-auto'>
                <div className='flex items-end justify-between mb-12'>
                    <div>
                        <h2 className='text-3xl md:text-5xl font-bold text-white mb-4 font-actioness'>
                            {t('nav.news') || 'Inside Chem Trading'}
                        </h2>
                        <p className='text-gray-400 font-parker'>{t('hero.chain_subtitle')}</p>
                    </div>
                    <Link to='/news' className='hidden md:flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm hover:gap-4 transition-all'>
                        {t('common.readMore')} <ArrowRight className='w-4 h-4' />
                    </Link>
                </div>

                <div className='grid md:grid-cols-2 gap-8'>
                    {news.map((item, idx) => (
                        <motion.article
                            key={item.id}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className='group glass rounded-3xl overflow-hidden flex flex-col md:flex-row h-full'
                        >
                            {item.image_url && (
                                <div className='w-full md:w-2/5 h-64 md:h-auto overflow-hidden'>
                                    <img
                                        src={item.image_url}
                                        alt={isEn ? item.title_en || item.title : item.title}
                                        className='w-full h-full object-cover group-hover:scale-110 transition-transform duration-700'
                                    />
                                </div>
                            )}
                            <div className='p-8 flex flex-col justify-between flex-1'>
                                <div>
                                    <div className='flex items-center gap-2 text-xs text-primary/60 mb-4 font-mono'>
                                        <Calendar size={14} />
                                        {new Date(item.published_at).toLocaleDateString(i18n.language)}
                                    </div>
                                    <h3 className='text-xl font-bold text-white mb-4 font-actioness group-hover:text-primary transition-colors'>
                                        {isEn ? item.title_en || item.title : item.title}
                                    </h3>
                                    <p className='text-gray-400 text-sm font-parker line-clamp-2 leading-relaxed'>
                                        {isEn ? item.content_en || item.content : item.content}
                                    </p>
                                </div>

                                <Link to='/news' className='mt-8 text-xs font-bold uppercase tracking-widest text-white/30 group-hover:text-white transition-colors flex items-center gap-2'>
                                    {t('common.readMore')} <ArrowRight className='w-3 h-3' />
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
