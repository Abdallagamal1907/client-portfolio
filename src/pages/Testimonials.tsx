import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { MessageSquare, Star } from 'lucide-react';
import { slideUp } from '../animations/variants';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import 'swiper/css';
import 'swiper/css/pagination';

const Testimonials: React.FC = () => {
  const { ref, isIntersecting } = useIntersectionObserver({ triggerOnce: false });

  const testimonials = [
    {
      name: "Ahmed Hassan",
      position: "Computer Science Student",
      company: "MTI University",
      message: "Abdelrahman is a dedicated student who shows great promise in cybersecurity. His curiosity and willingness to learn makes him stand out.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg"
    },
    {
      name: "Dr. Sarah Mohamed",
      position: "Professor",
      company: "MTI University",
      message: "One of the most promising students I've taught. His passion for web security and development is evident in his work.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg"
    },
    {
      name: "Omar Ali",
      position: "Study Partner",
      company: "MTI University",
      message: "Working with Abdelrahman on projects has been great. He brings fresh ideas and is always eager to tackle challenging problems.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg"
    },
    {
      name: "Fatma Ibrahim",
      position: "Classmate",
      company: "MTI University",
      message: "Abdelrahman has a natural talent for explaining complex security concepts in simple terms. He's going to be a great cybersecurity professional.",
      rating: 5,
      avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg"
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        size={16}
        className={`${
          index < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section 
      id="testimonials" 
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
            <MessageSquare className="w-8 h-8 text-primary-600 mr-3" />
            <h2 className="text-4xl font-bold">What People Say</h2>
          </div>
          <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Feedback from classmates, professors, and study partners
          </p>
        </motion.div>

        <motion.div
          variants={slideUp}
          initial="hidden"
          animate={isIntersecting ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={30}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
              bulletClass: 'swiper-pagination-bullet custom-bullet',
              bulletActiveClass: 'swiper-pagination-bullet-active custom-bullet-active',
            }}
            loop={true}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 2 }
            }}
            className="testimonials-swiper pb-12"
          >
            {testimonials.map((testimonial, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow-lg h-full"
                >
                  <div className="flex items-center mb-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4"
                      loading="lazy"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {testimonial.position}
                      </p>
                      <p className="text-xs text-primary-600">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex mb-4">
                    {renderStars(testimonial.rating)}
                  </div>

                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed italic">
                    "{testimonial.message}"
                  </p>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>

      <style>{`
        .custom-bullet {
          background: #9ca3af;
          width: 12px;
          height: 12px;
          opacity: 1;
        }
        .custom-bullet-active {
          background: #3b82f6;
        }
        .testimonials-swiper .swiper-slide {
          height: auto;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;