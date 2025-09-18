import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { SERVICES } from '../../utils/constants';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

export const Services: React.FC = () => {
  const { elementRef, isIntersecting } = useIntersectionObserver();

  return (
    <section
      id="services"
      ref={elementRef}
      className="section-padding bg-gray-50"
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
              Nos Services
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Un écosystème complet pour vos projets
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Du simple espace de travail aux technologies de pointe, découvrez tous nos services
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{
                  opacity: isIntersecting ? 1 : 0,
                  y: isIntersecting ? 0 : 40,
                  scale: isIntersecting ? 1 : 0.95
                }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`card card-hover relative group ${
                  service.featured ? 'ring-2 ring-primary-200' : ''
                }`}
              >
                {/* Featured Badge */}
                {service.featured && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary-600 text-white text-sm font-medium rounded-full">
                      <Icon name="star" size={14} />
                      Populaire
                    </span>
                  </div>
                )}

                <div className="p-8">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
                      <Icon
                        name={service.icon as any}
                        size={28}
                        className="text-white"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3 text-sm text-gray-600">
                        <Icon name="check" size={16} className="text-creative-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Price */}
                  <div className="mb-6">
                    <div className="text-2xl font-bold text-gray-900">
                      {service.price.amount}
                    </div>
                    <div className="text-sm text-gray-500">
                      {service.price.unit}
                    </div>
                  </div>

                  {/* CTA */}
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-primary-50 group-hover:text-primary-700"
                    onClick={() => document.getElementById('tarifs')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Voir les tarifs
                    <Icon name="arrow-right" size={16} />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-16"
          >
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 max-w-2xl mx-auto">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-solar-500 rounded-2xl flex items-center justify-center">
                  <Icon name="star" size={24} className="text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-3">
                Adhésion Le Local 05
              </h3>
              <p className="text-gray-600 mb-6">
                <strong>40€/an</strong> - Accès à tous les services, formation sur machine incluse,
                objet 3D offert et adhésion enfants comprise !
              </p>
              <Button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Devenir membre
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};