import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import clsx from 'clsx';
import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/shared/providers/AuthContext';
import SkeletonLoader from '@/shared/ui/common/SkeletonLoader';
import ChunkErrorBoundary from '@/shared/ui/common/ChunkErrorBoundary';

const SupplyChainAnimation = lazy(() => import('@/shared/ui/specific/SupplyChainAnimation'));
const GeographyMap = lazy(() => import('@/shared/ui/specific/GeographyMap'));
const GlobalRegions = lazy(() => import('@/shared/ui/specific/GlobalRegions'));
const ProductHighlight = lazy(() => import('@/shared/ui/specific/ProductHighlight'));
const NewsHighlight = lazy(() => import('@/shared/ui/specific/NewsHighlight'));
const TrustMarquee = lazy(() => import('@/shared/ui/specific/TrustMarquee'));
const TradingDashboard = lazy(() => import('@/shared/ui/specific/TradingDashboard'));
const ContactForm = lazy(() => import('@/shared/ui/specific/ContactForm'));
import MobileLazySection from '@/shared/ui/specific/MobileLazySection';
import LazyScrollSection from '@/shared/ui/common/LazyScrollSection';

import SEO from '@/components/seo/SEO';

const bgImages = [
  '/images/hero/logistics.webp',
  '/images/hero/ship_day.webp',
  '/images/hero/rail.webp',
  '/images/hero/rail_day.webp',
  '/images/hero/tanks.webp',
  '/images/hero/control_room.webp',
  '/images/hero/lab_bright.webp',
  '/images/hero/globe.webp',
];

