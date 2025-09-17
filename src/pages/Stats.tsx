import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Clock, Target, BookOpen } from 'lucide-react';
import { slideUp, zoomIn } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Stats: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isIntersecting && !hasAnimated) {
      setHasAnimated(true);
    } else if (!isIntersecting) {
      setHasAnimated(false);
    }
  }, [isIntersecting]);

  const stats = [
    {
      number: 500,
      suffix: "+",
      title: "Learning Hours",
      description: "Dedicated to studying cybersecurity and web development",
      icon: Clock,
      color: "bg-blue-500"
    },
    {
      number: 25,
      suffix: "+",
      title: "Labs Completed",
      description: "Hands-on cybersecurity labs and exercises",
      icon: Target,
      color: "bg-green-500"
    },
    {
      number: 15,
      suffix: "+",
      title: "Tools Explored",
      description: "Security and development tools learned",
      icon: BarChart,
      color: "bg-purple-500"
    },
    {
      number: 8,
      suffix: "",
      title: "Academic Projects",
      description: "Computer science projects completed",
      icon: BookOpen,
      color: "bg-red-500"
    }
  ];

  const AnimatedCounter: React.FC<{ 
    end: number; 
    suffix?: string; 
    duration?: number;
  }> = ({ end, suffix = "", duration = 2000 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!hasAnimated) {
        setCount(0);
        return;
      }

      let startTime: number;
      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        setCount(Math.floor(progress * end));
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }, [end, duration, hasAnimated]);

    return <span>{count}{suffix}</span>;
  };

  return (
    <section 
      id="stats" 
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
            <BarChart className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">My Progress</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Tracking my learning journey in numbers
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={zoomIn}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-all duration-300"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.color} rounded-full text-white mb-4`}>
                <stat.icon size={32} />
              </div>
              
              <div className="text-4xl font-bold text-primary-600 mb-2">
                <AnimatedCounter end={stat.number} suffix={stat.suffix} />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {stat.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Additional Stats Grid */}
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          transition={{ delay: 0.5 }}
          className="mt-16 grid lg:grid-cols-3 gap-8"
        >
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">MTI</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">University</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Computer Science Student</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">2024</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Current Year</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Learning & Growing</p>
          </div>
          
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">Web</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Security Focus</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">Penetration Testing</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;