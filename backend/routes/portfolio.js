/**
 * Portfolio routes - handles portfolio-related API endpoints
 */

const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');

// Sample portfolio data (will be seeded to database)
const samplePortfolio = [
  {
    title: 'Romantic Wedding at Delhi',
    description: 'A beautiful wedding ceremony captured with cinematic excellence',
    category: 'wedding',
    type: 'photo',
    imageUrl: '/images/portfolio/wedding1.jpg',
    tags: ['wedding', 'ceremony', 'bride', 'groom'],
    featured: true,
    order: 1
  },
  {
    title: 'Pre-Wedding Love Story',
    description: 'Capturing the love story before the big day',
    category: 'pre-wedding',
    type: 'photo',
    imageUrl: '/images/portfolio/prewedding1.jpg',
    tags: ['pre-wedding', 'couple', 'romance'],
    featured: true,
    order: 2
  },
  {
    title: 'Cinematic Wedding Film',
    description: 'A movie-like documentation of the wedding day',
    category: 'wedding',
    type: 'video',
    imageUrl: '/images/portfolio/wedding-video-thumb.jpg',
    videoUrl: '/videos/wedding-cinematic.mp4',
    tags: ['wedding', 'cinematic', 'video'],
    featured: true,
    order: 3
  },
  {
    title: 'Baby\'s First Photoshoot',
    description: 'Adorable newborn photography session',
    category: 'baby-shoot',
    type: 'photo',
    imageUrl: '/images/portfolio/baby1.jpg',
    tags: ['baby', 'newborn', 'family'],
    featured: false,
    order: 4
  },
  {
    title: 'Outdoor Couple Session',
    description: 'Beautiful outdoor photography in natural settings',
    category: 'outdoor',
    type: 'photo',
    imageUrl: '/images/portfolio/outdoor1.jpg',
    tags: ['outdoor', 'couple', 'nature'],
    featured: false,
    order: 5
  },
  {
    title: 'Birthday Celebration',
    description: 'Joyful birthday party documentation',
    category: 'birthday',
    type: 'photo',
    imageUrl: '/images/portfolio/birthday1.jpg',
    tags: ['birthday', 'celebration', 'party'],
    featured: false,
    order: 6
  }
];

/**
 * GET /api/portfolio
 * Get all portfolio items with optional filtering
 */
router.get('/', async (req, res) => {
  try {
    const { category, type, featured, limit = 20, page = 1 } = req.query;
    
    // Build query object
    let query = { active: true };
    
    if (category) {
      query.category = category;
    }
    
    if (type) {
      query.type = type;
    }
    
    if (featured !== undefined) {
      query.featured = featured === 'true';
    }
    
    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // For now, return sample data since database might not be seeded
    let portfolioItems = samplePortfolio;
    
    // Apply filters to sample data
    if (category) {
      portfolioItems = portfolioItems.filter(item => item.category === category);
    }
    
    if (type) {
      portfolioItems = portfolioItems.filter(item => item.type === type);
    }
    
    if (featured !== undefined) {
      portfolioItems = portfolioItems.filter(item => item.featured === (featured === 'true'));
    }
    
    // Apply pagination
    const total = portfolioItems.length;
    portfolioItems = portfolioItems.slice(skip, skip + parseInt(limit));
    
    res.status(200).json({
      success: true,
      message: 'Portfolio items fetched successfully',
      data: portfolioItems,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch portfolio items',
      error: error.message
    });
  }
});

/**
 * GET /api/portfolio/featured
 * Get featured portfolio items
 */
router.get('/featured', async (req, res) => {
  try {
    const featuredItems = samplePortfolio.filter(item => item.featured);
    
    res.status(200).json({
      success: true,
      message: 'Featured portfolio items fetched successfully',
      data: featuredItems,
      total: featuredItems.length
    });
  } catch (error) {
    console.error('Error fetching featured portfolio:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch featured portfolio items',
      error: error.message
    });
  }
});

/**
 * GET /api/portfolio/categories
 * Get all available categories
 */
router.get('/categories', (req, res) => {
  try {
    const categories = [
      { value: 'wedding', label: 'Wedding', count: samplePortfolio.filter(p => p.category === 'wedding').length },
      { value: 'pre-wedding', label: 'Pre-Wedding', count: samplePortfolio.filter(p => p.category === 'pre-wedding').length },
      { value: 'cinematic', label: 'Cinematic', count: samplePortfolio.filter(p => p.category === 'cinematic').length },
      { value: 'baby-shoot', label: 'Baby Shoot', count: samplePortfolio.filter(p => p.category === 'baby-shoot').length },
      { value: 'birthday', label: 'Birthday', count: samplePortfolio.filter(p => p.category === 'birthday').length },
      { value: 'jagran', label: 'Jagran', count: samplePortfolio.filter(p => p.category === 'jagran').length },
      { value: 'outdoor', label: 'Outdoor', count: samplePortfolio.filter(p => p.category === 'outdoor').length },
      { value: 'other', label: 'Other', count: samplePortfolio.filter(p => p.category === 'other').length }
    ];
    
    res.status(200).json({
      success: true,
      message: 'Categories fetched successfully',
      data: categories
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch categories',
      error: error.message
    });
  }
});

/**
 * POST /api/portfolio/seed
 * Seed sample portfolio data to database (development only)
 */
router.post('/seed', async (req, res) => {
  try {
    // Only allow in development environment
    if (process.env.NODE_ENV === 'production') {
      return res.status(403).json({
        success: false,
        message: 'Seeding not allowed in production'
      });
    }
    
    // Clear existing portfolio items
    await Portfolio.deleteMany({});
    
    // Insert sample data
    const seededItems = await Portfolio.insertMany(samplePortfolio);
    
    res.status(201).json({
      success: true,
      message: 'Portfolio data seeded successfully',
      data: seededItems,
      total: seededItems.length
    });
  } catch (error) {
    console.error('Error seeding portfolio:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to seed portfolio data',
      error: error.message
    });
  }
});

module.exports = router;