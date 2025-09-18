import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

type PricingTab = 'coworking' | 'fablab' | 'impression' | 'serigraphie';

interface PricingCard {
  title: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

const pricingData: Record<PricingTab, PricingCard[]> = {
  coworking: [
    {
      title: 'Demi-journée',
      price: '8€',
      period: '/ 4h',
      features: [
        'Accès espace de travail',
        'Wifi fibre',
        'Café & thé gratuits'
      ],
      cta: 'Réserver'
    },
    {
      title: 'Journée',
      price: '12€',
      period: '/ jour',
      features: [
        'Accès espace de travail',
        'Wifi fibre',
        'Café & thé gratuits',
        'Prêt matériel'
      ],
      popular: true,
      cta: 'Réserver'
    },
    {
      title: 'Mensuel',
      price: '120€',
      period: '/ mois',
      features: [
        'Accès illimité',
        'Clé personnelle',
        'Espace de rangement',
        'Poste dédié'
      ],
      cta: 'S\'abonner'
    }
  ],
  fablab: [
    {
      title: 'Impression 3D S1 Mini',
      price: '1€',
      period: '/ heure',
      features: [
        '9 imprimantes disponibles',
        'Filament en supplément',
        'Formation incluse'
      ],
      cta: 'Réserver'
    },
    {
      title: 'Impression 3D X1 Carbon',
      price: '1,50€',
      period: '/ heure',
      features: [
        'Imprimante semi-pro',
        'Multi-couleurs (4 max)',
        'Qualité supérieure',
        'Changement automatique'
      ],
      popular: true,
      cta: 'Réserver'
    },
    {
      title: 'Gravure Laser',
      price: '7€',
      period: '/ heure',
      features: [
        '2 lasers 20W',
        'Surface 40x40cm',
        'Découpe bois 5mm'
      ],
      cta: 'Réserver'
    }
  ],
  impression: [
    {
      title: 'Standard',
      price: '5-20cts',
      period: '/ page',
      features: [
        'A4 N&B : 5cts',
        'A4 Couleur : 10cts',
        'A3 Couleur : 20cts'
      ],
      cta: 'Commander'
    },
    {
      title: 'Qualité Artistique',
      price: '30-60cts',
      period: '/ page',
      features: [
        'A4 Haute qualité : 30cts',
        'A3 Haute qualité : 60cts',
        'Reproduction d\'art',
        'Papier premium'
      ],
      popular: true,
      cta: 'Commander'
    },
    {
      title: 'Services +',
      price: 'Sur devis',
      period: '',
      features: [
        'Cartes de visite',
        'Flyers événements',
        'Affiches A3'
      ],
      cta: 'Devis'
    }
  ],
  serigraphie: [
    {
      title: 'Demi-journée',
      price: '30€',
      period: '/ 4h',
      features: [
        'Salle + équipement',
        'Matériel fourni',
        'Séchoir électrique'
      ],
      cta: 'Réserver'
    },
    {
      title: 'Journée complète',
      price: '50€',
      period: '/ jour',
      features: [
        'Production ~50 pièces',
        'Équipe 2-3 personnes',
        'Peinture écologique',
        'Assistance technique'
      ],
      popular: true,
      cta: 'Réserver'
    },
    {
      title: 'Fournitures',
      price: '4-40€',
      period: '',
      features: [
        'T-shirt blanc : 4€',
        'Toile + motif : 40€',
        'Peinture : 5€/pot'
      ],
      cta: 'Commander'
    }
  ]
};

export const Pricing: React.FC = () => {
  const { elementRef, isIntersecting } = useIntersectionObserver();
  const [activeTab, setActiveTab] = useState<PricingTab>('coworking');

  const tabs = [
    { id: 'coworking' as PricingTab, label: 'Coworking', icon: 'laptop' },
    { id: 'fablab' as PricingTab, label: 'FabLab', icon: 'cube' },
    { id: 'impression' as PricingTab, label: 'Impression', icon: 'printer' },
    { id: 'serigraphie' as PricingTab, label: 'Sérigraphie', icon: 'shirt' }
  ];

  return (
    <section
      id="tarifs"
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
              Tarifs
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Des prix accessibles pour tous
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez nos tarifs transparents et abordables
            </p>
          </motion.div>

          {/* Pricing Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-2 mb-12 bg-gray-100 rounded-2xl p-2 max-w-2xl mx-auto"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white text-primary-600 shadow-md'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon name={tab.icon as any} size={18} />
                {tab.label}
              </button>
            ))}
          </motion.div>

          {/* Pricing Cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            >
              {pricingData[activeTab].map((card, index) => (
                <motion.div
                  key={`${activeTab}-${index}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`relative bg-white border-2 rounded-3xl p-8 ${
                    card.popular
                      ? 'border-primary-200 shadow-xl scale-105'
                      : 'border-gray-200 shadow-lg hover:shadow-xl'
                  } transition-all hover:scale-105`}
                >
                  {/* Popular Badge */}
                  {card.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="inline-flex items-center gap-1 px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-full">
                        <Icon name="star" size={14} />
                        Populaire
                      </span>
                    </div>
                  )}

                  {/* Card Content */}
                  <div className="text-center">
                    <h3 className="text-xl font-display font-bold text-gray-900 mb-4">
                      {card.title}
                    </h3>

                    <div className="mb-6">
                      <div className="text-4xl font-bold text-gray-900 mb-1">
                        {card.price}
                      </div>
                      {card.period && (
                        <div className="text-gray-500 text-sm">
                          {card.period}
                        </div>
                      )}
                    </div>

                    <ul className="space-y-3 mb-8">
                      {card.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3 text-sm text-gray-600">
                          <Icon name="check" size={16} className="text-creative-500 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant={card.popular ? 'primary' : 'secondary'}
                      className="w-full"
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      {card.cta}
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Membership Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-20"
          >
            <div className="bg-gradient-to-r from-primary-500 to-creative-500 rounded-3xl p-8 text-white text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: isIntersecting ? 1 : 0.8 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="flex items-center justify-center mb-6"
              >
                <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center">
                  <Icon name="star" size={32} className="text-solar-300" />
                </div>
              </motion.div>

              <h3 className="text-3xl font-display font-bold mb-4">
                Adhésion Le Local 05
              </h3>

              <p className="text-xl mb-6 text-white/90">
                <strong>40€/an</strong> - Accès à tous les services, formation sur machine incluse,
                objet 3D offert et adhésion enfants comprise !
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 text-white/90">
                  <Icon name="check" size={20} />
                  Formation machine offerte
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Icon name="check" size={20} />
                  Objet 3D cadeau
                </div>
                <div className="flex items-center gap-2 text-white/90">
                  <Icon name="check" size={20} />
                  Enfants inclus
                </div>
              </div>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Devenir membre
                <Icon name="arrow-right" size={20} />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};