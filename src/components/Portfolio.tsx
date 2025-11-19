import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Portfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = ['Tous', 'Web Design', 'E-commerce', 'Applications'];

  const projects = [
    {
      id: 1,
      title: 'Site Corporate Moderne',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      description: 'Design élégant et professionnel pour une entreprise internationale',
    },
    {
      id: 2,
      title: 'Boutique en Ligne Premium',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      description: 'Plateforme e-commerce avec expérience utilisateur optimale',
    },
    {
      id: 3,
      title: 'Application Mobile',
      category: 'Applications',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
      description: 'Application mobile native avec interface intuitive',
    },
    {
      id: 4,
      title: 'Portfolio Créatif',
      category: 'Web Design',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
      description: 'Site portfolio pour un artiste avec galerie interactive',
    },
    {
      id: 5,
      title: 'Marketplace Innovante',
      category: 'E-commerce',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80',
      description: 'Plateforme de marketplace avec système de paiement intégré',
    },
    {
      id: 6,
      title: 'Dashboard Analytics',
      category: 'Applications',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      description: 'Tableau de bord analytique avec visualisations de données',
    },
  ];

  const filteredProjects =
    selectedCategory === 'Tous'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Notre Portfolio
          </h2>
          <p className="text-lg text-[#333333]/70 max-w-2xl mx-auto">
            Découvrez quelques-uns de nos projets récents
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-[#00AEEF] text-white shadow-lg'
                  : 'bg-gray-100 text-[#333333] hover:bg-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-[#002D62] to-transparent flex items-end p-6"
                  >
                    <div>
                      <h3 className="text-white font-bold text-xl mb-2">{project.title}</h3>
                      <p className="text-white/90 text-sm">{project.description}</p>
                    </div>
                  </motion.div>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="px-3 py-1 bg-[#00AEEF] text-white text-xs font-semibold rounded-full">
                    {project.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
