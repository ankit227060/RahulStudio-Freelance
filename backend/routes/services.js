/**
 * Services routes - handles all service-related API endpoints
 */

const express = require('express');
const router = express.Router();

// Static services data (can be moved to database if needed)
const services = [
  {
    id: 1,
    title: 'Special Wedding Shoot',
    description: 'Capture the magic of your special day with our professional wedding photography services. We ensure every precious moment is beautifully documented.',
    icon: '💍',
    price: 'Starting from ₹25,000',
    features: ['Professional photographer', 'High-resolution images', 'Same-day highlights', 'Photo album'],
    duration: 'Full day coverage'
  },
  {
    id: 2,
    title: 'Pre-Wedding Shoot',
    description: 'Create beautiful memories before your big day with our romantic pre-wedding photography sessions in stunning locations.',
    icon: '💕',
    price: 'Starting from ₹15,000',
    features: ['Location scouting', 'Costume suggestions', 'Professional editing', 'Digital gallery'],
    duration: '4-6 hours'
  },
  {
    id: 3,
    title: 'Wedding Video + Photo Shoot',
    description: 'Complete wedding coverage combining both photography and videography for a comprehensive documentation of your special day.',
    icon: '🎬',
    price: 'Starting from ₹40,000',
    features: ['Dual coverage', 'Cinematic video', 'Photo highlights', 'Professional editing'],
    duration: 'Full day coverage'
  },
  {
    id: 4,
    title: 'Cinematic Video',
    description: 'Create movie-like videos with professional cinematography, storytelling, and high-end post-production.',
    icon: '🎥',
    price: 'Starting from ₹20,000',
    features: ['4K recording', 'Drone shots', 'Color grading', 'Background music'],
    duration: 'As per requirement'
  },
  {
    id: 5,
    title: 'Video Editing',
    description: 'Professional video editing services to transform your raw footage into polished, engaging content.',
    icon: '✂️',
    price: 'Starting from ₹5,000',
    features: ['Color correction', 'Audio sync', 'Transitions', 'Title graphics'],
    duration: '3-5 days'
  },
  {
    id: 6,
    title: 'Photo Album',
    description: 'Beautiful printed photo albums with premium quality paper and professional layout design.',
    icon: '📚',
    price: 'Starting from ₹8,000',
    features: ['Premium paper', 'Custom design', 'Multiple sizes', 'Fast delivery'],
    duration: '7-10 days'
  },
  {
    id: 7,
    title: 'Outdoor Photo Shoot',
    description: 'Professional outdoor photography sessions in natural settings, perfect for portraits and lifestyle shoots.',
    icon: '🌿',
    price: 'Starting from ₹10,000',
    features: ['Location flexibility', 'Natural lighting', 'Wardrobe guidance', 'Edited photos'],
    duration: '2-3 hours'
  },
  {
    id: 8,
    title: 'Baby Photo Shoot',
    description: 'Gentle and safe photography sessions to capture precious moments of your little ones with patience and care.',
    icon: '👶',
    price: 'Starting from ₹12,000',
    features: ['Baby-safe environment', 'Props included', 'Parent involvement', 'Quick delivery'],
    duration: '1-2 hours'
  },
  {
    id: 9,
    title: 'Jagran',
    description: 'Spiritual and cultural event photography to document religious ceremonies and community gatherings.',
    icon: '🙏',
    price: 'Starting from ₹8,000',
    features: ['Cultural sensitivity', 'Long-duration coverage', 'Community photos', 'Event highlights'],
    duration: 'Event duration'
  },
  {
    id: 10,
    title: 'Birthday or Customized Shoot',
    description: 'Personalized photography services for birthdays, anniversaries, and special occasions tailored to your needs.',
    icon: '🎉',
    price: 'Starting from ₹6,000',
    features: ['Theme-based setup', 'Custom props', 'Family involvement', 'Same-day preview'],
    duration: '2-4 hours'
  }
];

/**
 * GET /api/services
 * Get all photography and videography services
 */
router.get('/', (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: 'Services fetched successfully',
      data: services,
      total: services.length
    });
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch services',
      error: error.message
    });
  }
});

/**
 * GET /api/services/:id
 * Get a specific service by ID
 */
router.get('/:id', (req, res) => {
  try {
    const serviceId = parseInt(req.params.id);
    const service = services.find(s => s.id === serviceId);
    
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Service fetched successfully',
      data: service
    });
  } catch (error) {
    console.error('Error fetching service:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch service',
      error: error.message
    });
  }
});

/**
 * GET /api/services/category/:category
 * Get services by category (if categorization is needed)
 */
router.get('/category/:category', (req, res) => {
  try {
    const category = req.params.category.toLowerCase();
    let filteredServices = [];
    
    // Simple categorization logic
    switch (category) {
      case 'wedding':
        filteredServices = services.filter(s => 
          s.title.toLowerCase().includes('wedding') || 
          s.title.toLowerCase().includes('pre-wedding')
        );
        break;
      case 'video':
        filteredServices = services.filter(s => 
          s.title.toLowerCase().includes('video') || 
          s.title.toLowerCase().includes('cinematic')
        );
        break;
      case 'photo':
        filteredServices = services.filter(s => 
          s.title.toLowerCase().includes('photo') || 
          s.title.toLowerCase().includes('shoot')
        );
        break;
      default:
        filteredServices = services;
    }
    
    res.status(200).json({
      success: true,
      message: `Services in category '${category}' fetched successfully`,
      data: filteredServices,
      total: filteredServices.length
    });
  } catch (error) {
    console.error('Error fetching services by category:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch services by category',
      error: error.message
    });
  }
});

module.exports = router;