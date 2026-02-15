import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import Logo from '../branding/Logo';
import MarketTicker from '../specific/MarketTicker';
import FooterTicker from '../specific/FooterTicker';

import { useModal } from '@/shared/providers/ModalContext';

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
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
          {/* Background Layer (Modern Cinematic Glassmorphism) */}
          <div
            className={clsx(
              'absolute top-0 left-0 w-full transition-all duration-700 -z-10',
              isScrolled
                ? 'backdrop-blur-xl bg-black/80 shadow-2xl h-full border-b border-white/10'
                : 'bg-black/20 h-full backdrop-blur-[2px]'
            )}
          />

          {/* Unified Ticker Block */}
          <div className="bg-black/60 backdrop-blur-xl relative z-50">
            {/* Row 0: Market Ticker */}
            <MarketTicker />

            {/* Row 0.5: Price Ticker */}
            <FooterTicker />
          </div>

          <div className={clsx('container mx-auto px-6 relative transition-all duration-500', isScrolled ? 'py-1' : 'py-2')}>
            {/* Row 1: Logo & Utility */}
            <div className='flex items-center justify-between h-14'>
              <Link to='/' className='group hover:scale-105 transition-transform duration-300 relative z-20'>
                <Logo className={clsx('transition-all duration-500', isScrolled ? 'w-20 h-20' : 'w-32 h-32')} />
              </Link>

              {/* Desktop Utility */}
              <div className='hidden xl:flex items-center gap-8'>
                {utilityLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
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
                  </Link>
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

              {/* Mobile Menu Button */}
              <button
                className='xl:hidden text-white w-8 h-8 flex items-center justify-center -mr-2 transition-transform hover:scale-110'
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label='Toggle menu'
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

            {/* Row 2: Primary Nav (Desktop Only) */}
            <nav className={clsx(
              'hidden xl:flex items-center justify-center gap-8 font-actioness tracking-wider transition-all duration-500 overflow-hidden',
              isScrolled ? 'h-8 border-t border-white/5 mt-0.5' : 'h-10 mt-1'
            )}>
              {primaryLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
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
                </Link>
              ))}
            </nav>


          </div>

          {/* Mobile Nav */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className='xl:hidden bg-background/95 backdrop-blur-2xl border-b border-white/5 overflow-hidden'
              >
                <nav className='flex flex-col p-6 gap-3'>
                  {[...primaryLinks, ...utilityLinks].map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={clsx(
                        'text-xl font-actioness tracking-wide transition-colors block w-full py-1.5',
                        location.pathname === link.path ? 'text-primary' : 'text-gray-300'
                      )}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className='h-px bg-white/5 my-2' />
                  <button
                    onClick={() => {
                      toggleLanguage();
                      setIsMenuOpen(false);
                    }}
                    className='flex items-center gap-3 text-xl font-actioness tracking-wide text-gray-300 hover:text-white'
                  >
                    <Globe className='w-5 h-5' />
                    {i18n.language.toUpperCase()}
                  </button>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
