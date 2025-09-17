import React from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { slideIn, fadeIn } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const About: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  return (
    <section 
      id="about" 
      ref={ref}
      className="py-20 bg-white dark:bg-dark-200 text-gray-900 dark:text-white"
    >
      <div className="container mx-auto px-6">
        <motion.div
          variants={slideIn}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <User className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">About Me</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate={isIntersecting ? "visible" : "hidden"}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-primary-600">
              Hi There! I'm Abdelrahman Medhat
            </h3>
            
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              I'm a passionate Computer Science student at MTI University, currently diving into the world of web penetration testing. I love exploring the intersections between development and cybersecurity. Always eager to learn and grow.
            </p>
            
            <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              My journey in technology started with curiosity about how things work behind the scenes. This curiosity led me to explore both the creative side of web development and the analytical side of cybersecurity.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="space-y-2">
                <h4 className="font-semibold text-primary-600">Education</h4>
                <p className="text-gray-700 dark:text-gray-300">MTI University</p>
                <p className="text-gray-700 dark:text-gray-300">Computer Science</p>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-semibold text-primary-600">Focus</h4>
                <p className="text-gray-700 dark:text-gray-300">Web Security</p>
                <p className="text-gray-700 dark:text-gray-300">Penetration Testing</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={slideIn}
            initial="hidden"
            animate={isIntersecting ? "visible" : "hidden"}
            className="flex justify-center"
          >
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-4 border-dashed border-primary-600 rounded-full"
              ></motion.div>
              <img
                src="https://i.postimg.cc/Y91CkZb7/Whats-App-Image-2025-09-17-at-13-45-12-87ecb92f.jpg"
                alt="Abdelrahman Medhat"
                className="w-80 h-80 rounded-full object-cover border-4 border-primary-600 shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;