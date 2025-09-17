import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Palette, Shield, HelpCircle } from 'lucide-react';
import { slideUp, zoomIn } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Services: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const services = [
    {
      title: "Web Development",
      subtitle: "Beginner Level",
      description: "Building responsive websites using HTML, CSS, JavaScript, and React. Focus on clean code, modern design, and user experience.",
      icon: Globe,
      color: "bg-blue-500",
      borderColor: "border-blue-500",
      features: ["Responsive Design", "React Applications", "Modern CSS", "JavaScript ES6+"]
    },
    {
      title: "UI/UX Design",
      subtitle: "Learning Phase",
      description: "Creating user-friendly interfaces and experiences. Currently learning design principles, wireframing, and prototyping.",
      icon: Palette,
      color: "bg-purple-500",
      borderColor: "border-purple-500",
      features: ["Wireframing", "Prototyping", "User Research", "Design Systems"]
    },
    {
      title: "Web Security",
      subtitle: "In Training",
      description: "Learning web penetration testing, vulnerability assessment, and security best practices for web applications.",
      icon: Shield,
      color: "bg-red-500",
      borderColor: "border-red-500",
      features: ["Vulnerability Assessment", "Penetration Testing", "OWASP Top 10", "Security Audits"]
    },
    {
      title: "Tech Support",
      subtitle: "Available",
      description: "Providing technical support for web-related issues, troubleshooting, and guidance for fellow students and beginners.",
      icon: HelpCircle,
      color: "bg-green-500",
      borderColor: "border-green-500",
      features: ["Problem Solving", "Code Review", "Technical Guidance", "Learning Support"]
    }
  ];

  return (
    <section 
      id="services" 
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
            <Globe className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">Services</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Areas where I can contribute and collaborate as I continue learning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={zoomIn}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 ${service.borderColor} hover:shadow-xl transition-all duration-300`}
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 ${service.color} rounded-full text-white mr-4`}>
                  <service.icon size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm text-primary-600 font-semibold">
                    {service.subtitle}
                  </p>
                </div>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                {service.description}
              </p>

              <div className="space-y-2">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                  Key Areas:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded-full"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;