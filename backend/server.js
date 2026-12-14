require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const { connectDB } = require('./config/db');

// Route imports
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const orderRoutes = require('./routes/orderRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const couponRoutes = require('./routes/couponRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Database Connection
connectDB().catch(err => {
  console.error('Fatal database startup failure:', err.message);
});

// Security & Utility Middleware
app.use(helmet({
  crossOriginResourcePolicy: false
}));

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:3000',
  'https://sri-amar-cracker.vercel.app',
  'https://sri-amar-crackers.vercel.app',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // allow requests with no origin (like mobile apps or curl)
    if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV !== 'production') {
      return callback(null, true);
    }
    return callback(new Error('CORS not allowed for this origin'), false);
  },
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { success: false, message: 'Too many requests from this IP, please try again later.' }
});
app.use('/api', limiter);

// API Health Check & Brand Details
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'AMARNATH CRACKERS E-Commerce Backend',
    tagline: 'Celebrate Every Moment with Brighter Joy!',
    location: 'Sivakasi Mainroad, Thayilpatti, Sivakasi - 626126',
    contact: '7094183836',
    email: 'amargobi64@gmail.com',
    offer: '50% SPECIAL OFFER',
    closing: 'Let Happiness Sparkle Always!',
    timestamp: new Date()
  });
});

// Contact / Enquiry endpoint
app.post('/api/contact', (req, res) => {
  const { name, phone, email, subject, message } = req.body || {};
  if (!name || !phone || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide your name, phone number, and enquiry message.'
    });
  }
  console.log(`📩 New Customer Enquiry from ${name} (${phone}): ${subject || 'General'} - ${message}`);
  res.status(201).json({
    success: true,
    message: 'Your enquiry has been received by AMARNATH CRACKERS. Our Sivakasi team will contact you shortly.'
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/coupons', couponRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/admin', adminRoutes);

// 404 Fallback
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.originalUrl}`
  });
});

// Centralized Error Handling Middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Application Error:', err);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack })
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🎇 AMARNATH CRACKERS Backend running on port ${PORT}`);
  console.log(`✨ Sivakasi • Quality Crackers For A Brighter Tomorrow`);
});
