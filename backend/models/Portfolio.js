/**
 * Portfolio model for storing portfolio items
 */

const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'wedding',
      'pre-wedding',
      'cinematic',
      'baby-shoot',
      'birthday',
      'jagran',
      'outdoor',
      'other'
    ]
  },
  type: {
    type: String,
    required: [true, 'Type is required'],
    enum: ['photo', 'video']
  },
  imageUrl: {
    type: String,
    required: [true, 'Image URL is required']
  },
  videoUrl: {
    type: String,
    required: function() {
      return this.type === 'video';
    }
  },
  thumbnailUrl: {
    type: String
  },
  tags: [{
    type: String,
    trim: true
  }],
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Index for better query performance
portfolioSchema.index({ category: 1 });
portfolioSchema.index({ type: 1 });
portfolioSchema.index({ featured: -1, order: 1 });
portfolioSchema.index({ active: 1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);