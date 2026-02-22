import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Package, Smartphone, Settings, Cpu, FlaskConical, Box, ClipboardList, ShieldCheck } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useScroll, useTransform } from 'framer-motion';
import { getSupabase } from '@/lib/supabase';
import type { Product } from '@/shared/types/product';
import Loading from '@/shared/ui/Loading';
import ARPreview from '@/shared/ui/specific/ARPreview';

import SEO from '@/components/seo/SEO';

interface GroupedProducts {
  category: string;
  items: Product[];
}

export default function Products() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [groupedProducts, setGroupedProducts] = useState<GroupedProducts[]>([]);
  const [loading, setLoading] = useState(true);
  const [arProduct, setArProduct] = useState<{ id: string, name: string } | null>(null);
  const [highlightedCategory, setHighlightedCategory] = useState<string | null>(null);

  // Simple analytics tracker
  const trackCategoryView = (categoryId: string) => {
    console.log(`[Analytics] Product category viewed: ${categoryId}`);
  };

  const getCategoryId = (category: string) => {
    const lower = category.toLowerCase();
    if (lower.includes('refined') || lower.includes('нефтепродукты')) return 'refined';
    if (lower.includes('lpg') || lower.includes('суг')) return 'lpg';
    if (lower.includes('petrochem') || lower.includes('нефтехимия')) return 'petrochem';
    return lower.replace(/\s+/g, '-');
  };

  const IndustrialBackground = () => {
    const { scrollYProgress } = useScroll();
    const y1 = useTransform(scrollYProgress, [0, 1], [0, -400]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, -800]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
    const rotateFast = useTransform(rotate, (v) => v * 1.5);
    const rotateReverse = useTransform(rotate, (v) => v * -0.5);

    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-[0.02]">
        <motion.div style={{ y: y1, rotate }} className="absolute top-[15%] left-[10%] text-primary/20">
          <Settings size={300} />
        </motion.div>
        <motion.div style={{ y: y2, rotate: rotateFast }} className="absolute bottom-[10%] right-[20%] text-primary opacity-20">
          <Cpu size={500} />
        </motion.div>
        <motion.div style={{ y: y1, rotate: rotateReverse }} className="absolute top-[60%] left-[10%] text-white">
          <FlaskConical size={350} />
        </motion.div>
        <motion.div style={{ y: y2 }} className="absolute bottom-[20%] left-[30%] text-primary/10">
          <Box size={250} />
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </div>
    );
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const supabase = await getSupabase();
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });

      if (error || !data || data.length === 0) {
        if (error) console.error('Error fetching products, using fallback:', error);

        // Static Fallback from Translations
        const fallbackGroups: GroupedProducts[] = [
          {
            category: t('products.refined.title'),
            items: [
              {
                id: 'diesel',
                name: i18n.t('products.refined.items.diesel', { lng: 'ru' }),
                name_en: i18n.t('products.refined.items.diesel', { lng: 'en' }),
                description: i18n.t('products.refined.items.diesel_desc', { lng: 'ru' }),
                description_en: i18n.t('products.refined.items.diesel_desc', { lng: 'en' }),
                category: i18n.t('products.refined.title', { lng: 'ru' }),
                category_en: i18n.t('products.refined.title', { lng: 'en' }),
                specs: i18n.t('products.refined.items.diesel_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.refined.items.diesel_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/diesel-fuel.webp',
                created_at: new Date().toISOString()
              },
              {
                id: 'gasoline',
                name: i18n.t('products.refined.items.gasoline', { lng: 'ru' }),
                name_en: i18n.t('products.refined.items.gasoline', { lng: 'en' }),
                description: i18n.t('products.refined.items.gasoline_desc', { lng: 'ru' }),
                description_en: i18n.t('products.refined.items.gasoline_desc', { lng: 'en' }),
                category: i18n.t('products.refined.title', { lng: 'ru' }),
                category_en: i18n.t('products.refined.title', { lng: 'en' }),
                specs: i18n.t('products.refined.items.gasoline_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.refined.items.gasoline_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/tanks.webp',
                created_at: new Date().toISOString()
              },
              {
                id: 'jet',
                name: i18n.t('products.refined.items.jet', { lng: 'ru' }),
                name_en: i18n.t('products.refined.items.jet', { lng: 'en' }),
                description: i18n.t('products.refined.items.jet_desc', { lng: 'ru' }),
                description_en: i18n.t('products.refined.items.jet_desc', { lng: 'en' }),
                category: i18n.t('products.refined.title', { lng: 'ru' }),
                category_en: i18n.t('products.refined.title', { lng: 'en' }),
                specs: i18n.t('products.refined.items.jet_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.refined.items.jet_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/rail.webp',
                created_at: new Date().toISOString()
              }
            ]
          },
          {
            category: t('products.lpg.title'),
            items: [
              {
                id: 'propane',
                name: i18n.t('products.lpg.items.propane', { lng: 'ru' }),
                name_en: i18n.t('products.lpg.items.propane', { lng: 'en' }),
                description: i18n.t('products.lpg.items.propane_desc', { lng: 'ru' }),
                description_en: i18n.t('products.lpg.items.propane_desc', { lng: 'en' }),
                category: i18n.t('products.lpg.title', { lng: 'ru' }),
                category_en: i18n.t('products.lpg.title', { lng: 'en' }),
                specs: i18n.t('products.lpg.items.propane_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.lpg.items.propane_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/tanks.webp',
                created_at: new Date().toISOString()
              },
              {
                id: 'butane',
                name: i18n.t('products.lpg.items.butane', { lng: 'ru' }),
                name_en: i18n.t('products.lpg.items.butane', { lng: 'en' }),
                description: i18n.t('products.lpg.items.butane_desc', { lng: 'ru' }),
                description_en: i18n.t('products.lpg.items.butane_desc', { lng: 'en' }),
                category: i18n.t('products.lpg.title', { lng: 'ru' }),
                category_en: i18n.t('products.lpg.title', { lng: 'en' }),
                specs: i18n.t('products.lpg.items.butane_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.lpg.items.butane_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/tanks.webp',
                created_at: new Date().toISOString()
              },
              {
                id: 'mix',
                name: i18n.t('products.lpg.items.mix', { lng: 'ru' }),
                name_en: i18n.t('products.lpg.items.mix', { lng: 'en' }),
                description: i18n.t('products.lpg.items.mix_desc', { lng: 'ru' }),
                description_en: i18n.t('products.lpg.items.mix_desc', { lng: 'en' }),
                category: i18n.t('products.lpg.title', { lng: 'ru' }),
                category_en: i18n.t('products.lpg.title', { lng: 'en' }),
                specs: i18n.t('products.lpg.items.mix_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.lpg.items.mix_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/tanks.webp',
                created_at: new Date().toISOString()
              }
            ]
          },
          {
            category: t('products.petrochem.title'),
            items: [
              {
                id: 'mtbe',
                name: i18n.t('products.petrochem.items.mtbe', { lng: 'ru' }),
                name_en: i18n.t('products.petrochem.items.mtbe', { lng: 'en' }),
                description: i18n.t('products.petrochem.items.mtbe_desc', { lng: 'ru' }),
                description_en: i18n.t('products.petrochem.items.mtbe_desc', { lng: 'en' }),
                category: i18n.t('products.petrochem.title', { lng: 'ru' }),
                category_en: i18n.t('products.petrochem.title', { lng: 'en' }),
                specs: i18n.t('products.petrochem.items.mtbe_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.petrochem.items.mtbe_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/lab.webp',
                created_at: new Date().toISOString()
              },
              {
                id: 'aromatics',
                name: i18n.t('products.petrochem.items.aromatics', { lng: 'ru' }),
                name_en: i18n.t('products.petrochem.items.aromatics', { lng: 'en' }),
                description: i18n.t('products.petrochem.items.aromatics_desc', { lng: 'ru' }),
                description_en: i18n.t('products.petrochem.items.aromatics_desc', { lng: 'en' }),
                category: i18n.t('products.petrochem.title', { lng: 'ru' }),
                category_en: i18n.t('products.petrochem.title', { lng: 'en' }),
                specs: i18n.t('products.petrochem.items.aromatics_specs', { lng: 'ru', returnObjects: true }) as any,
                specs_en: i18n.t('products.petrochem.items.aromatics_specs', { lng: 'en', returnObjects: true }) as any,
                image_url: '/images/hero/refinery.webp',
                created_at: new Date().toISOString()
              }
            ]
          }
        ];

        setGroupedProducts(fallbackGroups);
        setLoading(false);
        return;
      }
      // Group by category
      const groups: { [key: string]: Product[] } = {};

      data.forEach((item: Product) => {
        // Use English category if current lang is 'en' and it exists, else use standard category (ru)
        const isEn = i18n.language === 'en';
        const categoryKey = isEn && item.category_en ? item.category_en : item.category;

        if (!groups[categoryKey]) {
          groups[categoryKey] = [];
        }
        groups[categoryKey].push(item);
      });

      const groupedArray = Object.keys(groups).map((key) => ({
        category: key,
        items: groups[key],
      }));

      setGroupedProducts(groupedArray);
      setLoading(false);
    }
    fetchData();
  }, [i18n.language]); // Refetch/Regroup when language changes

  useEffect(() => {
    if (!loading && location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
          setHighlightedCategory(id);
          trackCategoryView(id);
          // Remove highlight after animation
          setTimeout(() => setHighlightedCategory(null), 2000);
        }, 100);
      }
    }
  }, [loading, location.hash]);

  if (loading) return <Loading />;

  return (
    <div className='pb-20 relative overflow-hidden bg-background'>
      {/* Ambient Background */}
      <div className='fixed inset-0 z-0 pointer-events-none'>
        <div className='absolute top-[-20%] right-[-10%] w-[70%] h-[70%] bg-primary/5 rounded-full blur-[160px] opacity-40' />
        <div className='absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[140px] opacity-30' />
      </div>

      <IndustrialBackground />

      <SEO title={t('products.title')} description={t('products.subtitle')} url='/products' />

      <div className='container mx-auto px-6 pt-[180px] md:pt-[200px] relative z-10'>
        <h1 className='text-4xl md:text-6xl lg:text-7xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-12'>
          {t('products.title')}
        </h1>
        <p className='text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto font-parker'>
          {t('products.subtitle')}
        </p>

        {groupedProducts.length === 0 ? (
          <div className='text-center text-gray-400 py-20 font-parker'>
            No products available at the moment.
          </div>
        ) : (
          <div className='grid gap-12'>
            {groupedProducts.map((group: GroupedProducts, idx: number) => {
              const categoryId = getCategoryId(group.category);
              return (
                <motion.div
                  key={idx}
                  id={categoryId}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className='glass rounded-3xl p-8 md:p-12 overflow-hidden relative shadow-[0_0_15px_rgba(0,0,0,0.2)] scroll-mt-32'
                  aria-labelledby={`heading-${categoryId}`}
                >
                  <div className='absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none'>
                    <Package className='w-64 h-64' />
                  </div>

                  <motion.h2
                    id={`heading-${categoryId}`}
                    animate={highlightedCategory === categoryId ? {
                      scale: [1, 1.05, 1],
                      color: ['#ffffff', '#39FF14', '#ffffff'],
                    } : {}}
                    transition={{ duration: 0.8 }}
                    className='text-3xl font-actioness font-bold text-white mb-10 border-b border-primary/20 pb-4 inline-block neon-text-md tracking-wide'
                  >
                    {group.category}
                  </motion.h2>

                  <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
                    {group.items.map((item: Product) => {
                      const isEn = i18n.language === 'en';
                      const displayName = isEn && item.name_en ? item.name_en : item.name;
                      const displayDesc = isEn && item.description_en ? item.description_en : item.description;
                      const displaySpecs = isEn && item.specs_en ? item.specs_en : item.specs;

                      return (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          className='group p-8 rounded-[40px] border border-white/5 bg-white/[0.02] backdrop-blur-xl hover:bg-white/5 hover:border-primary/30 transition-all duration-500 relative overflow-hidden flex flex-col h-full'
                        >
                          <div className='absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700' />

                          {/* Scanning Line on Hover */}
                          <motion.div
                            initial={{ top: '-10%' }}
                            whileHover={{ top: '110%' }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-1 bg-primary/20 blur-sm z-30 opacity-0 group-hover:opacity-100 pointer-events-none"
                          />

                          <div className='mb-6 relative z-10'>
                            <div className='flex justify-between items-start mb-6'>
                              <div className='w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-colors'>
                                <Package size={24} />
                              </div>
                              <div className='flex items-center gap-2'>
                                <div className='flex flex-col items-end'>
                                  <div className='text-[8px] font-black text-white/20 uppercase tracking-widest'>PROD_ID: {item.id}</div>
                                  <div className='flex items-center gap-1 text-[6px] font-black text-primary uppercase tracking-widest bg-primary/5 px-2 py-0.5 rounded'>
                                    <ShieldCheck size={8} /> Verified
                                  </div>
                                </div>
                              </div>
                            </div>

                            <h3 className='text-2xl font-bold text-white mb-4 flex items-center gap-3 font-actioness tracking-widest uppercase group-hover:text-primary transition-colors'>
                              {displayName}
                            </h3>
                            <p className='text-gray-400 text-sm whitespace-pre-line font-parker leading-relaxed group-hover:text-gray-200 transition-colors mb-8'>
                              {displayDesc}
                            </p>

                            {/* Technical Specs Table */}
                            {displaySpecs && (
                              <div className='space-y-3 pt-6 border-t border-white/5 mb-8 opacity-60 group-hover:opacity-100 transition-opacity'>
                                <div className='flex items-center gap-2 mb-4'>
                                  <ClipboardList size={14} className='text-primary' />
                                  <span className='text-[10px] font-black uppercase tracking-[0.2em] text-gray-500'>{t('products.common.standard')}</span>
                                </div>
                                <div className='grid grid-cols-2 gap-x-4 gap-y-2'>
                                  {Object.entries(displaySpecs).map(([key, value]) => (
                                    <div key={key} className='flex flex-col'>
                                      <span className='text-[8px] font-black uppercase tracking-widest text-gray-600 mb-1'>
                                        {t(`products.common.${key}`)}
                                      </span>
                                      <span className='text-xs font-mono font-bold text-white uppercase'>{value as string}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          <div className='mt-auto pt-6 flex justify-between items-center relative z-10'>
                            <button
                              onClick={() => setArProduct({ id: item.id, name: displayName })}
                              className='flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:text-white transition-colors group/ar'
                            >
                              <Smartphone size={14} className='group-hover/ar:animate-bounce' /> {t('common.viewInAR') || 'View in AR'}
                            </button>
                            <span className='px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[8px] text-primary font-black uppercase tracking-widest'>
                              {t('products.common.industrialGrade') || 'Industrial Grade'}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <ARPreview
        isOpen={!!arProduct}
        onClose={() => setArProduct(null)}
        productId={arProduct?.id || ''}
        productName={arProduct?.name || ''}
      />
    </div>
  );
}
