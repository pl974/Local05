import React from 'react';
import { motion } from 'framer-motion';
import { Icon } from '../ui/Icon';
import { ACHIEVEMENTS, ACHIEVEMENT_STATS } from '../../utils/constants';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const categoryIcons: Record<string, string> = {
  education: 'graduation-cap',
  culture: 'music',
  art: 'palette',
  business: 'rocket',
  community: 'users'
};

const categoryColors: Record<string, string> = {
  education: 'from-primary-500 to-primary-600',
  culture: 'from-dynamic-500 to-dynamic-600',
  art: 'from-vitality-500 to-vitality-600',
  business: 'from-creative-500 to-creative-600',
  community: 'from-solar-500 to-solar-600'
};

export const Achievements: React.FC = () => {
  const { elementRef, isIntersecting } = useIntersectionObserver();

  return (
    <section
      id="realisations"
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
              Nos Réalisations
            </span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
              Projets qui font la différence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez quelques-unes de nos réalisations qui dynamisent le territoire
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {ACHIEVEMENTS.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{
                  opacity: isIntersecting ? 1 : 0,
                  y: isIntersecting ? 0 : 40,
                  scale: isIntersecting ? 1 : 0.95
                }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card card-hover group"
              >
                {/* Achievement Icon */}
                <div className="p-8">
                  <div className="mb-6">
                    <div className={`w-20 h-20 bg-gradient-to-br ${categoryColors[achievement.category]} rounded-3xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow mb-4`}>
                      <Icon
                        name={categoryIcons[achievement.category] as any}
                        size={32}
                        className="text-white"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">
                    {achievement.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {achievement.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {achievement.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-creative-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              </motion.div>
            ))}
          </div>

          {/* Stats Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 30 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {ACHIEVEMENT_STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{
                    opacity: isIntersecting ? 1 : 0,
                    scale: isIntersecting ? 1 : 0.8
                  }}
                  transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Success Stories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isIntersecting ? 1 : 0, y: isIntersecting ? 0 : 30 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-20 text-center"
          >
            <div className="max-w-4xl mx-auto">
              <h3 className="text-3xl font-display font-bold text-gray-900 mb-8">
                Témoignages de réussite
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: isIntersecting ? 1 : 0, x: isIntersecting ? 0 : -30 }}
                  transition={{ duration: 0.6, delay: 1.4 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <Icon name="graduation-cap" size={24} className="text-primary-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">École de Ribeyret</div>
                      <div className="text-sm text-gray-500">Partenaire éducatif</div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "Les ateliers du Local 05 ont permis à nos élèves de découvrir les technologies numériques
                    de manière ludique et créative. Un vrai succès !"
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: isIntersecting ? 1 : 0, x: isIntersecting ? 0 : 30 }}
                  transition={{ duration: 0.6, delay: 1.6 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-creative-100 rounded-full flex items-center justify-center">
                      <Icon name="palette" size={24} className="text-creative-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Marie, Artiste locale</div>
                      <div className="text-sm text-gray-500">Membre depuis 2024</div>
                    </div>
                  </div>
                  <p className="text-gray-600 italic">
                    "Grâce au Local 05, j'ai pu reproduire mes œuvres en haute qualité et développer
                    de nouveaux supports créatifs. Un outil formidable !"
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};