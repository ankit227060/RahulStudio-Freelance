# 🚀 Vercel + Render Deployment Guide for RahulStudio

This guide provides step-by-step instructions for deploying RahulStudio website using **Vercel** (frontend) and **Render** (backend).

## 🎯 Why Vercel + Render?

- **Vercel**: Best for React apps, automatic deployments, excellent performance
- **Render**: Free tier for backend, easy setup, automatic SSL
- **Cost**: Both offer generous free tiers perfect for small businesses
- **Performance**: Global CDN and fast deployment times

## 📋 Prerequisites

- [x] GitHub account
- [x] MongoDB Atlas account (free)
- [x] Gmail account with 2FA enabled
- [x] Your RahulStudio code ready

## 🗄️ Step 1: Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account**
   - Go to [mongodb.com/atlas](https://www.mongodb.com/atlas)
   - Sign up for free account
   - Create a free cluster (M0 Sandbox)

2. **Configure Database**
   - Database Name: `rahulstudio`
   - Create database user with username/password
   - Network Access: Add IP `0.0.0.0/0` (allow all) or specific IPs
   - Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/rahulstudio`

3. **Test Connection**
   - Keep your connection string ready for backend deployment

## 📧 Step 2: Email Setup (Gmail)

1. **Enable 2-Factor Authentication**
   - Go to Google Account settings
   - Security → 2-Step Verification → Enable

2. **Generate App Password**
   - Security → 2-Step Verification → App passwords
   - Select app: "Mail" and device: "Other"
   - Generate 16-character password
   - **Save this password** (you'll need it for EMAIL_PASS)

## 🔧 Step 3: Prepare Your Code

1. **Initialize Git Repository**
   ```bash
   cd RahulStudio
   git init
   git add .
   git commit -m "Initial commit: RahulStudio MERN website"
   ```

2. **Create GitHub Repository**
   - Go to [github.com](https://github.com)
   - Create new repository: `rahulstudio-website`
   - Push your code:
   ```bash
   git remote add origin https://github.com/yourusername/rahulstudio-website.git
   git branch -M main
   git push -u origin main
   ```

## 🖥️ Step 4: Deploy Backend to Render

1. **Create Render Account**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub account

2. **Create New Web Service**
   - Dashboard → "New" → "Web Service"
   - Connect your GitHub repository
   - **Root Directory**: `backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

3. **Configure Environment Variables**
   Click "Environment" tab and add:
   ```
   NODE_ENV=production
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/rahulstudio
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_16_character_app_password
   EMAIL_TO=rahulstudio230@gmail.com
   PORT=5000
   FRONTEND_URL=https://your-frontend-will-be-here.vercel.app
   ```

4. **Deploy Backend**
   - Click "Create Web Service"
   - Wait for deployment (2-3 minutes)
   - Note your backend URL: `https://your-app-name.onrender.com`

5. **Test Backend**
   - Visit: `https://your-app-name.onrender.com/health`
   - Should see: `{"status":"OK","message":"RahulStudio API is running"}`

## 🌐 Step 5: Deploy Frontend to Vercel

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub account

2. **Import Project**
   - Dashboard → "Add New" → "Project"
   - Import your GitHub repository
   - **Framework Preset**: Create React App
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

3. **Configure Environment Variables**
   - Before deployment, click "Environment Variables"
   - Add:
   ```
   REACT_APP_API_URL=https://your-backend-name.onrender.com
   CI=false
   GENERATE_SOURCEMAP=false
   ```

4. **Deploy Frontend**
   - Click "Deploy"
   - Wait for deployment (1-2 minutes)
   - Your site is live at: `https://your-project.vercel.app`

## 🔄 Step 6: Update Backend with Frontend URL

1. **Go back to Render dashboard**
2. **Update Environment Variable**
   - Find your backend service
   - Environment → Edit `FRONTEND_URL`
   - Set to: `https://your-project.vercel.app`
   - Save changes (will trigger redeploy)

## ✅ Step 7: Final Testing

### Test Backend API
```bash
# Health check
curl https://your-backend.onrender.com/health

# Services endpoint
curl https://your-backend.onrender.com/api/services

# Portfolio endpoint
curl https://your-backend.onrender.com/api/portfolio
```

### Test Frontend
1. **Visit your website**: `https://your-project.vercel.app`
2. **Check all sections**: Navigation, hero, about, services, portfolio
3. **Test contact form**: Fill and submit - should receive email
4. **Test responsiveness**: Check on mobile/tablet
5. **Test portfolio**: Click images, filter by categories

## 🔧 Troubleshooting

### Common Backend Issues (Render)

**Build Failed**
```bash
# Check package.json in backend folder
# Ensure all dependencies are listed
# Check build logs in Render dashboard
```

**Database Connection Error**
```bash
# Verify MongoDB connection string
# Check IP whitelist in MongoDB Atlas
# Ensure database user has correct permissions
```

**Email Not Sending**
```bash
# Verify Gmail app password (not regular password)
# Check EMAIL_USER format: your_email@gmail.com
# Ensure 2FA is enabled on Gmail
```

### Common Frontend Issues (Vercel)

**Build Failed**
```bash
# Check build logs in Vercel dashboard
# Ensure REACT_APP_API_URL is set correctly
# Try building locally: npm run build
```

**API Calls Not Working**
```bash
# Check REACT_APP_API_URL points to correct backend
# Verify backend is running and accessible
# Check browser console for CORS errors
```

**Images Not Loading**
```bash
# Add actual images to frontend/public/images/
# Check image file names match code references
# Ensure images are < 500KB each
```

## 🎯 Post-Deployment Checklist

### Backend Verification ✅
- [ ] Health endpoint responds: `/health`
- [ ] Services endpoint works: `/api/services`
- [ ] Portfolio endpoint works: `/api/portfolio`
- [ ] Contact form saves to database: `/api/contact`
- [ ] Email notifications working
- [ ] All environment variables set correctly

### Frontend Verification ✅
- [ ] Website loads at Vercel URL
- [ ] All sections display correctly
- [ ] Navigation scrolling works
- [ ] Contact form submits successfully
- [ ] Portfolio gallery functional
- [ ] Mobile responsive design
- [ ] Social media links work

### Performance & SEO ✅
- [ ] Google PageSpeed score > 85
- [ ] Meta tags displaying correctly
- [ ] Images optimized and loading
- [ ] Contact form email delivery
- [ ] Instagram link working

## 🔄 Automatic Deployments

Both platforms support automatic deployments:

**Vercel**: Deploys automatically on push to `main` branch
**Render**: Deploys automatically on push to `main` branch

To deploy updates:
```bash
git add .
git commit -m "Update: your changes"
git push origin main
```

## 💰 Cost Breakdown

**Free Tier Limits:**
- **Vercel**: 100GB bandwidth, unlimited personal projects
- **Render**: 750 hours/month (enough for 24/7), 500MB RAM
- **MongoDB Atlas**: 512MB storage, enough for thousands of contacts

**When you'll need to upgrade:**
- High traffic (>100GB/month bandwidth)
- Need more server resources
- Require custom domains

## 🌐 Custom Domain Setup (Optional)

### Vercel (Frontend)
1. Buy domain (GoDaddy, Namecheap, etc.)
2. Vercel Dashboard → Your Project → Settings → Domains
3. Add your domain and configure DNS

### Render (Backend)
1. Render Dashboard → Your Service → Settings → Custom Domains
2. Add subdomain like `api.yourdomain.com`
3. Update frontend `REACT_APP_API_URL`

## 📞 Support & Next Steps

**Your Live URLs:**
- **Website**: `https://your-project.vercel.app`
- **API**: `https://your-backend.onrender.com`

**Next Steps:**
1. ✅ Add your real photography images
2. ✅ Test contact form thoroughly
3. ✅ Set up Google Analytics
4. ✅ Submit to Google Search Console
5. ✅ Share on social media!

**Need Help?**
- **RahulStudio**: rahulstudio230@gmail.com, 9560259282
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Render Docs**: [render.com/docs](https://render.com/docs)

---

🎉 **Congratulations! Your RahulStudio website is now live and ready to capture beautiful memories!**

**Free hosting ✅ | Professional design ✅ | Contact form ✅ | Portfolio gallery ✅**