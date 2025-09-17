import React from 'react';
import { motion } from 'framer-motion';
import { FileText, GraduationCap, Briefcase } from 'lucide-react';
import { slideUp, fadeIn } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Resume: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const education = [
    {
      institution: "MTI University",
      degree: "Bachelor's in Computer Science",
      period: "2022 - Present",
      description: "Studying core computer science concepts with focus on software development and security"
    }
  ];

  const experience = [
    {
      title: "Web Security Trainee",
      company: "Self-Learning",
      period: "2024 - Present",
      description: "Learning web penetration testing, vulnerability assessment, and security best practices"
    },
    {
      title: "Frontend Development",
      company: "Personal Projects",
      period: "2023 - Present", 
      description: "Building responsive web applications using React, TypeScript, and modern frameworks"
    }
  ];

  const TimelineItem: React.FC<{
    item: any;
    index: number;
    isLeft: boolean;
  }> = ({ item, index, isLeft }) => (
    <motion.div
      variants={slideUp}
      initial="hidden"
      animate={isIntersecting ? "visible" : "hidden"}
      transition={{ delay: index * 0.2 }}
      className={`flex ${isLeft ? 'justify-start' : 'justify-end'} mb-12`}
    >
      <div className={`w-full md:w-5/12 ${isLeft ? 'pr-8' : 'pl-8'}`}>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg border-l-4 border-blue-600">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {item.title || item.degree}
          </h3>
          <h4 className="text-blue-600 font-semibold mb-2">
            {item.company || item.institution}
          </h4>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
            {item.period}
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );

  return (
    <section 
      id="resume" 
      ref={ref}
      className="py-20 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
    >
      <div className="container mx-auto px-6">
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 text-blue-600 mr-3" />
            <h2 className="text-4xl font-bold">Resume</h2>
          </div>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-600 h-full hidden md:block"></div>

          {/* Education Section */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate={isIntersecting ? "visible" : "hidden"}
            className="mb-16"
          >
            <div className="flex items-center justify-center mb-8">
              <GraduationCap className="w-6 h-6 text-blue-600 mr-2" />
              <h3 className="text-2xl font-bold">Education</h3>
            </div>

            {education.map((item, index) => (
              <TimelineItem
                key={index}
                item={item}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </motion.div>

          {/* Experience Section */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate={isIntersecting ? "visible" : "hidden"}
          >
            <div className="flex items-center justify-center mb-8">
              <Briefcase className="w-6 h-6 text-blue-600 mr-2" />
              <h3 className="text-2xl font-bold">Experience</h3>
            </div>

            {experience.map((item, index) => (
              <TimelineItem
                key={index}
                item={item}
                index={index}
                isLeft={index % 2 !== 0}
              />
            ))}
          </motion.div>

          {/* Timeline Dots */}
          {[...education, ...experience].map((_, index) => (
            <motion.div
              key={index}
              variants={fadeIn}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-800 hidden md:block"
              style={{ 
                top: `${20 + (index * 200)}px`
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resume;