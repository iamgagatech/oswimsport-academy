import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiPhone, FiMessageCircle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { academyInfo } from '../../data/academyInfo';
import { navigationData } from '../../data/navigationData';
import { cn } from '../../utils/cn';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
            : 'bg-transparent py-4 md:py-5'
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-cyan to-ocean flex items-center justify-center">
                <span className="text-white font-outfit font-bold text-lg md:text-xl">O</span>
              </div>
              <div className="hidden sm:block">
                <span
                  className={cn(
                    'font-outfit font-bold text-lg md:text-xl transition-colors',
                    isScrolled ? 'text-ocean' : 'text-white'
                  )}
                >
                  Oswimsport
                </span>
                <span
                  className={cn(
                    'font-outfit font-medium text-lg md:text-xl transition-colors ml-1',
                    isScrolled ? 'text-cyan' : 'text-cyan-light'
                  )}
                >
                  Academy
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navigationData.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'font-outfit font-medium transition-colors relative py-1',
                    isScrolled
                      ? isActive(item.href)
                        ? 'text-cyan'
                        : 'text-charcoal hover:text-cyan'
                      : isActive(item.href)
                      ? 'text-cyan-light'
                      : 'text-white/90 hover:text-white',
                    isActive(item.href) &&
                      'after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-cyan after:rounded-full'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/schedule">
                <Button variant={isScrolled ? 'primary' : 'amber'} size="md">
                  Book a Session
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'lg:hidden p-2 rounded-lg transition-colors',
                isScrolled
                  ? 'text-ocean hover:bg-ocean/10'
                  : 'text-white hover:bg-white/10'
              )}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <FiX className="w-6 h-6" />
              ) : (
                <FiMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-ocean-dark/95 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-ocean-dark p-6 pt-20 overflow-y-auto"
            >
              {/* Navigation Links */}
              <nav className="space-y-1">
                {navigationData.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                  >
                    <Link
                      to={item.href}
                      className={cn(
                        'block py-3 px-4 rounded-lg font-outfit font-medium text-lg transition-colors',
                        isActive(item.href)
                          ? 'bg-cyan/20 text-cyan-light'
                          : 'text-white hover:bg-white/10'
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 pt-8 border-t border-white/20 space-y-4"
              >
                <a
                  href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-3 text-white py-2"
                >
                  <FiPhone className="w-5 h-5 text-cyan-light" />
                  <span>{academyInfo.phone}</span>
                </a>
                <a
                  href={academyInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-white py-2"
                >
                  <FiMessageCircle className="w-5 h-5 text-green-400" />
                  <span>WhatsApp</span>
                </a>
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-8"
              >
                <Link to="/schedule" className="block">
                  <Button variant="amber" size="lg" className="w-full">
                    Book a Session
                  </Button>
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
