/**
 * Contact routes - handles contact form submissions and email notifications
 */

const express = require('express');
const { body, validationResult } = require('express-validator');
const nodemailer = require('nodemailer');
const Contact = require('../models/Contact');

const router = express.Router();

// Email transporter configuration
const createEmailTransporter = () => {
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

// Validation rules for contact form
const contactValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage('Name can only contain letters and spaces'),
  
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email address'),
  
  body('phone')
    .matches(/^[0-9]{10}$/)
    .withMessage('Please provide a valid 10-digit phone number'),
  
  body('typeOfShoot')
    .isIn([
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
    ])
    .withMessage('Please select a valid type of shoot'),
  
  body('message')
    .trim()
    .isLength({ min: 10, max: 1000 })
    .withMessage('Message must be between 10 and 1000 characters')
];

/**
 * POST /api/contact
 * Submit contact form and send email notification
 */
router.post('/', contactValidation, async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }
    
    const { name, email, phone, typeOfShoot, message } = req.body;
    
    // Create new contact entry
    const newContact = new Contact({
      name,
      email,
      phone,
      typeOfShoot,
      message
    });
    
    // Save to database
    const savedContact = await newContact.save();
    
    // Send email notification
    let emailSent = false;
    try {
      await sendEmailNotification(savedContact);
      emailSent = true;
      
      // Update contact record to mark email as sent
      await Contact.findByIdAndUpdate(savedContact._id, { emailSent: true });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the entire request if email fails
    }
    
    res.status(201).json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        id: savedContact._id,
        submissionDate: savedContact.submissionDate,
        emailSent
      }
    });
    
  } catch (error) {
    console.error('Contact form submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit contact form',
      error: error.message
    });
  }
});

/**
 * GET /api/contact
 * Get all contact submissions (admin only - add authentication in production)
 */
router.get('/', async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    // Build query
    let query = {};
    if (status) {
      query.status = status;
    }
    
    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    // Fetch contacts with pagination
    const contacts = await Contact.find(query)
      .sort({ submissionDate: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-__v'); // Exclude version field
    
    const total = await Contact.countDocuments(query);
    
    res.status(200).json({
      success: true,
      message: 'Contact submissions fetched successfully',
      data: contacts,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });
    
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch contact submissions',
      error: error.message
    });
  }
});

/**
 * PUT /api/contact/:id/status
 * Update contact status (admin only - add authentication in production)
 */
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    if (!['new', 'contacted', 'converted', 'closed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status value'
      });
    }
    
    const updatedContact = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!updatedContact) {
      return res.status(404).json({
        success: false,
        message: 'Contact not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Contact status updated successfully',
      data: updatedContact
    });
    
  } catch (error) {
    console.error('Error updating contact status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update contact status',
      error: error.message
    });
  }
});

/**
 * Send email notification for new contact form submission
 */
async function sendEmailNotification(contact) {
  const transporter = createEmailTransporter();
  
  // Email to RahulStudio
  const studioEmailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.EMAIL_TO || 'rahulstudio230@gmail.com',
    subject: `New Contact Form Submission - ${contact.typeOfShoot}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; margin-bottom: 20px;">
          <h1 style="color: white; margin: 0; text-align: center;">RahulStudio</h1>
          <p style="color: white; margin: 10px 0 0; text-align: center;">New Contact Form Submission</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 30px; border-radius: 10px; margin-bottom: 20px;">
          <h2 style="color: #333; margin-top: 0;">Contact Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 10px 0; font-weight: bold; color: #555;">Name:</td>
              <td style="padding: 10px 0;">${contact.name}</td>
            </tr>
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 10px 0; font-weight: bold; color: #555;">Email:</td>
              <td style="padding: 10px 0;"><a href="mailto:${contact.email}">${contact.email}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 10px 0; font-weight: bold; color: #555;">Phone:</td>
              <td style="padding: 10px 0;"><a href="tel:+91${contact.phone}">+91 ${contact.phone}</a></td>
            </tr>
            <tr style="border-bottom: 1px solid #ddd;">
              <td style="padding: 10px 0; font-weight: bold; color: #555;">Type of Shoot:</td>
              <td style="padding: 10px 0;">${contact.typeOfShoot}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; font-weight: bold; color: #555;">Submission Date:</td>
              <td style="padding: 10px 0;">${new Date(contact.submissionDate).toLocaleString()}</td>
            </tr>
          </table>
        </div>
        
        <div style="background: #f8f9fa; padding: 30px; border-radius: 10px;">
          <h3 style="color: #333; margin-top: 0;">Message</h3>
          <p style="color: #666; line-height: 1.6; margin: 0;">${contact.message}</p>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding: 20px; background: #e9ecef; border-radius: 10px;">
          <p style="margin: 0; color: #666;">Please respond to this inquiry at your earliest convenience.</p>
        </div>
      </div>
    `
  };
  
  // Confirmation email to customer
  const customerEmailOptions = {
    from: process.env.EMAIL_USER,
    to: contact.email,
    subject: 'Thank you for contacting RahulStudio!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; margin-bottom: 20px;">
          <h1 style="color: white; margin: 0; text-align: center;">RahulStudio</h1>
          <p style="color: white; margin: 10px 0 0; text-align: center;">Thank you for reaching out!</p>
        </div>
        
        <div style="padding: 30px; background: #f8f9fa; border-radius: 10px; margin-bottom: 20px;">
          <h2 style="color: #333; margin-top: 0;">Hi ${contact.name},</h2>
          <p style="color: #666; line-height: 1.6;">Thank you for your interest in our <strong>${contact.typeOfShoot}</strong> service. We have received your inquiry and will get back to you within 24 hours.</p>
          
          <p style="color: #666; line-height: 1.6;">Our team is excited to help capture your special moments with our professional photography and videography services.</p>
        </div>
        
        <div style="padding: 30px; background: #f8f9fa; border-radius: 10px; margin-bottom: 20px;">
          <h3 style="color: #333; margin-top: 0;">Contact Information</h3>
          <p style="color: #666; margin: 5px 0;"><strong>Phone:</strong> 9560259282, 8383977150</p>
          <p style="color: #666; margin: 5px 0;"><strong>Email:</strong> rahulstudio230@gmail.com</p>
          <p style="color: #666; margin: 5px 0;"><strong>Instagram:</strong> <a href="https://www.instagram.com/rahulstudio09/">@rahulstudio09</a></p>
          <p style="color: #666; margin: 5px 0;"><strong>Address:</strong> Rz 8 A Uggarsain park, Dichaon Road, Delhi 110043</p>
        </div>
        
        <div style="text-align: center; margin-top: 30px; padding: 20px; background: #e9ecef; border-radius: 10px;">
          <p style="margin: 0; color: #666;">Follow us on Instagram for latest updates: <a href="https://www.instagram.com/rahulstudio09/">@rahulstudio09</a></p>
        </div>
      </div>
    `
  };
  
  // Send both emails
  await transporter.sendMail(studioEmailOptions);
  await transporter.sendMail(customerEmailOptions);
}

module.exports = router;