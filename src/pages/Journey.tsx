import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Shield, Code, Target } from 'lucide-react';
import { slideUp, fadeIn } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Journey: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const journeySteps = [
    {
      title: "MTI University",
      subtitle: "Computer Science Student",
      description: "Started my journey in Computer Science, building a strong foundation in programming and technology.",
      icon: GraduationCap,
      year: "2022 - Present",
      color: "bg-blue-500"
    },
    {
      title: "Web Development",
      subtitle: "Learning React & Modern Frontend",
      description: "Diving deep into modern web technologies, React, TypeScript, and responsive design principles.",
      icon: Code,
      year: "2023",
      color: "bg-green-500"
    },
    {
      title: "Cybersecurity Basics",
      subtitle: "Security Fundamentals",
      description: "Exploring cybersecurity fundamentals, understanding threats, and learning security best practices.",
      icon: Shield,
      year: "2024",
      color: "bg-purple-500"
    },
    {
      title: "Web Penetration Testing",
      subtitle: "Specialized Training",
      description: "Currently studying web penetration testing, OWASP Top 10, and security assessment methodologies.",
      icon: Target,
      year: "2024 - Present",
      color: "bg-red-500"
    }
  ];

  return (
    <section 
      id="journey" 
      ref={ref}
      className="py-20 bg-gray-100 dark:bg-dark-100 text-gray-900 dark:text-white"
    >
      <div className="container mx-auto px-6">
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <MapPin className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">My Journey</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Follow my path from computer science student to cybersecurity enthusiast
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary-600 h-full hidden md:block"></div>

          {journeySteps.map((step, index) => (
            <motion.div
              key={index}
              variants={slideUp}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              className={`flex ${
                index % 2 === 0 ? 'justify-start' : 'justify-end'
              } mb-12 relative`}
            >
              <div className={`w-full md:w-5/12 ${
                index % 2 === 0 ? 'pr-8' : 'pl-8'
              }`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 border-primary-600"
                >
                  <div className="flex items-center mb-4">
                    <div className={`p-3 ${step.color} rounded-full text-white mr-4`}>
                      <step.icon size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="text-primary-600 font-semibold">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    {step.year}
                  </p>
                  
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              </div>

              {/* Timeline Dot */}
              <motion.div
                variants={fadeIn}
                initial="hidden"
                animate={isIntersecting ? "visible" : "hidden"}
                transition={{ delay: index * 0.2 }}
                className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white dark:border-gray-800 hidden md:block"
                style={{ top: '50%', transform: 'translate(-50%, -50%)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;