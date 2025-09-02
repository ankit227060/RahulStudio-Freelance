/**
 * Portfolio Section Component
 * Gallery with lightbox modal, filtering, and slider functionality for real images
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaTimes, FaFilter, FaImage, FaChevronLeft, FaChevronRight, FaExpand, FaVideo } from 'react-icons/fa';

// Real portfolio data based on actual images
const realPortfolioData = {
  wedding: [
    {
      id: 'w1',
      title: 'Romantic Wedding at Delhi',
      description: 'Beautiful wedding ceremony with traditional and modern elements',
      category: 'wedding',
      type: 'photo',
      imageUrl: '/images/portfolio/wedding/498324732_18314414749229608_6775538456161544262_n.webp',
      featured: true
    },
    {
      id: 'w2',
      title: 'Wedding Ceremony',
      description: 'Sacred moments captured with artistic vision',
      category: 'wedding',
      type: 'photo',
      imageUrl: '/images/portfolio/wedding/498532474_18314414737229608_3574410081489167995_n.webp'
    },
    {
      id: 'w3',
      title: 'Wedding Reception',
      description: 'Joyful celebration moments',
      category: 'wedding',
      type: 'photo',
      imageUrl: '/images/portfolio/wedding/498670267_18314414758229608_6237148287842205768_n.webp'
    },
    {
      id: 'w4',
      title: 'Wedding Rituals',
      description: 'Traditional ceremonies beautifully documented',
      category: 'wedding',
      type: 'photo',
      imageUrl: '/images/portfolio/wedding/499012919_18314414707229608_8648806296701516559_n.webp'
    },
    {
      id: 'w5',
      title: 'Wedding Candid',
      description: 'Natural moments of joy and love',
      category: 'wedding',
      type: 'photo',
      imageUrl: '/images/portfolio/wedding/499369281_18314414716229608_5467983764207128903_n.webp'
    },
    {
      id: 'w6',
      title: 'Wedding Portraits',
      description: 'Elegant couple photography',
      category: 'wedding',
      type: 'photo',
      imageUrl: '/images/portfolio/wedding/499401522_18314414686229608_3713910990493936956_n.webp'
    }
  ],
  prewedding: [
    {
      id: 'p1',
      title: 'Pre-Wedding Love Story',
      description: 'Romantic couple session capturing their love story',
      category: 'prewedding',
      type: 'photo',
      imageUrl: '/images/portfolio/prewedding/483999949_18306865228229608_8105586952742896979_n.webp',
      featured: true
    },
    {
      id: 'p2',
      title: 'Pre-Wedding Outdoor',
      description: 'Beautiful outdoor couple photography',
      category: 'prewedding',
      type: 'photo',
      imageUrl: '/images/portfolio/prewedding/484005282_18306865240229608_7987269210689039483_n.webp'
    }
  ],
  baby: [
    {
      id: 'b1',
      title: 'Adorable Baby Session',
      description: 'Precious moments with newborn photography',
      category: 'baby',
      type: 'photo',
      imageUrl: '/images/portfolio/baby/368170533_231012483260055_5295472922777943944_n.webp',
      featured: true
    },
    {
      id: 'b2',
      title: 'Baby Portrait',
      description: 'Sweet and tender baby photography',
      category: 'baby',
      type: 'photo',
      imageUrl: '/images/portfolio/baby/368176004_690520203095586_9150115141284095064_n.webp'
    }
  ],
  birthday: [
    {
      id: 'birth1',
      title: 'Birthday Celebration',
      description: 'Joyful birthday party documentation',
      category: 'birthday',
      type: 'photo',
      imageUrl: '/images/portfolio/birthday/368199965_2302021513342428_6683709190391963302_n.webp',
      featured: true
    }
  ],
  outdoor: [
    {
      id: 'o1',
      title: 'Outdoor Portrait Session',
      description: 'Natural light outdoor photography',
      category: 'outdoor',
      type: 'photo',
      imageUrl: '/images/portfolio/outdoor/483213485_18306683620229608_2812456358615808969_n.webp',
      featured: true
    }
  ],
};

const Portfolio = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [portfolioItems, setPortfolioItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const filters = [
    { id: 'all', label: 'All Work', icon: '🎯' },
    { id: 'wedding', label: 'Wedding', icon: '💍' },
    { id: 'prewedding', label: 'Pre-Wedding', icon: '💕' },
    { id: 'baby', label: 'Baby Shoot', icon: '👶' },
    { id: 'birthday', label: 'Birthday', icon: '🎉' },
    { id: 'outdoor', label: 'Outdoor', icon: '�' },
    { id: 'team', label: 'Team', icon: '👥' }
  ];

  // Initialize portfolio data
  useEffect(() => {
    // Flatten all categories into a single array
    const allItems = [];
    Object.keys(realPortfolioData).forEach(category => {
      allItems.push(...realPortfolioData[category]);
    });
    
    setPortfolioItems(allItems);
    setFilteredItems(allItems);
    setLoading(false);
  }, []);

  // Filter portfolio items
  const filterItems = (category) => {
    setActiveFilter(category);
    if (category === 'all') {
      setFilteredItems(portfolioItems);
    } else {
      const filtered = portfolioItems.filter(item => item.category === category);
      setFilteredItems(filtered);
    }
  };

  // Open category slider
  const openCategorySlider = (category) => {
    const categoryImages = realPortfolioData[category] || [];
    setSelectedCategory({
      name: category,
      images: categoryImages
    });
    setCurrentSlideIndex(0);
    document.body.style.overflow = 'hidden';
  };

  // Close category slider
  const closeCategorySlider = () => {
    setSelectedCategory(null);
    setCurrentSlideIndex(0);
    document.body.style.overflow = 'auto';
  };

  // Navigate slider
  const nextSlide = () => {
    if (selectedCategory && selectedCategory.images.length > 0) {
      setCurrentSlideIndex((prev) => 
        prev === selectedCategory.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevSlide = () => {
    if (selectedCategory && selectedCategory.images.length > 0) {
      setCurrentSlideIndex((prev) => 
        prev === 0 ? selectedCategory.images.length - 1 : prev - 1
      );
    }
  };

  // Open lightbox modal
  const openModal = (item) => {
    setSelectedItem(item);
    document.body.style.overflow = 'hidden';
  };

  // Close lightbox modal
  const closeModal = () => {
    setSelectedItem(null);
    document.body.style.overflow = 'auto';
  };

  if (loading) {
    return (
      <section id="portfolio" className="portfolio">
        <div className="container">
          <div className="loading-spinner">Loading portfolio...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="portfolio" ref={ref}>
      <div className="container">
        {/* Section Header */}
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">Our Work</h2>
          <p className="section-subtitle">
            A showcase of our finest photography and videography projects
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="portfolio-filters"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {filters.map((filter, index) => (
            <motion.button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => filterItems(filter.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <span className="filter-icon">{filter.icon}</span>
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          className="portfolio-grid"
          layout
        >
          <AnimatePresence mode="wait">
            {filteredItems.map((item, index) => (
              <motion.div
                key={`${item.title}-${index}`}
                className="portfolio-item"
                layout
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -50 }}
                transition={{ 
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -15, 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.98 }}
              >
                <motion.div 
                  className="portfolio-image"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                  />
                  <motion.div 
                    className="portfolio-overlay"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div 
                      className="portfolio-content"
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                    >
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <div className="portfolio-actions">
                        <motion.button
                          className="portfolio-btn view-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            openModal(item);
                          }}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaExpand /> View
                        </motion.button>
                        {realPortfolioData[item.category] && realPortfolioData[item.category].length > 1 && (
                          <motion.button
                            className="portfolio-btn gallery-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              openCategorySlider(item.category);
                            }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <FaImage /> Gallery ({realPortfolioData[item.category].length})
                          </motion.button>
                        )}
                      </div>
                      <div className="portfolio-type">
                        <FaImage className="type-icon" />
                        <span>{item.type}</span>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div
            className="empty-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <FaFilter className="empty-icon" />
            <h3>No items found</h3>
            <p>Try selecting a different filter category</p>
          </motion.div>
        )}
      </div>

      {/* Category Slider Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            className="slider-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCategorySlider}
          >
            <motion.div
              className="slider-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Slider Header */}
              <div className="slider-header">
                <h3>{selectedCategory.name.charAt(0).toUpperCase() + selectedCategory.name.slice(1)} Gallery</h3>
                <motion.button
                  className="slider-close"
                  onClick={closeCategorySlider}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTimes />
                </motion.button>
              </div>

              {/* Slider Content */}
              <div className="slider-content">
                <AnimatePresence mode="wait">
                  {selectedCategory.images.length > 0 && (
                    <motion.div
                      key={currentSlideIndex}
                      className="slider-image-container"
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={selectedCategory.images[currentSlideIndex].imageUrl}
                        alt={selectedCategory.images[currentSlideIndex].title}
                        className="slider-image"
                      />
                      <div className="slider-info">
                        <h4>{selectedCategory.images[currentSlideIndex].title}</h4>
                        <p>{selectedCategory.images[currentSlideIndex].description}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation */}
                {selectedCategory.images.length > 1 && (
                  <>
                    <motion.button
                      className="slider-nav slider-prev"
                      onClick={prevSlide}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaChevronLeft />
                    </motion.button>
                    <motion.button
                      className="slider-nav slider-next"
                      onClick={nextSlide}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaChevronRight />
                    </motion.button>
                  </>
                )}

                {/* Dots Indicator */}
                {selectedCategory.images.length > 1 && (
                  <div className="slider-dots">
                    {selectedCategory.images.map((_, index) => (
                      <motion.button
                        key={index}
                        className={`slider-dot ${index === currentSlideIndex ? 'active' : ''}`}
                        onClick={() => setCurrentSlideIndex(index)}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.8 }}
                      />
                    ))}
                  </div>
                )}

                {/* Counter */}
                <div className="slider-counter">
                  {currentSlideIndex + 1} / {selectedCategory.images.length}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="lightbox-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="lightbox-close" onClick={closeModal}>
                <FaTimes />
              </button>

              <div className="lightbox-content">
                {selectedItem.type === 'video' ? (
                  <video
                    controls
                    autoPlay
                    className="lightbox-video"
                    poster={selectedItem.imageUrl}
                  >
                    <source src={selectedItem.videoUrl} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img
                    src={selectedItem.imageUrl}
                    alt={selectedItem.title}
                    className="lightbox-image"
                  />
                )}

                <div className="lightbox-info">
                  <h3>{selectedItem.title}</h3>
                  <p>{selectedItem.description}</p>
                  <div className="lightbox-meta">
                    <span className="meta-type">
                      {selectedItem.type === 'video' ? <FaVideo /> : <FaImage />}
                      {selectedItem.type}
                    </span>
                    <span className="meta-category">
                      {selectedItem.category}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;