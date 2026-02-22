import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SupplyChainAnimation from '@/shared/ui/specific/SupplyChainAnimation';
import { Link } from 'react-router-dom';
import GeographyMap from '@/shared/ui/specific/GeographyMap';
import GlobalRegions from '@/shared/ui/specific/GlobalRegions';
import ProductHighlight from '@/shared/ui/specific/ProductHighlight';
import NewsHighlight from '@/shared/ui/specific/NewsHighlight';
import TrustMarquee from '@/shared/ui/specific/TrustMarquee';
import TradingDashboard from '@/shared/ui/specific/TradingDashboard';
import { useAuth } from '@/shared/providers/AuthContext';
import ContactForm from '@/shared/ui/specific/ContactForm';
import MobileLazySection from '@/shared/ui/specific/MobileLazySection';

import SEO from '@/components/seo/SEO';

const bgImages = [
  '/images/hero/logistics.png',
  '/images/hero/ship_day.png',
  '/images/hero/rail.png',
  '/images/hero/rail_day.png',
  '/images/hero/tanks.png',
  '/images/hero/control_room.png',
  '/images/hero/lab_bright.png',
  '/images/hero/globe.png',
];

export default function Home() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % bgImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className='flex flex-col w-full'>
      <SEO title={t('hero.title')} description={t('hero.subtitle')} url='/' />

      {/* Hero Section */}
      <section className='relative h-[70vh] md:h-[90vh] flex items-center justify-center px-4 md:px-6 overflow-hidden'>
        {/* Background Slider */}
        <div className='absolute inset-0 z-0'>
          <AnimatePresence mode='popLayout'>
            <motion.img
              key={currentImageIndex}
              src={bgImages[currentImageIndex]}
              alt='Hero Background'
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1.25 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.5, ease: 'easeInOut' },
                scale: { duration: 7, ease: 'linear' },
              }}
              className='absolute inset-0 w-full h-full object-cover'
            />
          </AnimatePresence>
          {/* Overlay for text readability */}
          <div className='absolute inset-0 bg-background/20 bg-gradient-to-t from-background via-background/40 to-transparent' />
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50' />
        </div>

        <div className='relative z-10 max-w-6xl w-full text-center'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {user && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className='inline-block mb-4 md:mb-6 px-3 md:px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md'
              >
                <span className='text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest'>
                  {t('common.welcomeBack')}, {user.user_metadata?.full_name || user.email}
                </span>
              </motion.div>
            )}
            <h1 className='text-4xl md:text-5xl lg:text-8xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-6 md:mb-12'>
              {t('hero.title')}
            </h1>
            <p className='text-base md:text-xl lg:text-2xl text-gray-400 mb-8 md:mb-10 max-w-2xl mx-auto leading-relaxed font-parker font-medium'>
              {t('hero.subtitle')}
            </p>

            <div className='flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6'>
              <Link
                to='/contact'
                className='w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 bg-primary text-background font-black uppercase tracking-widest text-sm rounded-full hover:bg-white transition-all flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(57,255,20,0.3)] hover:shadow-primary/50 active:scale-95'
              >
                {t('hero.cta')}
                <ArrowRight className='w-5 h-5' />
              </Link>
              <Link
                to='/about'
                className='w-full sm:w-auto px-8 py-4 md:px-10 md:py-5 glass-heavy text-white font-bold uppercase tracking-widest text-sm rounded-full hover:bg-white/10 transition-all border border-white/20 text-center active:scale-95'
              >
                {t('common.readMore')}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Content & Marquee */}
      <ProductHighlight />
      <TrustMarquee />
      <TradingDashboard />

      {/* Animation Section */}
      <section className='w-full bg-surface/30 border-t border-white/5'>
        <div className='container mx-auto pt-12 md:pt-24 pb-8 md:pb-12'>
          <div className='mb-8 md:mb-16 text-center max-w-3xl mx-auto px-4'>
            <h2 className='text-2xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 font-actioness text-white'>{t('hero.chain_title')}</h2>
            <p className='text-gray-400 text-sm md:text-lg font-parker'>{t('hero.chain_subtitle')}</p>
          </div>
          <MobileLazySection label="Supply Chain Animation" skeletonHeight="300px">
            <SupplyChainAnimation />
          </MobileLazySection>
        </div>
      </section>

      {/* News & Updates */}
      <NewsHighlight />

      {/* Map Stats Section */}
      <section className='pt-4 md:pt-8 pb-12 md:pb-24 px-4 md:px-6 relative overflow-hidden bg-background'>
        <div className='container mx-auto'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='mb-10 md:mb-20 text-center max-w-3xl mx-auto'
          >
            <h2 className='text-2xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-white font-actioness uppercase tracking-tight'>
              {t('dashboard.infrastructure_title')}
            </h2>
            <p className='text-gray-400 text-base md:text-xl leading-relaxed font-parker'>
              {t('dashboard.infrastructure_subtitle')}
            </p>
          </motion.div>

          <MobileLazySection label="Geography Map" skeletonHeight="400px">
            <GeographyMap />
          </MobileLazySection>
          <GlobalRegions />
        </div>
      </section>

      {/* Contact Form Section */}
      <section id='contact-form' className='pb-12 md:pb-24 px-4 md:px-6 bg-background relative z-10 scroll-mt-40'>
        <div className='container mx-auto max-w-6xl'>
          <div className='mb-8 md:mb-16 text-center max-w-3xl mx-auto'>
            <h2 className='text-2xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-white font-actioness uppercase tracking-tight'>
              {t('contact.getInTouch')}
            </h2>
            <p className='text-gray-400 text-base md:text-xl leading-relaxed font-parker'>
              {t('archive.scale_desc')}
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
