/**
 * Contact model for storing contact form submissions
 */

const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    trim: true,
    match: [/^[0-9]{10}$/, 'Please enter a valid 10-digit phone number']
  },
  typeOfShoot: {
    type: String,
    required: [true, 'Type of shoot is required'],
    enum: [
      'Special Wedding Shoot',
      'Pre-Wedding Shoot',
      'Wedding Video + Photo Shoot',
      'Cinematic Video',
      'Video Editing',
      'Photo Album',
      'Outdoor Photo Shoot',
      'Baby Photo Shoot',
      'Jagran',
      'Birthday or Customized Shoot',
      'Other'
    ]
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  status: {
    type: String,
    enum: ['new', 'contacted', 'converted', 'closed'],
    default: 'new'
  },
  submissionDate: {
    type: Date,
    default: Date.now
  },
  emailSent: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for better query performance
contactSchema.index({ email: 1 });
contactSchema.index({ submissionDate: -1 });
contactSchema.index({ status: 1 });

module.exports = mongoose.model('Contact', contactSchema);