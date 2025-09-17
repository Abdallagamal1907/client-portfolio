import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { fadeIn, staggerText, letterVariant } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Hero: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const scrollToSkills = () => {
    const element = document.querySelector('#skills');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const Particle: React.FC<{ delay: number }> = ({ delay }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0, 1, 0], 
        scale: [0, 1, 0],
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200 
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 2
      }}
      className="absolute w-1 h-1 bg-primary-400 rounded-full"
    />
  );

  return (
    <section 
      ref={ref}
      className="min-h-screen flex items-center relative overflow-hidden bg-light-100 dark:bg-dark-200 text-white"
    >
      {/* Animated Particles */}
      <div className="absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <Particle key={i} delay={i * 0.1} />
        ))}
      </div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Text Section */}
        <motion.div
          variants={staggerText}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="space-y-6"
        >
          <motion.h1
            variants={letterVariant}
            className="text-4xl md:text-6xl font-bold"
          >
            Hi, I'm <span className="text-primary-500">Abdelrahman Medhat</span>
          </motion.h1>
          
          <motion.h2
            variants={letterVariant}
            className="text-2xl md:text-3xl text-gray-300"
          >
            Computer Science Student & Web Security Trainee
          </motion.h2>
          
          <motion.p
            variants={letterVariant}
            className="text-lg text-gray-400"
          >
            MTI University • Cybersecurity • Web PenTesting
          </motion.p>
          
          <motion.div
            variants={letterVariant}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToSkills}
              className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
            >
              View Skills
              <ChevronDown className="w-4 h-4" />
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Profile Image Section - No Rotation */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="flex justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isIntersecting ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-full bg-primary-500 opacity-20 animate-ping"></div>
            <img
              src="https://i.postimg.cc/Y91CkZb7/Whats-App-Image-2025-09-17-at-13-45-12-87ecb92f.jpg"
              alt="Abdelrahman Medhat"
              className="w-80 h-80 rounded-full object-cover border-4 border-primary-500 shadow-2xl relative z-10"
              style={{
                boxShadow: '0 0 100px rgba(59, 130, 246, 0.4)'
              }}
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Icon */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <ChevronDown className="w-8 h-8 text-white opacity-70" />
      </motion.div>
    </section>
  );
};

export default Hero;
