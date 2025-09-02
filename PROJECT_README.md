# 🎬 RahulStudio - Complete MERN Stack Website

A modern, responsive website for RahulStudio's photography and videography business built with the MERN stack.

## ✨ Features

### 🎨 Modern Design
- **Responsive Layout**: Perfect on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion animations throughout
- **Modern UI**: Gradient backgrounds, hover effects, glassmorphism
- **Professional Typography**: Poppins + Playfair Display fonts

### 📸 Photography Features
- **Portfolio Gallery**: Filterable image/video gallery with lightbox
- **Service Showcase**: 10+ photography/videography services
- **Contact Form**: Integrated with email notifications
- **SEO Optimized**: Meta tags, structured data, social sharing

### ⚡ Technical Features
- **MERN Stack**: MongoDB, Express.js, React.js, Node.js
- **Email Integration**: Nodemailer with Gmail
- **Form Validation**: Client and server-side validation
- **API Security**: Rate limiting, CORS, input sanitization
- **Performance**: Lazy loading, optimized images, compression

## 🛠️ Technology Stack

### Frontend
- **React.js 18** - UI framework
- **Framer Motion** - Animations
- **Axios** - HTTP requests
- **React Router** - Navigation
- **React Icons** - Icon library

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Nodemailer** - Email service
- **Express Validator** - Input validation

### Deployment
- **Frontend**: Vercel / Netlify
- **Backend**: Render / Railway
- **Database**: MongoDB Atlas

## 🚀 Quick Start

### Prerequisites
```bash
Node.js (v14+)
MongoDB (local or Atlas)
Git
```

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/rahulstudio.git
cd rahulstudio
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

4. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📁 Project Structure

```
RahulStudio/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── images/      # Static images
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── styles/      # CSS files
│   │   └── App.js       # Main app component
│   └── package.json
├── DEPLOYMENT.md        # Deployment guide
└── README.md
```

## 🎯 Services Offered

1. **Special Wedding Shoot** - ₹25,000+
2. **Pre-Wedding Shoot** - ₹15,000+
3. **Wedding Video + Photo** - ₹40,000+
4. **Cinematic Video** - ₹20,000+
5. **Video Editing** - ₹5,000+
6. **Photo Album** - ₹8,000+
7. **Outdoor Photo Shoot** - ₹10,000+
8. **Baby Photo Shoot** - ₹12,000+
9. **Jagran Coverage** - ₹8,000+
10. **Birthday/Custom Shoots** - ₹6,000+

## 📧 Contact Information

- **Mobile**: 9560259282, 8383977150
- **Email**: rahulstudio230@gmail.com
- **Instagram**: [@rahulstudio09](https://www.instagram.com/rahulstudio09/)
- **Address**: Rz 8 A Uggarsain park, Dichaon Road, Delhi 110043

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```env
MONGODB_URI=mongodb://localhost:27017/rahulstudio
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=rahulstudio230@gmail.com
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000
GENERATE_SOURCEMAP=false
CI=false
```

## 🚀 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy Commands

**Frontend (Vercel)**
```bash
cd frontend
npm run build
npx vercel --prod
```

**Backend (Render)**
```bash
cd backend
git push origin main
# Deploy via Render dashboard
```

## 📱 API Endpoints

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get specific service

### Portfolio
- `GET /api/portfolio` - Get portfolio items
- `GET /api/portfolio/featured` - Get featured items
- `GET /api/portfolio/categories` - Get categories

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get submissions (admin)

### Health
- `GET /health` - Health check

## 🎨 Design System

### Colors
- **Primary**: #667eea (Purple-blue gradient)
- **Secondary**: #764ba2 (Deep purple)
- **Success**: #48bb78 (Green)
- **Error**: #e53e3e (Red)
- **Text**: #2d3748 (Dark gray)

### Typography
- **Headings**: Playfair Display (serif)
- **Body**: Poppins (sans-serif)
- **Weights**: 300, 400, 500, 600, 700, 800

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## ⚡ Performance Features

- **Lazy Loading**: Images load as needed
- **Code Splitting**: React.lazy for components
- **Compression**: Gzip compression on server
- **Caching**: Static asset caching
- **Optimization**: Image optimization and WebP support

## 🔒 Security Features

- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Server-side validation
- **CORS Protection**: Configured CORS policy
- **Helmet.js**: Security headers
- **Environment Variables**: Sensitive data protection

## 📊 SEO Features

- **Meta Tags**: Dynamic meta tags per page
- **Structured Data**: JSON-LD for rich snippets
- **Sitemap**: Auto-generated sitemap
- **Open Graph**: Social media preview
- **Performance**: 90+ Lighthouse score

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💝 Acknowledgments

- **Design Inspiration**: Modern photography websites
- **Icons**: React Icons library
- **Images**: Unsplash (for placeholders)
- **Fonts**: Google Fonts

## 📞 Support

For technical support or customization:
- **Email**: rahulstudio230@gmail.com
- **Phone**: 9560259282, 8383977150

---

**Made with ❤️ for capturing beautiful memories at RahulStudio**

© 2025 RahulStudio. All Rights Reserved.