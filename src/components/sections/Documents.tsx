import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { Icon } from '../ui/Icon';
import { AVAILABLE_DOCUMENTS, downloadDocument, type DocumentTemplate } from '../../utils/pdfGenerator';

export const Documents: React.FC = () => {
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const handleDownload = async (documentId: string) => {
    setDownloadingId(documentId);

    try {
      // Simulation d'un petit délai pour l'effet visuel
      await new Promise(resolve => setTimeout(resolve, 800));
      downloadDocument(documentId);
    } catch (error) {
      console.error('Erreur lors du téléchargement:', error);
    } finally {
      setDownloadingId(null);
    }
  };

  const getCategoryColor = (category: DocumentTemplate['category']) => {
    switch (category) {
      case 'general':
        return 'bg-primary-100 text-primary-600 border-primary-200';
      case 'pricing':
        return 'bg-creative-100 text-creative-600 border-creative-200';
      case 'educational':
        return 'bg-dynamic-100 text-dynamic-600 border-dynamic-200';
      case 'marketing':
        return 'bg-solar-100 text-solar-600 border-solar-200';
      default:
        return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  const getCategoryLabel = (category: DocumentTemplate['category']) => {
    switch (category) {
      case 'general':
        return 'Général';
      case 'pricing':
        return 'Tarifs';
      case 'educational':
        return 'Pédagogie';
      case 'marketing':
        return 'Communication';
      default:
        return 'Autre';
    }
  };

  return (
    <section id="documents" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-200 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-creative-200 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-6"
          >
            <Icon name="file-text" size={16} />
            Documentation
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-6">
            Téléchargez nos
            <span className="block bg-gradient-to-r from-primary-600 via-creative-600 to-dynamic-600 bg-clip-text text-transparent">
              Documents PDF
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez notre collection de documents pratiques : brochures, tarifs, guides d'utilisation
            et kits pédagogiques. Tous nos documents sont complets, beaux et engageants !
          </p>
        </motion.div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AVAILABLE_DOCUMENTS.map((document, index) => (
            <motion.div
              key={document.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary-200 h-full flex flex-col">
                {/* Category Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(document.category)}`}>
                    {getCategoryLabel(document.category)}
                  </span>

                  {/* Icon */}
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-creative-500 rounded-2xl flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Icon name={document.icon as any} size={24} className="text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                    {document.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed mb-6">
                    {document.description}
                  </p>
                </div>

                {/* Download Button */}
                <Button
                  onClick={() => handleDownload(document.id)}
                  disabled={downloadingId === document.id}
                  className="w-full group-hover:shadow-lg transition-all"
                  variant="primary"
                >
                  {downloadingId === document.id ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <Icon name="loader-2" size={16} />
                      </motion.div>
                      Génération...
                    </>
                  ) : (
                    <>
                      <Icon name="download" size={16} />
                      Télécharger PDF
                    </>
                  )}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-600 to-creative-600 rounded-3xl p-8 md:p-12 text-white text-center"
        >
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Icon name="info" size={32} className="text-white" />
              </div>
            </div>

            <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
              Documents Mis à Jour Régulièrement
            </h3>

            <p className="text-lg opacity-90 mb-8">
              Nos documents sont actualisés en temps réel avec les dernières informations sur nos services,
              tarifs et équipements. Vous disposez toujours des données les plus récentes.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <Icon name="shield-check" size={24} className="text-white mx-auto mb-2" />
                <div className="font-semibold">Fiables</div>
                <div className="text-sm opacity-80">Informations vérifiées</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <Icon name="palette" size={24} className="text-white mx-auto mb-2" />
                <div className="font-semibold">Beaux</div>
                <div className="text-sm opacity-80">Design professionnel</div>
              </div>
              <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <Icon name="zap" size={24} className="text-white mx-auto mb-2" />
                <div className="font-semibold">Pratiques</div>
                <div className="text-sm opacity-80">Prêts à utiliser</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">
            Besoin d'un document personnalisé ?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Contactez-nous pour créer des documents sur mesure adaptés à vos besoins spécifiques.
            Nous pouvons adapter nos modèles ou créer de nouveaux formats.
          </p>
          <Button
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            variant="secondary"
            size="lg"
          >
            <Icon name="mail" size={20} />
            Nous contacter
          </Button>
        </motion.div>
      </div>
    </section>
  );
};