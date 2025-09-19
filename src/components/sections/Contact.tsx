import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { CONTACT_INFO } from '../../utils/constants';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import type { ContactForm } from '../../types';

export const Contact: React.FC = () => {
  const { elementRef, isIntersecting } = useIntersectionObserver();
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as any).toString(),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactCards = [
    {
      icon: 'map-pin',
      title: 'Adresse',
      content: (
        <div>
          <div className="font-medium">{CONTACT_INFO.address.name}</div>
          <div>{CONTACT_INFO.address.street}</div>
          <div>{CONTACT_INFO.address.city}</div>
        </div>
      )
    },
    {
      icon: 'phone',
      title: 'Téléphone',
      content: (
        <a
          href={`tel:${CONTACT_INFO.phone}`}
          className="text-primary-600 hover:text-primary-700 transition-colors"
        >
          {CONTACT_INFO.phone}
        </a>
      )
    },
    {
      icon: 'mail',
      title: 'Email',
      content: (
        <a
          href={`mailto:${CONTACT_INFO.email}`}
          className="text-primary-600 hover:text-primary-700 transition-colors"
        >
          {CONTACT_INFO.email}
        </a>
      )
    },
    {
      icon: 'clock',
      title: 'Horaires',
      content: (
        <div>
          <div>{CONTACT_INFO.hours.weekdays}</div>
          <div className="text-sm text-creative-600">{CONTACT_INFO.hours.members}</div>
        </div>
      )
    }
  ];

  return (
    <section
      id="contact"
      ref={elementRef}
      className="section-padding bg-white"
    >
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isIntersecting ? 1 : 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
              Contact
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Prêt à nous rejoindre ?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contactez-nous pour découvrir le Local 05 ou réserver un service
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: isIntersecting ? 1 : 0, x: isIntersecting ? 0 : -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-8">
                Informations de contact
              </h3>

              <div className="space-y-6">
                {contactCards.map((card, index) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 20 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon name={card.icon as any} size={20} className="text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{card.title}</h4>
                      <div className="text-gray-600">{card.content}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map Placeholder */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: isIntersecting ? 1 : 0, scale: isIntersecting ? 1 : 0.95 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-8 bg-gray-200 rounded-2xl h-64 flex items-center justify-center"
              >
                <div className="text-center text-gray-500">
                  <Icon name="map-pin" size={48} className="mx-auto mb-2" />
                  <div className="font-medium">Carte interactive</div>
                  <div className="text-sm">Localisation du tiers-lieu</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: isIntersecting ? 1 : 0, x: isIntersecting ? 0 : 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="bg-gray-50 rounded-3xl p-8">
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-6">
                  Envoyez-nous un message
                </h3>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 bg-creative-100 text-creative-800 rounded-xl flex items-center gap-3"
                  >
                    <Icon name="check" size={20} />
                    <span>Message envoyé avec succès ! Nous vous recontacterons bientôt.</span>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 bg-red-100 text-red-800 rounded-xl flex items-center gap-3"
                  >
                    <Icon name="x" size={20} />
                    <span>Erreur lors de l'envoi. Veuillez réessayer ou nous contacter directement.</span>
                  </motion.div>
                )}

                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="06 XX XX XX XX"
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                        Service d'intérêt
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      >
                        <option value="">Sélectionnez un service</option>
                        <option value="coworking">Coworking</option>
                        <option value="fablab">FabLab</option>
                        <option value="impression">Impression</option>
                        <option value="serigraphie">Sérigraphie</option>
                        <option value="adhesion">Adhésion</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                      placeholder="Décrivez votre projet ou vos besoins..."
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    isLoading={isSubmitting}
                    icon={!isSubmitting ? <Icon name="mail" size={20} /> : undefined}
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>

          {/* Call-to-Action */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 30 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="mt-20 text-center"
          >
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-12 text-white">
              <h3 className="text-3xl font-display font-bold mb-4">
                Venez découvrir Le Local 05
              </h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Visitez notre tiers-lieu, rencontrez l'équipe et découvrez toutes nos possibilités
                lors d'une visite guidée gratuite.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => window.open(`tel:${CONTACT_INFO.phone}`, '_self')}
                >
                  <Icon name="phone" size={20} />
                  Appeler maintenant
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => window.open(`mailto:${CONTACT_INFO.email}`, '_blank')}
                >
                  <Icon name="mail" size={20} />
                  Envoyer un email
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};