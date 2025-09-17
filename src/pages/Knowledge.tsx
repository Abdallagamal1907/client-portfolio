import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Shield, Wrench, AlertTriangle } from 'lucide-react';
import { slideUp, zoomIn } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Knowledge: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const knowledgeCards = [
    {
      title: "What is Web Penetration Testing?",
      description: "Web penetration testing is a security assessment method where ethical hackers simulate cyberattacks on web applications to identify vulnerabilities before malicious hackers can exploit them. It involves testing for security flaws like SQL injection, XSS, and authentication bypasses.",
      icon: Shield,
      color: "bg-blue-500",
      borderColor: "border-blue-500"
    },
    {
      title: "Essential Security Tools",
      description: "Key tools I'm learning include Burp Suite for web application security testing, Kali Linux as the penetration testing platform, OWASP ZAP for automated scanning, and Nmap for network discovery. These tools help identify and exploit security vulnerabilities.",
      icon: Wrench,
      color: "bg-green-500",
      borderColor: "border-green-500"
    },
    {
      title: "OWASP Top 10",
      description: "The OWASP Top 10 represents the most critical web application security risks including Injection flaws, Broken Authentication, Sensitive Data Exposure, XXE, Broken Access Control, Security Misconfiguration, XSS, Insecure Deserialization, and Components with Known Vulnerabilities.",
      icon: AlertTriangle,
      color: "bg-red-500",
      borderColor: "border-red-500"
    },
    {
      title: "Why Frontend Devs Should Learn Security",
      description: "Frontend developers are the first line of defense against many web vulnerabilities. Understanding security helps prevent XSS attacks, implement proper input validation, secure API communications, and build applications that protect user data from the ground up.",
      icon: BookOpen,
      color: "bg-purple-500",
      borderColor: "border-purple-500"
    }
  ];

  return (
    <section 
      id="knowledge" 
      ref={ref}
      className="py-20 bg-white dark:bg-dark-200 text-gray-900 dark:text-white"
    >
      <div className="container mx-auto px-6">
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">Knowledge Base</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Key concepts and insights I'm learning in cybersecurity and web development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {knowledgeCards.map((card, index) => (
            <motion.div
              key={index}
              variants={zoomIn}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 ${card.borderColor} hover:shadow-xl transition-all duration-300`}
            >
              <div className="flex items-center mb-4">
                <div className={`p-3 ${card.color} rounded-full text-white mr-4`}>
                  <card.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {card.title}
                </h3>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Knowledge;