import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Sun, Moon, User, Briefcase, Star, Phone } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    {
      title: 'About',
      icon: User,
      submenu: [
        { name: 'About', href: '#about' },
        { name: 'Resume', href: '#resume' },
        { name: 'My Journey', href: '#journey' },
        { name: 'Knowledge', href: '#knowledge' }
      ]
    },
    {
      title: 'Portfolio',
      icon: Briefcase,
      submenu: [
        { name: 'Skills', href: '#skills' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Services', href: '#services' }
      ]
    },
    {
      title: 'Extras',
      icon: Star,
      submenu: [
        { name: 'Blog', href: '#blog' },
        { name: 'Stats', href: '#stats' },
        { name: 'FAQ', href: '#faq' }
      ]
    },
    { title: 'Contact', icon: Phone, href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-100/95 backdrop-blur-md shadow-lg' 
          : 'bg-dark-100'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="cursor-pointer"
            onClick={() => scrollToSection('#home')}
          >
            <h1 className="text-2xl font-bold text-white">
              Abdelrahman<span className="text-primary-500">.</span>
            </h1>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item, index) => (
              <div key={index} className="relative group">
                {item.submenu ? (
                  <div className="relative">
                    <button className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors">
                      <item.icon size={20} />
                      <span>{item.title}</span>
                    </button>
                    <div className="absolute top-full left-0 mt-2 w-48 bg-dark-100 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-700">
                      {item.submenu.map((subItem, subIndex) => (
                        <button
                          key={subIndex}
                          onClick={() => scrollToSection(subItem.href)}
                          className="block w-full text-left px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-700 first:rounded-t-lg last:rounded-b-lg transition-colors"
                        >
                          {subItem.name}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => scrollToSection(item.href!)}
                    className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors"
                  >
                    <item.icon size={20} />
                    <span>{item.title}</span>
                  </button>
                )}
              </div>
            ))}
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-700 text-yellow-400 hover:bg-gray-600 transition-colors"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-700 text-yellow-400"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>
            
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-4 pb-4 border-t border-gray-700"
          >
            {menuItems.map((item, index) => (
              <div key={index} className="mb-4">
                {item.submenu ? (
                  <div>
                    <div className="flex items-center space-x-2 text-white font-semibold mb-2 pt-4">
                      <item.icon size={20} />
                      <span>{item.title}</span>
                    </div>
                    {item.submenu.map((subItem, subIndex) => (
                      <button
                        key={subIndex}
                        onClick={() => scrollToSection(subItem.href)}
                        className="block w-full text-left pl-8 py-2 text-gray-300 hover:text-white transition-colors"
                      >
                        {subItem.name}
                      </button>
                    ))}
                  </div>
                ) : (
                  <button
                    onClick={() => scrollToSection(item.href!)}
                    className="flex items-center space-x-2 text-gray-300 hover:text-white pt-4"
                  >
                    <item.icon size={20} />
                    <span>{item.title}</span>
                  </button>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
};

export default Header;