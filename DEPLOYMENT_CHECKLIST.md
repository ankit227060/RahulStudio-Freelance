# ✅ Vercel + Render Deployment Checklist

## 📋 Pre-Deployment Setup

### 🗄️ Database (MongoDB Atlas)
- [ ] Created free MongoDB Atlas account
- [ ] Created cluster and database user
- [ ] Database name: `rahulstudio`
- [ ] IP whitelist configured (0.0.0.0/0 for all IPs)
- [ ] Connection string ready: `mongodb+srv://...`

### 📧 Email (Gmail)
- [ ] 2-Factor Authentication enabled on Gmail
- [ ] App password generated (16 characters)
- [ ] Email credentials ready for backend

### 💻 Code Repository
- [ ] Code pushed to GitHub repository
- [ ] Repository is public or connected to deployment platforms
- [ ] All files committed and up to date

## 🖥️ Backend Deployment (Render)

### Setup
- [ ] Created Render account
- [ ] Connected GitHub repository
- [ ] Selected correct repository and branch

### Configuration
- [ ] Root Directory: `backend`
- [ ] Build Command: `npm install`
- [ ] Start Command: `npm start`
- [ ] Environment: Node

### Environment Variables
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rahulstudio
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_character_app_password
EMAIL_TO=rahulstudio230@gmail.com
PORT=5000
FRONTEND_URL=https://your-frontend-will-be-here.vercel.app
```
- [ ] All environment variables added
- [ ] MongoDB URI is correct
- [ ] Gmail app password (not regular password)
- [ ] Frontend URL will be updated after frontend deployment

### Deployment
- [ ] Clicked "Create Web Service"
- [ ] Deployment successful (check logs)
- [ ] Backend URL noted: `https://your-app.onrender.com`

### Testing
- [ ] Health check works: `https://your-app.onrender.com/health`
- [ ] Services API works: `https://your-app.onrender.com/api/services`
- [ ] Portfolio API works: `https://your-app.onrender.com/api/portfolio`

## 🌐 Frontend Deployment (Vercel)

### Setup
- [ ] Created Vercel account
- [ ] Connected GitHub repository
- [ ] Selected correct repository

### Configuration
- [ ] Framework Preset: Create React App
- [ ] Root Directory: `frontend`
- [ ] Build Command: `npm run build`
- [ ] Output Directory: `build`

### Environment Variables
```env
REACT_APP_API_URL=https://your-backend.onrender.com
CI=false
GENERATE_SOURCEMAP=false
```
- [ ] Backend URL from Render added
- [ ] All environment variables set

### Deployment
- [ ] Clicked "Deploy"
- [ ] Deployment successful
- [ ] Frontend URL noted: `https://your-project.vercel.app`

### Testing
- [ ] Website loads completely
- [ ] All sections visible (hero, about, services, portfolio, contact)
- [ ] Navigation working
- [ ] Images loading (or placeholder messages)
- [ ] Mobile responsive

## 🔄 Final Configuration

### Update Backend with Frontend URL
- [ ] Returned to Render dashboard
- [ ] Updated `FRONTEND_URL` environment variable
- [ ] Set to: `https://your-project.vercel.app`
- [ ] Backend redeployed automatically

### Complete Testing
- [ ] Contact form submission works
- [ ] Email notifications received at rahulstudio230@gmail.com
- [ ] Portfolio gallery functional
- [ ] All social media links work
- [ ] Mobile/tablet responsiveness verified

## 🎯 Live URLs

**Frontend (Vercel):** `https://your-project.vercel.app`
**Backend (Render):** `https://your-backend.onrender.com`

## 🚀 Post-Deployment Tasks

### Content Updates
- [ ] Replace placeholder images with actual photography
- [ ] Update portfolio with real work samples
- [ ] Verify all contact information is correct
- [ ] Test contact form end-to-end

### SEO & Analytics
- [ ] Submit to Google Search Console
- [ ] Set up Google Analytics (optional)
- [ ] Test social media sharing (Open Graph)
- [ ] Verify meta tags and descriptions

### Performance
- [ ] Run Google PageSpeed Insights
- [ ] Check mobile-friendliness test
- [ ] Optimize any large images
- [ ] Test loading speeds

### Marketing
- [ ] Update Instagram bio with website link
- [ ] Share website on social media
- [ ] Add website to business cards/materials
- [ ] Test booking process flow

## 🆘 Troubleshooting

### If Backend Fails
1. Check Render logs for error messages
2. Verify all environment variables are set
3. Test MongoDB connection string separately
4. Check Gmail app password format

### If Frontend Fails
1. Check Vercel build logs
2. Verify `REACT_APP_API_URL` is correct
3. Test API endpoints directly
4. Check for console errors in browser

### If Contact Form Doesn't Work
1. Test backend `/api/contact` endpoint directly
2. Check backend logs in Render
3. Verify email settings in backend
4. Test with simple email first

## 📞 Support

**RahulStudio Contact:**
- Phone: 9560259282, 8383977150
- Email: rahulstudio230@gmail.com
- Instagram: @rahulstudio09

**Platform Support:**
- Vercel: [vercel.com/help](https://vercel.com/help)
- Render: [render.com/docs](https://render.com/docs)
- MongoDB: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)

---

🎉 **Once all items are checked, your RahulStudio website is live and ready to capture memories!**

**Total Setup Time:** ~30-45 minutes
**Monthly Cost:** $0 (Free tiers)
**Performance:** Enterprise-grade hosting