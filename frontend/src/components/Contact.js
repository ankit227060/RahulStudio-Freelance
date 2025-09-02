/**
 * Contact Section Component
 * Contact form with validation and Google Maps integration
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaInstagram, 
  FaPaperPlane,
  FaCheck,
  FaExclamationTriangle 
} from 'react-icons/fa';
import axios from 'axios';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    typeOfShoot: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    loading: false,
    success: false,
    error: null
  });

  const shootTypes = [
    'Wedding Photography',
    'Pre-Wedding Shoot',
    'Event Photography',
    'Portrait Session',
    'Cinematic Video',
    'Video Editing',
    'Photo Album Design',
    'Baby Photo Shoot',
    'Corporate Photography',
    'Birthday Photography',
    'Custom Package',
    'Other'
  ];

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (formStatus.error) {
      setFormStatus({ ...formStatus, error: null });
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, success: false, error: null });

    try {
      const response = await axios.post('/api/contact', formData);
      
      if (response.data.success) {
        setFormStatus({ loading: false, success: true, error: null });
        setFormData({
          name: '',
          email: '',
          phone: '',
          typeOfShoot: '',
          message: ''
        });
      }
    } catch (error) {
      setFormStatus({
        loading: false,
        success: false,
        error: error.response?.data?.message || 'Failed to send message. Please try again.'
      });
    }
  };

  const contactInfo = [
    {
      icon: FaPhone,
      title: 'Phone Numbers',
      details: ['9560259282', '8383977150'],
      links: ['tel:+919560259282', 'tel:+918383977150']
    },
    {
      icon: FaEnvelope,
      title: 'Email',
      details: ['rahulstudio230@gmail.com'],
      links: ['mailto:rahulstudio230@gmail.com']
    },
    {
      icon: FaMapMarkerAlt,
      title: 'Address',
      details: ['Rz 8 A Uggarsain park', 'Dichaon Road, Delhi 110043'],
      links: ['https://maps.google.com/?q=Rz+8+A+Uggarsain+park+Dichaon+Road+Delhi+110043']
    },
    {
      icon: FaInstagram,
      title: 'Instagram',
      details: ['@rahulstudio09'],
      links: ['https://www.instagram.com/rahulstudio09/']
    }
  ];

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to capture your special moments? Let's discuss your photography needs
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Form */}
          <motion.div
            className="contact-form-container"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3>Send us a Message</h3>
            
            <motion.form 
              onSubmit={handleSubmit} 
              className="contact-form"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="form-row">
                <motion.div 
                  className="form-group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 }}
                >
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                  />
                </motion.div>

                <motion.div 
                  className="form-group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.6 }}
                >
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                  />
                </motion.div>
              </div>

              <div className="form-row">
                <motion.div 
                  className="form-group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Enter 10-digit phone number"
                    pattern="[0-9]{10}"
                  />
                </motion.div>

                <motion.div 
                  className="form-group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.8 }}
                >
                  <label htmlFor="typeOfShoot">Type of Shoot *</label>
                  <select
                    id="typeOfShoot"
                    name="typeOfShoot"
                    value={formData.typeOfShoot}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select service type</option>
                    {shootTypes.map((type, index) => (
                      <option key={index} value={type}>{type}</option>
                    ))}
                  </select>
                </motion.div>
              </div>

              <motion.div 
                className="form-group"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.9 }}
              >
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Tell us about your requirements, preferred dates, location, etc."
                ></textarea>
              </motion.div>

              {/* Form Status Messages */}
              {formStatus.success && (
                <motion.div
                  className="form-message success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <FaCheck className="message-icon" />
                  <span>Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.</span>
                </motion.div>
              )}

              {formStatus.error && (
                <motion.div
                  className="form-message error"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <FaExclamationTriangle className="message-icon" />
                  <span>{formStatus.error}</span>
                </motion.div>
              )}

              <motion.button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={formStatus.loading}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.0 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {formStatus.loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <FaPaperPlane className="btn-icon" />
                    Send Message
                  </>
                )}
              </motion.button>
            </motion.form>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3>Contact Information</h3>
            
            <div className="contact-cards">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  className="contact-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                >
                  <info.icon className="contact-icon" />
                  <h4>{info.title}</h4>
                  <div className="contact-details">
                    {info.details.map((detail, idx) => (
                      <a
                        key={idx}
                        href={info.links[idx]}
                        target={info.title === 'Instagram' ? '_blank' : '_self'}
                        rel={info.title === 'Instagram' ? 'noopener noreferrer' : ''}
                      >
                        {detail}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Google Map */}
            <motion.div
              className="map-container"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1 }}
            >
              <h4>Find Us</h4>
              <div className="map-wrapper">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.404089781169!2d77.04721531508084!3d28.616015682451047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b1b1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sUggarsain%20Park%2C%20Dichaon%20Kalan%2C%20Delhi%20110043!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="RahulStudio Location"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;