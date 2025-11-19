import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '🎨',
      title: 'Design Personnalisé',
      description: 'Chaque projet est unique et conçu sur mesure pour répondre à vos besoins spécifiques',
      color: 'from-[#00AEEF] to-[#002D62]',
    },
    {
      icon: '📱',
      title: '100% Responsive',
      description: 'Votre site s\'adapte parfaitement à tous les appareils, du mobile au desktop',
      color: 'from-[#002D62] to-[#00AEEF]',
    },
    {
      icon: '⚡',
      title: 'Performance Optimale',
      description: 'Temps de chargement rapides et expérience utilisateur fluide garantis',
      color: 'from-[#00AEEF] to-[#002D62]',
    },
    {
      icon: '🔒',
      title: 'Sécurisé',
      description: 'Protection avancée de vos données et conformité aux normes de sécurité',
      color: 'from-[#002D62] to-[#00AEEF]',
    },
    {
      icon: '🚀',
      title: 'SEO Optimisé',
      description: 'Optimisation pour les moteurs de recherche et meilleure visibilité en ligne',
      color: 'from-[#00AEEF] to-[#002D62]',
    },
    {
      icon: '💡',
      title: 'Support Continu',
      description: 'Accompagnement et maintenance pour garantir le bon fonctionnement',
      color: 'from-[#002D62] to-[#00AEEF]',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Nos Services
          </h2>
          <p className="text-lg text-[#333333]/70 max-w-2xl mx-auto">
            Des solutions complètes pour transformer votre présence digitale
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="text-5xl mb-4"
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-[#002D62] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#333333]/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
