# 🚀 Quick Start Guide for RahulStudio Website

## ⚡ Fastest Way to Get Started

### 1. Install Dependencies (Both Frontend & Backend)

**Windows (PowerShell):**
```powershell
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd ../frontend
npm install
```

### 2. Setup Environment Variables

**Backend:** Copy `backend/.env.example` to `backend/.env`
```env
MONGODB_URI=mongodb://localhost:27017/rahulstudio
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=rahulstudio230@gmail.com
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend:** Copy `frontend/.env.example` to `frontend/.env`
```env
REACT_APP_API_URL=http://localhost:5000
```

### 3. Start Development Servers

**Terminal 1 (Backend):**
```powershell
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```powershell
cd frontend
npm start
```

### 4. Access Your Website
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🗄️ Database Setup

### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/rahulstudio`

### Option 2: MongoDB Atlas (Recommended)
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create cluster and database user
3. Get connection string and add to `.env`

## 📧 Email Setup (Gmail)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Google Account → Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. **Update .env file**:
   - `EMAIL_USER`: Your Gmail address
   - `EMAIL_PASS`: The generated app password (not your regular password)

## 🎨 Customization

### Add Your Images
Replace placeholder images in `frontend/public/images/`:
- `hero-bg.jpg` - Main hero background
- `about-image.jpg` - About section image
- `portfolio/` folder - Your photography samples

### Update Contact Info
Edit `frontend/src/components/Contact.js` and `Footer.js` to update:
- Phone numbers
- Email addresses
- Instagram links
- Address

### Modify Services
Edit `backend/routes/services.js` to update:
- Service descriptions
- Pricing
- Features included

## 🚀 Deploy to Production

### Frontend (Vercel - Free)
1. Create account at [Vercel](https://vercel.com)
2. Connect your GitHub repository
3. Add environment variable: `REACT_APP_API_URL=your_backend_url`
4. Deploy!

### Backend (Render - Free)
1. Create account at [Render](https://render.com)
2. Create new Web Service
3. Connect your GitHub repository
4. Add environment variables (MongoDB, email, etc.)
5. Deploy!

## 🔧 Common Issues & Solutions

### "Cannot connect to MongoDB"
- Check if MongoDB is running locally
- Verify connection string in `.env`
- For Atlas: check IP whitelist and user permissions

### "Email not sending"
- Verify Gmail app password (not regular password)
- Check 2-Factor Authentication is enabled
- Ensure EMAIL_USER and EMAIL_PASS are correct

### "API calls failing"
- Check if backend is running on port 5000
- Verify REACT_APP_API_URL in frontend `.env`
- Check browser console for specific errors

### "Images not loading"
- Add actual images to `frontend/public/images/`
- Check image file names match code references
- Ensure images are web-optimized (< 500KB each)

## 📱 Features Checklist

- ✅ Responsive navbar with smooth scrolling
- ✅ Hero section with call-to-action
- ✅ About section with services overview
- ✅ Services grid with pricing and features
- ✅ Portfolio gallery with filtering and lightbox
- ✅ Contact form with email notifications
- ✅ Footer with social links and contact info
- ✅ Mobile-responsive design
- ✅ SEO optimized with meta tags
- ✅ Smooth animations and transitions

## 📞 Need Help?

**Contact RahulStudio:**
- **Phone**: 9560259282, 8383977150
- **Email**: rahulstudio230@gmail.com
- **Instagram**: [@rahulstudio09](https://www.instagram.com/rahulstudio09/)

## 🎯 Next Steps

1. **Add Your Content**: Replace placeholder images and text
2. **Test Everything**: Contact form, portfolio gallery, mobile view
3. **SEO Setup**: Add Google Analytics, Search Console
4. **Domain Setup**: Purchase and configure custom domain
5. **Go Live**: Deploy and start capturing memories!

---

**Happy coding! 🎉 Your professional photography website is ready to launch!**