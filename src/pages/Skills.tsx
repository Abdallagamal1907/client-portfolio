import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Code, Shield, Users } from 'lucide-react';
import { slideUp } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import 'swiper/css';
import 'swiper/css/pagination';

const Skills: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      skills: [
        { name: "HTML", level: 90, color: "bg-orange-500" },
        { name: "CSS", level: 85, color: "bg-blue-500" },
        { name: "JavaScript", level: 80, color: "bg-yellow-500" },
        { name: "React", level: 75, color: "bg-cyan-500" },
        { name: "TypeScript", level: 70, color: "bg-blue-600" },
        { name: "Git/GitHub", level: 85, color: "bg-gray-600" }
      ]
    },
    {
      title: "Security Skills",
      icon: Shield,
      skills: [
        { name: "Web Penetration Testing", level: 60, color: "bg-red-500" },
        { name: "Burp Suite", level: 65, color: "bg-orange-600" },
        { name: "Kali Linux", level: 55, color: "bg-green-600" },
        { name: "OWASP Top 10", level: 70, color: "bg-purple-500" },
        { name: "Vulnerability Assessment", level: 50, color: "bg-red-600" }
      ]
    },
    {
      title: "Soft Skills",
      icon: Users,
      skills: [
        { name: "Problem Solving", level: 90, color: "bg-green-500" },
        { name: "Team Collaboration", level: 85, color: "bg-blue-500" },
        { name: "Quick Learner", level: 95, color: "bg-purple-500" },
        { name: "Communication", level: 80, color: "bg-indigo-500" },
        { name: "Adaptability", level: 88, color: "bg-pink-500" }
      ]
    }
  ];

  const techIcons = [
    { name: "HTML", icon: "🔥", color: "text-orange-500" },
    { name: "CSS", icon: "🎨", color: "text-blue-500" },
    { name: "JavaScript", icon: "⚡", color: "text-yellow-500" },
    { name: "React", icon: "⚛️", color: "text-cyan-500" },
    { name: "TypeScript", icon: "💎", color: "text-blue-600" },
    { name: "Git", icon: "🔧", color: "text-gray-600" },
    { name: "Burp Suite", icon: "🛡️", color: "text-orange-600" },
    { name: "Kali Linux", icon: "🐉", color: "text-green-600" }
  ];

  return (
    <section 
      id="skills" 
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
            <Code className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">Skills & Technologies</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Technologies and skills I'm currently working with and learning
          </p>
        </motion.div>

        {/* Tech Icons Carousel */}
        <motion.div
          variants={slideUp}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="mb-16"
        >
          <Swiper
            modules={[Autoplay]}
            slidesPerView={4}
            spaceBetween={30}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              1024: { slidesPerView: 6 }
            }}
            className="tech-swiper"
          >
            {techIcons.map((tech, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="flex flex-col items-center p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg"
                >
                  <div className={`text-4xl mb-2`}>{tech.icon}</div>
                  <p className="text-sm font-semibold text-center">{tech.name}</p>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={slideUp}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.2 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg"
            >
              <div className="flex items-center mb-6">
                <category.icon className="w-6 h-6 text-primary-600 mr-3" />
                <h3 className="text-xl font-bold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isIntersecting ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        className={`h-2 rounded-full ${skill.color}`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .tech-swiper .swiper-slide {
          height: auto;
        }
      `}</style>
    </section>
  );
};

export default Skills;