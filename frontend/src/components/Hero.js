/**
 * Hero Section Component
 * Full-width banner with background image/video and call-to-action
 */

import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaCamera, FaArrowRight } from 'react-icons/fa';

const Hero = () => {
  // Scroll to contact section
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="home" className="hero">
      {/* Background Video/Image */}
      <div className="hero-background">
        <div className="hero-overlay"></div>
        {/* You can replace this with actual video */}
        <img 
          src="/images/hero-bg.jpg" 
          alt="Wedding Photography Background"
          className="hero-bg-image"
        />
      </div>

      {/* Hero Content */}
      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              duration: 1.2, 
              delay: 0.5,
              type: "spring",
              stiffness: 100
            }}
          >
            Capture Your Memories
          </motion.h1>
          
          <motion.h2
            className="hero-subtitle"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ 
              duration: 1, 
              delay: 0.8,
              type: "spring",
              stiffness: 120
            }}
          >
            with RahulStudio
          </motion.h2>
          
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
          >
            Professional Photography & Videography Services for your special moments.
            Creating timeless memories with artistic excellence and passion.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <motion.button
              className="btn btn-primary hero-cta"
              onClick={scrollToContact}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              whileHover={{ 
                scale: 1.08, 
                y: -3,
                boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <FaCamera className="btn-icon" />
              <span>Contact for Booking</span>
              <FaArrowRight className="btn-arrow" />
            </motion.button>
            
            <motion.a
              href="#portfolio"
              className="btn btn-secondary"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 1.7 }}
              whileHover={{ 
                scale: 1.05, 
                y: -2,
                boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('portfolio').scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
            >
              <FaPlay className="btn-icon" />
              <span>Check Out Work</span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="hero-floating-elements"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <motion.div
            className="floating-element floating-camera"
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            📸
          </motion.div>
          
          <motion.div
            className="floating-element floating-heart"
            animate={{ 
              y: [0, -15, 0],
              x: [0, 10, 0]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          >
            💕
          </motion.div>
          
          <motion.div
            className="floating-element floating-video"
            animate={{ 
              y: [0, -25, 0],
              rotate: [0, -5, 0]
            }}
            transition={{ 
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2
            }}
          >
            🎬
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;