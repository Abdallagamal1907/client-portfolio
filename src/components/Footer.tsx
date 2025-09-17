import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Linkedin, Instagram, Facebook, ChevronUp } from 'lucide-react';
import { fadeIn } from '../animations/variants';

const Footer: React.FC = () => {
  const socialLinks = [
    {
      icon: Instagram,
      name: "Instagram",
      url: "https://www.instagram.com/3bdo__med7at",
      color: "hover:text-pink-500"
    },
    {
      icon: Facebook,
      name: "Facebook",
      url: "https://www.facebook.com/share/1NcUigio2f",
      color: "hover:text-blue-600"
    },
    {
      icon: Linkedin,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/abdelrahman-medhat-745467382",
      color: "hover:text-blue-500"
    }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-300 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold">
              Abdelrahman<span className="text-primary-500">.</span>
            </h3>
            <p className="text-gray-400 leading-relaxed">
              Computer Science Student passionate about cybersecurity and web development. 
              Always learning, always growing.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-primary-500">Quick Links</h4>
            <ul className="space-y-2">
              {['About', 'Skills', 'Services', 'Blog', 'Contact'].map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => {
                      const element = document.querySelector(`#${link.toLowerCase()}`);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Categories */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-primary-500">Categories</h4>
            <ul className="space-y-2">
              {['Web Security', 'Frontend Development', 'Penetration Testing', 'Cybersecurity', 'Learning'].map((category, index) => (
                <li key={index}>
                  <span className="text-gray-400">{category}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="space-y-4"
          >
            <h4 className="text-lg font-semibold text-primary-500">Connect</h4>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ 
                    scale: 1.2,
                    y: -2
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:bg-gray-600`}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
            <p className="text-sm text-gray-400 mt-4">
              Phone: <span className="text-white">01112387355</span>
            </p>
          </motion.div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <motion.p
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-gray-400 text-sm mb-4 md:mb-0 flex items-center"
          >
            {/* Made with <Heart className="w-4 h-4 mx-1 text-red-500" fill="currentColor" /> by Abdelrahman Medhat
            <span className="mx-2">•</span> */}
<div className="end">
  <span> © 2025 All rights reserved</span></div>      


          </motion.p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700 transition-colors"
            aria-label="Scroll to top"
          >
            <ChevronUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;