export default function Home() {
  const { t } = useTranslation();
  const { user, loading } = useAuth();

  // Predict if user is logged in using localStorage to prevent showing a Skeleton 
  // (and causing CLS) to guest users who will never see the welcome badge.
  const [likelyAuthenticated] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return Object.keys(localStorage).some((k) => k.startsWith('sb-') && k.endsWith('-auth-token'));
    } catch {
      return false;
    }
  });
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
        {/* Background Slider — only render current, previous, and next slides */}
        <div className='absolute inset-0 z-0'>
          {bgImages.map((src, index) => {
            const isActive = index === currentImageIndex;
            const isPrev = index === (currentImageIndex - 1 + bgImages.length) % bgImages.length;
            const isNext = index === (currentImageIndex + 1) % bgImages.length;
            // Only mount current, previous and next slides to prevent loading all 8 images
            if (!isActive && !isPrev && !isNext) return null;
            return (
              <div
                key={src}
                className={clsx(
                  'absolute inset-0 w-full h-full transition-opacity duration-[1500ms] ease-in-out',
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                )}
              >
                <img
                  src={src}
                  srcSet={`${src.replace('.webp', '-600w.webp')} 600w, ${src.replace('.webp', '-800w.webp')} 800w, ${src} 1024w`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
                  alt='Hero Background'
                  className='w-full h-full object-cover block will-change-[transform,opacity]'
                  style={{
                    transform: isActive ? 'scale(1.25) translateZ(0)' : 'scale(1.1) translateZ(0)',
                    transition: isActive ? 'transform 7s linear' : 'transform 0s linear 1.5s',
                    backfaceVisibility: 'hidden',
                  }}
                  fetchPriority={isActive ? 'high' : 'low'}
                  decoding={isActive ? 'sync' : 'async'}
                  loading={isActive ? 'eager' : 'lazy'}
                />
              </div>
            );
          })}
          {/* Overlay for text readability */}
          <div className='absolute inset-0 bg-background/20 bg-gradient-to-t from-background via-background/40 to-transparent' />
          <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent opacity-50' />
        </div>

        <div className='relative z-10 max-w-6xl w-full text-center'>
          <div className='animate-fade-in-up'>
            {loading && likelyAuthenticated ? (
              <div className='inline-block mb-4 md:mb-6 w-48 h-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md animate-pulse' />
            ) : user ? (
              <div className='animate-zoom-in inline-block mb-4 md:mb-6 px-3 md:px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-md'>
                <span className='text-[10px] md:text-xs font-bold text-primary uppercase tracking-widest'>
                  {t('common.welcomeBack')}, {user.user_metadata?.full_name || user.email}
                </span>
              </div>
            ) : null}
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
          </div>
        </div>
      </section>

      {/* Featured Content & Marquee */}
      <LazyScrollSection minHeight="400px">
        <ChunkErrorBoundary componentName="ProductHighlight" fallback={<SkeletonLoader height="400px" className="my-12" />}>
          <Suspense fallback={<SkeletonLoader height="400px" className="my-12" />}>
            <ProductHighlight />
          </Suspense>
        </ChunkErrorBoundary>
      </LazyScrollSection>

      <LazyScrollSection minHeight="150px">
        <ChunkErrorBoundary componentName="TrustMarquee" fallback={<SkeletonLoader height="150px" className="my-12" />}>
          <Suspense fallback={<SkeletonLoader height="150px" className="my-12" />}>
            <TrustMarquee />
          </Suspense>
        </ChunkErrorBoundary>
      </LazyScrollSection>

      <LazyScrollSection minHeight="800px">
        <ChunkErrorBoundary componentName="TradingDashboard" fallback={<SkeletonLoader height="800px" className="my-12" />}>
          <Suspense fallback={<SkeletonLoader height="800px" className="my-12" />}>
            <TradingDashboard />
          </Suspense>
        </ChunkErrorBoundary>
      </LazyScrollSection>

      {/* Animation Section */}
      <section className='w-full bg-surface/30 border-t border-white/5'>
        <div className='container mx-auto pt-12 md:pt-24 pb-8 md:pb-12'>
          <div className='mb-8 md:mb-16 text-center max-w-3xl mx-auto px-4'>
            <h2 className='text-2xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 font-actioness text-white'>{t('hero.chain_title')}</h2>
            <p className='text-gray-400 text-sm md:text-lg font-parker'>{t('hero.chain_subtitle')}</p>
          </div>
          <MobileLazySection label="Supply Chain Animation" skeletonHeight="300px">
            <LazyScrollSection minHeight="300px">
              <ChunkErrorBoundary componentName="SupplyChainAnimation" fallback={<SkeletonLoader height="300px" />}>
                <Suspense fallback={<SkeletonLoader height="300px" />}>
                  <SupplyChainAnimation />
                </Suspense>
              </ChunkErrorBoundary>
            </LazyScrollSection>
          </MobileLazySection>
        </div>
      </section>

      {/* News & Updates */}
      <LazyScrollSection minHeight="500px">
        <ChunkErrorBoundary componentName="NewsHighlight" fallback={<SkeletonLoader height="500px" className="my-12" />}>
          <Suspense fallback={<SkeletonLoader height="500px" className="my-12" />}>
            <NewsHighlight />
          </Suspense>
        </ChunkErrorBoundary>
      </LazyScrollSection>

      {/* Map Stats Section */}
      <section className='pt-4 md:pt-8 pb-12 md:pb-24 px-4 md:px-6 relative overflow-hidden bg-background'>
        <div className='container mx-auto'>
          <div className='mb-10 md:mb-20 text-center max-w-3xl mx-auto'>
            <h2 className='text-2xl md:text-4xl lg:text-6xl font-bold mb-4 md:mb-6 text-white font-actioness uppercase tracking-tight'>
              {t('dashboard.infrastructure_title')}
            </h2>
            <p className='text-gray-400 text-base md:text-xl leading-relaxed font-parker'>
              {t('dashboard.infrastructure_subtitle')}
            </p>
          </div>

          <MobileLazySection label="Geography Map" skeletonHeight="400px">
            <LazyScrollSection minHeight="400px">
              <ChunkErrorBoundary componentName="GeographyMap" fallback={<SkeletonLoader height="400px" />}>
                <Suspense fallback={<SkeletonLoader height="400px" />}>
                  <GeographyMap />
                </Suspense>
              </ChunkErrorBoundary>
            </LazyScrollSection>
          </MobileLazySection>

          <LazyScrollSection minHeight="200px">
            <ChunkErrorBoundary componentName="GlobalRegions" fallback={<SkeletonLoader height="200px" className="mt-8" />}>
              <Suspense fallback={<SkeletonLoader height="200px" className="mt-8" />}>
                <GlobalRegions />
              </Suspense>
            </ChunkErrorBoundary>
          </LazyScrollSection>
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
          <LazyScrollSection minHeight="500px">
            <ChunkErrorBoundary componentName="ContactForm" fallback={<SkeletonLoader height="500px" />}>
              <Suspense fallback={<SkeletonLoader height="500px" />}>
                <ContactForm />
              </Suspense>
            </ChunkErrorBoundary>
          </LazyScrollSection>
        </div>
      </section>
    </div>
  );
}
