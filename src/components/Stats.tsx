import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const Stats: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const stats = [
    { number: '500+', label: 'Projets Réalisés', icon: '🎯' },
    { number: '98%', label: 'Clients Satisfaits', icon: '⭐' },
    { number: '15+', label: 'Années d\'Expérience', icon: '🏆' },
    { number: '24/7', label: 'Support Disponible', icon: '💬' },
  ];

  const NumberCounter: React.FC<{ value: string; isInView: boolean }> = ({ value, isInView }) => {
    if (value.includes('+')) {
      return (
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          {isInView ? value : '0+'}
        </motion.span>
      );
    }
    if (value.includes('%')) {
      return (
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
        >
          {value}
        </motion.span>
      );
    }
    return <span>{value}</span>;
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#002D62] to-[#00AEEF] relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=1920&q=80')] bg-cover bg-center opacity-10" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Nos Réalisations en Chiffres
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Une expertise reconnue au service de votre réussite digitale
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, y: -10 }}
              className="text-center p-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20"
            >
              <motion.div
                initial={{ rotate: -180, opacity: 0 }}
                whileInView={{ rotate: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 + 0.2 }}
                className="text-4xl mb-4"
              >
                {stat.icon}
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.1 + 0.4 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-2"
              >
                <NumberCounter value={stat.number} isInView={isInView} />
              </motion.div>
              <p className="text-white/90 text-sm sm:text-base font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
