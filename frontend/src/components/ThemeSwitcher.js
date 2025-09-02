/**
 * ThemeSwitcher Component
 * Advanced theme switching with beautiful UI design
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { FaPalette, FaTimes } from 'react-icons/fa';

const ThemeSwitcher = () => {
  const { currentTheme, themes, switchTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const handleThemeSelect = (themeName) => {
    switchTheme(themeName);
    setIsOpen(false);
  };

  return (
    <>
      {/* Theme Trigger Button */}
      <motion.button
        className="theme-switcher-trigger"
        onClick={() => setIsOpen(true)}
        whileHover={{ 
          scale: 1.05,
          boxShadow: "0 8px 32px rgba(0,0,0,0.2)"
        }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="theme-icon-container"
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.5 }}
        >
          <FaPalette className="theme-icon" />
        </motion.div>
        <span className="theme-text">Themes</span>
        <div className="theme-indicator">
          <span className="theme-emoji">{themes[currentTheme].icon}</span>
        </div>
      </motion.button>

      {/* Theme Selector Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="theme-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              className="theme-modal"
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 25 
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="theme-modal-header">
                <h3>Choose Your Theme</h3>
                <motion.button
                  className="theme-close-btn"
                  onClick={() => setIsOpen(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTimes />
                </motion.button>
              </div>

              {/* Theme Options */}
              <div className="theme-options">
                {Object.entries(themes).map(([key, theme], index) => (
                  <motion.div
                    key={key}
                    className={`theme-option ${currentTheme === key ? 'active' : ''}`}
                    onClick={() => handleThemeSelect(key)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ 
                      scale: 1.02,
                      y: -2,
                      boxShadow: `0 8px 25px ${theme.shadow}`
                    }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Theme Preview */}
                    <div className="theme-preview">
                      <div 
                        className="theme-gradient"
                        style={{ background: theme.gradient }}
                      />
                      <div className="theme-colors">
                        <span 
                          className="color-dot"
                          style={{ backgroundColor: theme.primary }}
                        />
                        <span 
                          className="color-dot"
                          style={{ backgroundColor: theme.secondary }}
                        />
                        <span 
                          className="color-dot"
                          style={{ backgroundColor: theme.accent }}
                        />
                      </div>
                    </div>

                    {/* Theme Info */}
                    <div className="theme-info">
                      <div className="theme-name">
                        <span className="theme-emoji">{theme.icon}</span>
                        <span>{theme.name}</span>
                      </div>
                      {currentTheme === key && (
                        <motion.div
                          className="active-indicator"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring" }}
                        >
                          ✓
                        </motion.div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="theme-modal-footer">
                <p>Choose a theme that reflects your style</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ThemeSwitcher;