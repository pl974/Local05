import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { FOOTER_LINKS, SOCIAL_LINKS, CONTACT_INFO } from '../../utils/constants';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-primary-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-creative-500 rounded-full blur-3xl" />
      </div>

      <div className="relative">
        {/* Main Footer Content */}
        <div className="container-custom py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary-600 rounded-2xl flex items-center justify-center">
                  <Icon name="cube" size={28} className="text-white" />
                </div>
                <span className="text-2xl font-display font-bold">Le Local 05</span>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed">
                Tiers-lieu innovant au cœur du Buëch, nous démocratisons l'accès aux nouvelles technologies
                et favorisons la collaboration en milieu rural.
              </p>

              <div className="flex gap-3">
                {SOCIAL_LINKS.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary-600 transition-all"
                  >
                    <Icon name={social.icon as any} size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Services Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-display font-bold mb-6">Services</h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.services.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link.name}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Information Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-display font-bold mb-6">Informations</h3>
              <ul className="space-y-3">
                {FOOTER_LINKS.info.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-300 hover:text-white transition-colors"
                    >
                      {link.name}
                    </button>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-lg font-display font-bold mb-6">Contact</h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Icon name="map-pin" size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-300 text-sm">
                    <div>{CONTACT_INFO.address.name}</div>
                    <div>{CONTACT_INFO.address.street}</div>
                    <div>{CONTACT_INFO.address.city}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Icon name="phone" size={18} className="text-primary-400 flex-shrink-0" />
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {CONTACT_INFO.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Icon name="mail" size={18} className="text-primary-400 flex-shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <Icon name="clock" size={18} className="text-primary-400 mt-1 flex-shrink-0" />
                  <div className="text-gray-300 text-sm">
                    <div>{CONTACT_INFO.hours.weekdays}</div>
                    <div className="text-creative-400">{CONTACT_INFO.hours.members}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="border-t border-gray-800"
        >
          <div className="container-custom py-12">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl font-display font-bold mb-4">
                Restez informé de nos actualités
              </h3>
              <p className="text-gray-300 mb-8">
                Recevez notre newsletter mensuelle avec les dernières nouvelles, événements et opportunités du Local 05.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                />
                <Button>
                  S'abonner
                  <Icon name="arrow-right" size={16} />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800">
          <div className="container-custom py-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.9 }}
                viewport={{ once: true }}
                className="text-gray-400 text-sm"
              >
                © {currentYear} Le Local 05. Tous droits réservés.
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 1 }}
                viewport={{ once: true }}
                className="flex items-center gap-6 text-sm"
              >
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Mentions légales
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Politique de confidentialité
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  CGV
                </a>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Partners Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 bg-gray-950"
        >
          <div className="container-custom py-8">
            <div className="text-center">
              <h4 className="text-lg font-display font-bold mb-6">Nos Partenaires</h4>
              <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
                {FOOTER_LINKS.partners.map((partner, index) => (
                  <motion.a
                    key={partner.name}
                    href={partner.href}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="text-sm hover:text-white transition-all"
                  >
                    {partner.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-600 hover:bg-primary-700 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all z-40 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <Icon name="arrow-up" size={20} className="transform group-hover:-translate-y-0.5 transition-transform" />
      </motion.button>
    </footer>
  );
};