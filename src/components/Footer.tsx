import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = {
    services: ['Web Design', 'Développement', 'SEO', 'Maintenance'],
    entreprise: ['À propos', 'Équipe', 'Carrières', 'Blog'],
    support: ['FAQ', 'Contact', 'Documentation', 'Support'],
  };

  const socialLinks = [
    { name: 'Facebook', icon: '📘', href: '#' },
    { name: 'Twitter', icon: '🐦', href: '#' },
    { name: 'LinkedIn', icon: '💼', href: '#' },
    { name: 'Instagram', icon: '📷', href: '#' },
  ];

  return (
    <footer id="contact" className="bg-[#002D62] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00AEEF] to-white rounded-lg flex items-center justify-center">
                <span className="text-[#002D62] font-bold text-xl">W</span>
              </div>
              <span className="font-bold text-xl">WebDesign</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Transformons vos idées en expériences digitales exceptionnelles.
              Design moderne et performance au service de votre réussite.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="text-white/70 hover:text-[#00AEEF] transition-colors cursor-pointer text-sm"
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-bold text-lg mb-4">Entreprise</h3>
            <ul className="space-y-2">
              {footerLinks.entreprise.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="text-white/70 hover:text-[#00AEEF] transition-colors cursor-pointer text-sm"
                >
                  {link}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 mb-6">
              {footerLinks.support.map((link, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="text-white/70 hover:text-[#00AEEF] transition-colors cursor-pointer text-sm"
                >
                  {link}
                </motion.li>
              ))}
            </ul>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-xl hover:bg-[#00AEEF] transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border-t border-white/20 pt-8 mt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/70 text-sm text-center md:text-left">
              © 2024 WebDesign. Tous droits réservés.
            </p>
            <div className="flex gap-6 text-sm text-white/70">
              <motion.a
                href="#"
                whileHover={{ color: '#00AEEF' }}
                className="hover:text-[#00AEEF] transition-colors"
              >
                Mentions légales
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#00AEEF' }}
                className="hover:text-[#00AEEF] transition-colors"
              >
                Politique de confidentialité
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#00AEEF' }}
                className="hover:text-[#00AEEF] transition-colors"
              >
                CGU
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
