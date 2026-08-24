import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { hotelConfig } from '@/config/hotel';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '@/context/LanguageContext';

import { Logo } from './Logo';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Rooms & Rates', path: '/rooms' },
  { name: 'Dining', path: '/dining' },
  { name: 'Services', path: '/services' },
  { name: 'Events', path: '/events' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';
  const headerBg = isScrolled || !isHome ? 'bg-white shadow-sm' : 'bg-transparent';
  const textColor = isScrolled || !isHome ? 'text-charcoal-900' : 'text-white';

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'sw' : 'en');
  };

  return (
    <header className={cn('fixed top-0 left-0 right-0 z-50 transition-all duration-300', headerBg)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center gap-3">
              <Logo textColor={textColor} />
            </Link>
          </div>
          
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  'text-sm uppercase tracking-wider font-medium hover:text-gold-500 transition-colors',
                  textColor,
                  location.pathname === link.path && 'text-gold-500'
                )}
              >
                {t(link.name)}
              </Link>
            ))}
            
            <button 
              onClick={toggleLanguage}
              className={cn("flex items-center gap-1.5 text-sm font-medium uppercase hover:text-gold-500 transition-colors", textColor)}
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'SW' : 'EN'}</span>
            </button>

            <Button asChild variant={isScrolled || !isHome ? 'default' : 'outline'} className={cn(!isScrolled && isHome && "border-white text-white hover:bg-white hover:text-charcoal-900")}>
              <Link to="/booking">{t('Book Your Stay')}</Link>
            </Button>
          </nav>

          <div className="lg:hidden flex items-center gap-4">
            <button 
              onClick={toggleLanguage}
              className={cn("flex items-center gap-1 text-sm font-medium uppercase", textColor)}
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'SW' : 'EN'}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={cn("p-2", textColor)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="fixed inset-0 z-50 bg-ivory flex flex-col"
          >
            <div className="flex justify-between items-center p-6 border-b border-charcoal-900/10">
              <Logo textColor="text-charcoal-900" className="scale-90 origin-left" />
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-charcoal-900">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-8 px-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-xl font-display font-medium text-charcoal-900 uppercase tracking-widest"
                >
                  {t(link.name)}
                </Link>
              ))}
              <div className="mt-8 pt-8 border-t border-charcoal-900/10 flex flex-col gap-4">
                <Button asChild size="lg" className="w-full">
                  <Link to="/booking">{t('Book Your Stay')}</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="w-full">
                  <a href={`https://wa.me/${hotelConfig.contact.whatsapp}`} target="_blank" rel="noreferrer">
                    {t('WhatsApp Us')}
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
