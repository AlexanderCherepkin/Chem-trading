import { useLocation } from 'react-router-dom';
import PrefetchLink from '@/shared/ui/common/PrefetchLink';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import clsx from 'clsx';
import Logo from '../branding/Logo';
import MarketTicker from '../specific/MarketTicker';
import FooterTicker from '../specific/FooterTicker';

import { useModal } from '@/shared/providers/ModalContext';

const navItemVariants: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.05, duration: 0.3, ease: 'easeOut' },
  }),
};

export default function Header() {
  const { isModalOpen } = useModal();
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ru' ? 'en' : 'ru');
  };

  const primaryLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/activities', label: t('nav.activities') },
    { path: '/products', label: t('nav.products') },
    { path: '/geography', label: t('nav.geography') },
    { path: '/news', label: t('nav.news') },
  ];

  const utilityLinks = [
    { path: '/archive', label: t('nav.archive') },
    { path: '/knowledge', label: t('nav.knowledge') },
    { path: '/contact', label: t('nav.contact') },
  ];

  const allLinks = [...primaryLinks, ...utilityLinks];

  const prefetchMap: Record<string, () => Promise<any>> = {
    '/': () => import('@/pages/Home'),
    '/about': () => import('@/pages/About'),
    '/activities': () => import('@/pages/Activities'),
    '/products': () => import('@/pages/Products'),
    '/geography': () => import('@/pages/Geography'),
    '/news': () => import('@/pages/News'),
    '/archive': () => import('@/pages/DealsArchive'),
    '/knowledge': () => import('@/pages/KnowledgeBase'),
    '/contact': () => import('@/pages/Contact'),
  };

  return (
    <AnimatePresence>
      {!isModalOpen && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "circOut" }}
          className='fixed top-0 w-full z-50'
        >
          {/* Background Layer */}
          <div
            className={clsx(
              'absolute top-0 left-0 w-full transition-all duration-700 -z-10',
              isScrolled
                ? 'backdrop-blur-xl bg-black/80 shadow-2xl h-full border-b border-white/10'
                : 'bg-black/20 h-full backdrop-blur-[2px]'
            )}
          />

          {/* Tickers — hidden on mobile, visible on md+ */}
          <div className="hidden md:block bg-black/60 backdrop-blur-xl relative z-50">
            <MarketTicker />
            <FooterTicker />
          </div>

          <div className={clsx('container mx-auto px-4 md:px-6 relative transition-all duration-500', isScrolled ? 'py-1' : 'py-2')}>
            {/* Row 1: Logo & Utility */}
            <div className='flex items-center justify-between h-12 md:h-14'>
              <PrefetchLink to='/' onPrefetch={prefetchMap['/']} className='group hover:scale-105 transition-transform duration-300 relative z-20'>
                <Logo className={clsx(
                  'transition-all duration-500',
                  isScrolled
                    ? 'w-12 h-12 md:w-20 md:h-20'
                    : 'w-16 h-16 md:w-32 md:h-32'
                )} />
              </PrefetchLink>

              {/* Desktop Utility */}
              <div className='hidden xl:flex items-center gap-8'>
                {utilityLinks.map((link) => (
                  <PrefetchLink
                    key={link.path}
                    to={link.path}
                    onPrefetch={prefetchMap[link.path]}
                    className={clsx(
                      'text-xs font-actioness tracking-[0.1em] uppercase transition-all hover:text-primary relative group',
                      location.pathname === link.path ? 'text-primary' : 'text-white'
                    )}
                  >
                    {link.label}
                    <span className={clsx(
                      'absolute -bottom-1 left-0 h-px bg-primary transition-all duration-300',
                      location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                    )} />
                  </PrefetchLink>
                ))}
                <div className='w-px h-3 bg-white/10 mx-1' />
                <button
                  onClick={toggleLanguage}
                  className='flex items-center gap-2 text-xs font-actioness tracking-widest text-white hover:text-primary transition-colors uppercase'
                >
                  <Globe className='w-3 h-3' />
                  {i18n.language.toUpperCase()}
                </button>
              </div>

              {/* Mobile Menu Button — with smooth icon transition */}
              <button
                className='xl:hidden text-white w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white/10 transition-all duration-300 active:scale-90'
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label='Toggle menu'
              >
                <motion.div
                  animate={{ rotate: isMenuOpen ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.div>
              </button>
            </div>

            {/* Row 2: Primary Nav (Desktop Only) */}
            <nav className={clsx(
              'hidden xl:flex items-center justify-center gap-8 font-actioness tracking-wider transition-all duration-500 overflow-hidden',
              isScrolled ? 'h-8 border-t border-white/5 mt-0.5' : 'h-10 mt-1'
            )}>
              {primaryLinks.map((link) => (
                <PrefetchLink
                  key={link.path}
                  to={link.path}
                  onPrefetch={prefetchMap[link.path]}
                  className={clsx(
                    'text-xl font-medium transition-all hover:text-primary relative group py-1',
                    location.pathname === link.path ? 'text-primary' : 'text-white',
                  )}
                >
                  {link.label}
                  <div className={clsx(
                    'absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-primary rounded-full transition-all duration-300 blur-[1px]',
                    location.pathname === link.path ? 'w-8' : 'w-0 group-hover:w-6'
                  )} />
                </PrefetchLink>
              ))}
            </nav>
          </div>

          {/* Mobile Nav — Full-screen overlay with stagger effect */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: '100vh' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                className='xl:hidden fixed inset-0 top-[60px] bg-background/98 backdrop-blur-2xl overflow-y-auto z-50'
              >
                <nav className='flex flex-col px-6 py-8 gap-1'>
                  {allLinks.map((link, i) => (
                    <motion.div
                      key={link.path}
                      custom={i}
                      initial="hidden"
                      animate="visible"
                      variants={navItemVariants}
                    >
                      <PrefetchLink
                        to={link.path}
                        onPrefetch={prefetchMap[link.path]}
                        className={clsx(
                          'text-2xl font-actioness tracking-wide transition-colors block w-full py-3 border-b border-white/5',
                          location.pathname === link.path ? 'text-primary' : 'text-gray-300 active:text-white'
                        )}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {link.label}
                      </PrefetchLink>
                    </motion.div>
                  ))}
                  <motion.div
                    custom={allLinks.length}
                    initial="hidden"
                    animate="visible"
                    variants={navItemVariants}
                    className='pt-4'
                  >
                    <button
                      onClick={() => {
                        toggleLanguage();
                        setIsMenuOpen(false);
                      }}
                      className='flex items-center gap-3 text-xl font-actioness tracking-wide text-gray-300 active:text-white py-3'
                    >
                      <Globe className='w-5 h-5' />
                      {i18n.language === 'ru' ? 'English' : 'Русский'}
                    </button>
                  </motion.div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
