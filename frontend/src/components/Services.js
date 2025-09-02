/**
 * Services Section Component
 * Display all photography and videography services in cards
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaCheck, FaClock, FaArrowRight } from 'react-icons/fa';
import axios from 'axios';

const Services = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch services from API
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await axios.get('/api/services');
        setServices(response.data.data);
      } catch (error) {
        console.error('Error fetching services:', error);
        // Fallback to static data if API fails
        setServices([
          {
            id: 1,
            title: 'Wedding Photography',
            description: 'Capture the magic of your special day with our professional wedding photography services. Every precious moment preserved forever.',
            icon: '💍',
            features: ['Professional photographer', 'High-resolution images', 'Same-day highlights', 'Photo album', 'Online gallery'],
            duration: 'Full day coverage'
          },
          {
            id: 2,
            title: 'Pre-Wedding Shoot',
            description: 'Create beautiful memories before your big day with our romantic pre-wedding photography sessions in stunning locations.',
            icon: '💕',
            features: ['Location scouting', 'Costume suggestions', 'Professional editing', 'Digital gallery', 'Print-ready images'],
            duration: '4-6 hours'
          },
          {
            id: 3,
            title: 'Event Photography',
            description: 'Professional coverage of your special events, celebrations, and corporate gatherings with artistic flair.',
            icon: '🎉',
            features: ['Event coverage', 'Candid shots', 'Group photos', 'Fast delivery', 'Multiple formats'],
            duration: 'Event duration'
          },
          {
            id: 4,
            title: 'Portrait Sessions',
            description: 'Stunning individual and family portraits that capture personality and emotion in every frame.',
            icon: '👤',
            features: ['Studio/outdoor options', 'Professional lighting', 'Wardrobe guidance', 'Retouched images', 'Multiple poses'],
            duration: '2-3 hours'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section id="services" className="services">
        <div className="container">
          <div className="loading-spinner">Loading services...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="services" className="services" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Professional photography and videography services for every special moment
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.05, 
                y: -15,
                boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Service Icon */}
              <motion.div
                className="service-icon"
                whileHover={{ 
                  scale: 1.3, 
                  rotate: [0, -10, 10, -10, 0],
                  transition: { duration: 0.6 }
                }}
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
              >
                {service.icon}
              </motion.div>

              {/* Service Content */}
              <motion.div 
                className="service-content"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
              >
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>

                {/* Service Features */}
                <div className="service-features">
                  {service.features && service.features.map((feature, idx) => (
                    <motion.div 
                      key={idx} 
                      className="service-feature"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.1 + idx * 0.1 + 0.6 }}
                      whileHover={{ x: 5, transition: { duration: 0.2 } }}
                    >
                      <FaCheck className="feature-check" />
                      <span>{feature}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Service Duration */}
                <motion.div 
                  className="service-duration"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.8 }}
                >
                  <FaClock className="duration-icon" />
                  <span>{service.duration}</span>
                </motion.div>

                {/* Contact Button */}
                <motion.button
                  className="btn btn-primary service-btn"
                  onClick={scrollToContact}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 + 1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Contact for Booking</span>
                  <FaArrowRight className="btn-icon" />
                </motion.button>
              </motion.div>

              {/* Hover Effect Overlay */}
              <div className="service-overlay"></div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="services-cta"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          whileHover={{ y: -5, transition: { duration: 0.3 } }}
        >
          <h3>Need Something Custom?</h3>
          <p>
            Don't see exactly what you're looking for? We offer customized photography 
            and videography packages tailored to your specific needs and vision.
          </p>
          <motion.button
            className="btn btn-secondary"
            onClick={scrollToContact}
            whileHover={{ 
              scale: 1.05, 
              y: -2,
              boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Contact Us</span>
            <FaArrowRight className="btn-icon" />
          </motion.button>
        </motion.div>

        {/* Service Categories */}
        <motion.div
          className="service-categories"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <h3>Service Categories</h3>
          <div className="categories-grid">
            {[
              { icon: '🎬', title: 'Videography', desc: 'Cinematic videos, wedding films, event coverage' },
              { icon: '📸', title: 'Photography', desc: 'Portrait, wedding, event, and lifestyle photography' },
              { icon: '✂️', title: 'Post-Production', desc: 'Video editing, photo retouching, album design' },
              { icon: '🎯', title: 'Specialized', desc: 'Baby shoots, cultural events, corporate photography' }
            ].map((category, idx) => (
              <motion.div 
                key={idx}
                className="category-card"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + idx * 0.1 }}
                whileHover={{ 
                  scale: 1.05, 
                  y: -10,
                  boxShadow: "0 15px 30px rgba(0,0,0,0.1)",
                  transition: { duration: 0.3 }
                }}
              >
                <motion.div 
                  className="category-icon"
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: [0, -10, 10, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {category.icon}
                </motion.div>
                <h4>{category.title}</h4>
                <p>{category.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;