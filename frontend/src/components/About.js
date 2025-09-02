/**
 * About Section Component
 * Information about RahulStudio and services overview
 */

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCamera, FaVideo, FaHeart, FaStar, FaAward, FaUsers } from 'react-icons/fa';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const services = [
    { icon: '💍', name: 'Wedding Photography', description: 'Capturing your special day' },
    { icon: '💕', name: 'Pre-Wedding Shoots', description: 'Romantic couple sessions' },
    { icon: '🎬', name: 'Cinematic Videos', description: 'Movie-like storytelling' },
    { icon: '👶', name: 'Baby Photography', description: 'Precious moments with little ones' },
    { icon: '🎉', name: 'Special Events', description: 'Birthdays, celebrations & more' },
    { icon: '🙏', name: 'Cultural Events', description: 'Jagran and religious ceremonies' }
  ];

  const stats = [
    { icon: FaCamera, number: '500+', label: 'Happy Clients' },
    { icon: FaVideo, number: '200+', label: 'Wedding Films' },
    { icon: FaAward, number: '5+', label: 'Years Experience' },
    { icon: FaStar, number: '4.9', label: 'Average Rating' }
  ];

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">About RahulStudio</h2>
          <p className="section-subtitle">
            Creating beautiful memories through professional photography and videography
          </p>
        </motion.div>

        {/* About Content */}
        <div className="about-content">
          {/* About Text */}
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Your Story, Our Passion</h3>
            <p>
              At RahulStudio, we believe every moment is precious and deserves to be captured 
              with perfection. With over 5 years of experience in photography and videography, 
              we specialize in creating timeless memories that you'll cherish forever.
            </p>
            <p>
              Our team is passionate about storytelling through visual art. We don't just take 
              pictures; we capture emotions, create narratives, and preserve the essence of 
              your special moments with artistic excellence and technical precision.
            </p>
            
            <div className="about-features">
              <div className="feature">
                <FaHeart className="feature-icon" />
                <span>Passionate about perfection</span>
              </div>
              <div className="feature">
                <FaUsers className="feature-icon" />
                <span>Client-focused approach</span>
              </div>
              <div className="feature">
                <FaStar className="feature-icon" />
                <span>Premium quality results</span>
              </div>
            </div>
          </motion.div>

          {/* About Image */}
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img src="/images/portfolio/team/346927590_928746541687018_6304228754950486557_n.webp" alt="RahulStudio Team" />
            <div className="image-overlay">
              <FaCamera className="overlay-icon" />
            </div>
          </motion.div>
        </div>

        {/* Services Grid */}
        <motion.div
          className="services-overview"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h3>Our Expertise</h3>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="service-icon">{service.icon}</div>
                <h4>{service.name}</h4>
                <p>{service.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="stats-section"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
                whileHover={{ scale: 1.1 }}
              >
                <stat.icon className="stat-icon" />
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;