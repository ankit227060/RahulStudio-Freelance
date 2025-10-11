# RahulStudio - Photography & Videography Website

A modern, responsive MERN stack website for RahulStudio's photography and videography business.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Smooth animations, hover effects, and attractive design
- **Portfolio Gallery**: Image/video showcase with lightbox modal and filtering
- **Contact Form**: Contact form with MongoDB storage and email notifications
- **SEO Optimized**: Meta tags, structured data, and optimized performance
- **Social Media Integration**: Instagram links and social sharing

## Services Offered

- Special Wedding Shoot
- Pre-Wedding Shoot
- Wedding Video + Photo Shoot
- Cinematic Video
- Video Editing
- Photo Album
- Outdoor Photo Shoot
- Baby Photo Shoot
- Jagran
- Birthday or any customized shoot

## Tech Stack

- **Frontend**: React.js, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Email**: Nodemailer
- **Deployment**: Frontend (Vercel/Netlify), Backend (Render/Railway)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup
```bash
cd backend
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Environment Variables

Create `.env` files in both frontend and backend directories:

**Backend .env:**
```
MONGODB_URI=your_mongodb_connection_string
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=rahulstudio230@gmail.com
PORT=5000
```

**Frontend .env:**
```
REACT_APP_API_URL=http://localhost:5000
```

## License

© 2025 RahulStudio. All Rights Reserved.
