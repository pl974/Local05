import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { NAV_ITEMS } from '../../utils/constants';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3"
            >
              <div className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                isScrolled
                  ? 'bg-primary-600'
                  : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <Icon name="cube" size={24} className={isScrolled ? 'text-white' : 'text-primary-600'} />
              </div>
              <span className={`text-xl font-display font-bold transition-colors ${
                isScrolled ? 'text-gray-900' : 'text-gray-900'
              }`}>
                Le Local 05
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="hidden lg:flex items-center gap-8"
            >
              {NAV_ITEMS.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative font-medium transition-colors hover:text-primary-600 ${
                    isScrolled ? 'text-gray-600' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                  <motion.div
                    className="absolute -bottom-1 left-0 h-0.5 bg-primary-600"
                    initial={{ width: 0 }}
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.button>
              ))}
            </motion.div>

            {/* CTA Button & Mobile Menu */}
            <div className="flex items-center gap-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="hidden sm:block"
              >
                <Button
                  variant={isScrolled ? 'primary' : 'secondary'}
                  onClick={() => scrollToSection('#contact')}
                >
                  Nous contacter
                </Button>
              </motion.div>

              {/* Mobile Menu Button */}
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  isScrolled
                    ? 'bg-gray-100 text-gray-600'
                    : 'bg-white/20 backdrop-blur-sm text-gray-700'
                }`}
              >
                <Icon
                  name={isMobileMenuOpen ? 'x' : 'menu'}
                  size={20}
                />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 20, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[90vw] bg-white shadow-2xl"
            >
              <div className="p-6">
                {/* Mobile Header */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 rounded-2xl flex items-center justify-center">
                      <Icon name="cube" size={24} className="text-white" />
                    </div>
                    <span className="text-xl font-display font-bold text-gray-900">
                      Le Local 05
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-8 h-8 flex items-center justify-center text-gray-500"
                  >
                    <Icon name="x" size={20} />
                  </button>
                </div>

                {/* Mobile Navigation */}
                <nav className="space-y-2 mb-8">
                  {NAV_ITEMS.map((item, index) => (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      onClick={() => scrollToSection(item.href)}
                      className="w-full text-left px-4 py-3 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-xl transition-all"
                    >
                      {item.label}
                    </motion.button>
                  ))}
                </nav>

                {/* Mobile CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                >
                  <Button
                    className="w-full"
                    onClick={() => scrollToSection('#contact')}
                  >
                    Nous contacter
                  </Button>
                </motion.div>

                {/* Mobile Footer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.8 }}
                  className="mt-8 pt-8 border-t border-gray-200 text-center"
                >
                  <p className="text-sm text-gray-500 mb-4">
                    Tiers-lieu innovant au cœur du Buëch
                  </p>
                  <div className="flex justify-center gap-4">
                    <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-600 transition-colors">
                      <Icon name="facebook" size={16} />
                    </a>
                    <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-600 transition-colors">
                      <Icon name="instagram" size={16} />
                    </a>
                    <a href="#" className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500 hover:text-primary-600 transition-colors">
                      <Icon name="linkedin" size={16} />
                    </a>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer for fixed navigation */}
      <div className="h-20" />
    </>
  );
};