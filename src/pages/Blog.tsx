import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import { slideUp, zoomIn } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

const Blog: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const blogPosts = [
    {
      title: "Getting Started with Web Security",
      excerpt: "Essential concepts every developer should know about web application security and common vulnerabilities.",
      date: "2024-01-15",
      category: "Security",
      image: "https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg",
      readTime: "5 min read"
    },
    {
      title: "My Journey into Cybersecurity",
      excerpt: "How I transitioned from general computer science to specializing in web penetration testing.",
      date: "2024-01-10",
      category: "Personal",
      image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg",
      readTime: "4 min read"
    },
    {
      title: "OWASP Top 10 Explained",
      excerpt: "A beginner-friendly breakdown of the most critical web application security risks according to OWASP.",
      date: "2024-01-05",
      category: "Security",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
      readTime: "7 min read"
    },
    {
      title: "Building Secure React Applications",
      excerpt: "Best practices for implementing security measures in React applications from the ground up.",
      date: "2023-12-28",
      category: "Development",
      image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
      readTime: "6 min read"
    },
    {
      title: "Penetration Testing Tools Overview",
      excerpt: "A comprehensive guide to essential tools used in web penetration testing including Burp Suite and Kali Linux.",
      date: "2023-12-20",
      category: "Tools",
      image: "https://images.pexels.com/photos/1181354/pexels-photo-1181354.jpeg",
      readTime: "8 min read"
    },
    {
      title: "Why Security Matters in Web Development",
      excerpt: "Understanding the importance of security-first development and how to integrate security into your workflow.",
      date: "2023-12-15",
      category: "Security",
      image: "https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg",
      readTime: "5 min read"
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <section 
      id="blog" 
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
            <h2 className="text-4xl font-bold">Latest Blog Posts</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Sharing my learning journey, insights, and knowledge about cybersecurity and web development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={index}
              variants={zoomIn}
              initial="hidden"
              animate={isIntersecting ? "visible" : "hidden"}
              transition={{ delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              className="bg-gray-50 dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover transform hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-primary-600 text-white px-3 py-1 text-xs rounded-full font-semibold">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-3">
                  <Calendar size={16} className="mr-2" />
                  <span>{formatDate(post.date)}</span>
                  <span className="mx-2">•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 hover:text-primary-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="flex items-center text-primary-600 font-semibold cursor-pointer"
                >
                  <span className="mr-2">Continue Reading</span>
                  <ArrowRight size={16} />
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;