/**
 * Theme Context for managing multiple themes
 * Provides theme switching functionality across the application
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Define 5 different themes
export const themes = {
  default: {
    name: 'Classic',
    icon: '🎨',
    primary: '#667eea',
    secondary: '#764ba2',
    accent: '#f093fb',
    background: '#ffffff',
    surface: '#f8f9fa',
    text: '#2c3e50',
    textSecondary: '#6c757d',
    border: '#e9ecef',
    shadow: 'rgba(0, 0, 0, 0.1)',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  dark: {
    name: 'Dark Pro',
    icon: '🌙',
    primary: '#bb86fc',
    secondary: '#03dac6',
    accent: '#cf6679',
    background: '#121212',
    surface: '#1e1e1e',
    text: '#ffffff',
    textSecondary: '#a0a0a0',
    border: '#333333',
    shadow: 'rgba(255, 255, 255, 0.1)',
    gradient: 'linear-gradient(135deg, #bb86fc 0%, #03dac6 100%)'
  },
  sunset: {
    name: 'Sunset',
    icon: '🌅',
    primary: '#ff6b6b',
    secondary: '#ffa726',
    accent: '#ffcc02',
    background: '#fff8f0',
    surface: '#ffeaa7',
    text: '#2d3436',
    textSecondary: '#636e72',
    border: '#fdcb6e',
    shadow: 'rgba(255, 107, 107, 0.2)',
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ffa726 100%)'
  },
  ocean: {
    name: 'Ocean',
    icon: '🌊',
    primary: '#0984e3',
    secondary: '#00b894',
    accent: '#00cec9',
    background: '#f0f8ff',
    surface: '#e3f2fd',
    text: '#1e3a8a',
    textSecondary: '#475569',
    border: '#bfdbfe',
    shadow: 'rgba(9, 132, 227, 0.2)',
    gradient: 'linear-gradient(135deg, #0984e3 0%, #00b894 100%)'
  },
  forest: {
    name: 'Forest',
    icon: '🌲',
    primary: '#27ae60',
    secondary: '#2ecc71',
    accent: '#f39c12',
    background: '#f8fff8',
    surface: '#e8f5e8',
    text: '#1b4332',
    textSecondary: '#52796f',
    border: '#a7f3d0',
    shadow: 'rgba(39, 174, 96, 0.2)',
    gradient: 'linear-gradient(135deg, #27ae60 0%, #2ecc71 100%)'
  }
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('default');
  
  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('rahulstudio-theme');
    if (savedTheme && themes[savedTheme]) {
      setCurrentTheme(savedTheme);
    }
  }, []);

  // Apply theme to CSS variables
  useEffect(() => {
    const theme = themes[currentTheme];
    const root = document.documentElement;
    
    Object.entries(theme).forEach(([key, value]) => {
      if (key !== 'name' && key !== 'icon') {
        root.style.setProperty(`--theme-${key}`, value);
      }
    });
    
    // Save to localStorage
    localStorage.setItem('rahulstudio-theme', currentTheme);
  }, [currentTheme]);

  const switchTheme = (themeName) => {
    if (themes[themeName]) {
      setCurrentTheme(themeName);
    }
  };

  const getNextTheme = () => {
    const themeKeys = Object.keys(themes);
    const currentIndex = themeKeys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    return themeKeys[nextIndex];
  };

  const value = {
    currentTheme,
    themes,
    switchTheme,
    getNextTheme,
    theme: themes[currentTheme]
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};