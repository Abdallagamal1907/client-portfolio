import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, Plus, Minus } from 'lucide-react';
import { slideUp } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const FAQ: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is your educational background?",
      answer: "I'm currently a Computer Science student at MTI University, focusing on building a strong foundation in programming, algorithms, and now specializing in cybersecurity and web security."
    },
    {
      question: "What areas of cybersecurity are you learning?",
      answer: "I'm primarily focused on web application security and penetration testing. This includes learning about the OWASP Top 10 vulnerabilities, using tools like Burp Suite and Kali Linux, and understanding how to identify and exploit web application vulnerabilities ethically."
    },
    {
      question: "What programming languages and technologies do you know?",
      answer: "I have experience with HTML, CSS, JavaScript, and I'm learning React and TypeScript for frontend development. I'm also familiar with Git/GitHub for version control and various security testing tools."
    },
    {
      question: "Are you available for collaborative projects?",
      answer: "Yes! I'm always open to collaborating on projects, especially those related to web security, frontend development, or educational initiatives. As a student, I'm eager to gain practical experience and contribute to meaningful projects."
    },
    {
      question: "What tools are you learning for penetration testing?",
      answer: "I'm currently learning Burp Suite for web application security testing, Kali Linux as my primary penetration testing platform, and various OWASP tools. I'm also exploring automated scanning tools and manual testing techniques."
    },
    {
      question: "How can someone contact you for opportunities?",
      answer: "You can reach me through the contact form on this website, connect with me on LinkedIn, or follow me on social media. I'm always open to networking with fellow students, professionals, and anyone interested in cybersecurity."
    }
  ];

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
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
            <HelpCircle className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Common questions about my background, skills, and interests
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              variants={slideUp}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.1 }}
              className="mb-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                onClick={() => toggleQuestion(index)}
                className="w-full bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-lg text-left hover:shadow-xl transition-all duration-300 flex items-center justify-between"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-primary-600" />
                  ) : (
                    <Plus className="w-5 h-5 text-primary-600" />
                  )}
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="bg-white dark:bg-gray-700 p-6 rounded-b-lg -mt-2">
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;