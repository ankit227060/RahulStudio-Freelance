# 🚀 RahulStudio Deployment Guide

This guide provides step-by-step instructions for deploying both the frontend and backend of the RahulStudio website.

## 📋 Prerequisites

Before deploying, ensure you have:
- Node.js (v14 or higher) installed
- MongoDB database (local or MongoDB Atlas)
- Gmail account for email notifications
- GitHub account for code hosting

## 🗄️ Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create a free account and cluster

2. **Configure Database**
   - Create a new database named `rahulstudio`
   - Create a user with read/write permissions
   - Whitelist your IP addresses (or use 0.0.0.0/0 for all IPs)
   - Get your connection string

3. **Connection String Format**
   ```
   mongodb+srv://username:password@cluster.mongodb.net/rahulstudio?retryWrites=true&w=majority
   ```

## 📧 Email Setup (Gmail)

1. **Enable 2-Factor Authentication**
   - Enable 2FA on your Gmail account

2. **Generate App Password**
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a new app password for "Mail"
   - Save this password (you'll need it for EMAIL_PASS)

## 🖥️ Backend Deployment

### Option 1: Deploy to Render

1. **Prepare Repository**
   ```bash
   cd backend
   git init
   git add .
   git commit -m "Initial backend commit"
   git remote add origin https://github.com/yourusername/rahulstudio-backend.git
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to [Render](https://render.com)
   - Create account and connect GitHub
   - Create new "Web Service"
   - Connect your backend repository
   - Configure settings:
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Environment**: Node

3. **Set Environment Variables**
   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_connection_string
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_TO=rahulstudio230@gmail.com
   FRONTEND_URL=https://your-frontend-domain.com
   PORT=5000
   ```

### Option 2: Deploy to Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. **Deploy**
   ```bash
   cd backend
   railway init
   railway up
   ```

3. **Set Environment Variables** (via Railway dashboard)

## 🌐 Frontend Deployment

### Option 1: Deploy to Vercel

1. **Prepare Repository**
   ```bash
   cd frontend
   git init
   git add .
   git commit -m "Initial frontend commit"
   git remote add origin https://github.com/yourusername/rahulstudio-frontend.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your frontend repository
   - Configure settings:
     - **Framework Preset**: Create React App
     - **Build Command**: `npm run build`
     - **Output Directory**: `build`

3. **Set Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```

### Option 2: Deploy to Netlify

1. **Deploy on Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop your `build` folder (after running `npm run build`)
   - Or connect your GitHub repository

2. **Build Settings**
   - **Build command**: `npm run build`
   - **Publish directory**: `build`

3. **Environment Variables**
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   CI=false
   ```

## 🔧 Local Development Setup

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your actual values
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your actual values
npm start
```

## 📱 Environment Variables Reference

### Backend (.env)
```bash
# Database
MONGODB_URI=mongodb://localhost:27017/rahulstudio

# Email Configuration
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=rahulstudio230@gmail.com

# Server
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```bash
# API Configuration
REACT_APP_API_URL=http://localhost:5000

# For production
# REACT_APP_API_URL=https://your-backend-url.com

# Optional
GENERATE_SOURCEMAP=false
CI=false
```

## 🎯 Post-Deployment Checklist

### Backend Verification
- [ ] API health check: `GET /health`
- [ ] Services endpoint: `GET /api/services`
- [ ] Portfolio endpoint: `GET /api/portfolio`
- [ ] Contact form: `POST /api/contact`
- [ ] Email notifications working

### Frontend Verification
- [ ] Website loads properly
- [ ] All sections display correctly
- [ ] Contact form submits successfully
- [ ] Portfolio gallery works
- [ ] Mobile responsiveness
- [ ] SEO meta tags present

### SEO & Performance
- [ ] Google PageSpeed Insights score > 90
- [ ] All images optimized
- [ ] Meta tags configured
- [ ] Structured data implemented
- [ ] Social media preview working

## 🔍 Troubleshooting

### Common Backend Issues

1. **MongoDB Connection Failed**
   - Check connection string format
   - Verify database user permissions
   - Ensure IP whitelist includes your server IP

2. **Email Not Sending**
   - Verify Gmail app password
   - Check EMAIL_USER and EMAIL_PASS variables
   - Ensure 2FA is enabled on Gmail account

3. **CORS Errors**
   - Set correct FRONTEND_URL in backend
   - Check CORS configuration in server.js

### Common Frontend Issues

1. **API Calls Failing**
   - Verify REACT_APP_API_URL is correct
   - Check if backend is running and accessible
   - Inspect network tab for error details

2. **Build Errors**
   - Run `npm run build` locally first
   - Check for any TypeScript/linting errors
   - Ensure all dependencies are installed

## 📞 Support

For deployment support:
- **Email**: rahulstudio230@gmail.com
- **Phone**: 9560259282, 8383977150

## 🎉 Success!

Once deployed, your RahulStudio website will be live and ready to capture beautiful memories! 

**Frontend URL**: https://your-domain.vercel.app  
**Backend URL**: https://your-backend.onrender.com  
**Admin Panel**: Access via backend API endpoints

Remember to:
- Monitor your deployment logs
- Set up analytics (Google Analytics)
- Configure domain name (optional)
- Set up SSL certificates (usually automatic)
- Create backups of your database