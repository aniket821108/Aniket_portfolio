require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');

const fs = require('fs');

const connectDB = require('./config/db');
const contactRoutes = require('./routes/contactRoutes');
const projectRoutes = require('./routes/projectRoutes');
const skillRoutes = require('./routes/skillRoutes');
const errorHandler = require('./middleware/errorHandler');

// Connect to MongoDB
connectDB();

const app = express();
app.set('trust proxy', 1);
// Security & parsing
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// CORS — explicit allowed origins
const extraEnvOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const allowedOrigins = [
  'https://aniket-portfolio-sable-rho.vercel.app',
  'https://aniket-portfolio-u5zu.onrender.com',
  'https://aniket-portfolio-1-2585.onrender.com',
  ...extraEnvOrigins,
  'http://localhost:5173',
  'http://localhost:5174',
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, same-origin, server-to-server)
    if (!origin) return callback(null, true);
    const normalized = origin.toLowerCase();
    if (
      allowedOrigins.includes(origin) ||
      normalized.endsWith('.vercel.app') ||
      normalized.endsWith('.onrender.com')
    ) {
      return callback(null, true);
    }
    const err = new Error(`CORS: origin ${origin} not allowed`);
    err.statusCode = 403;
    return callback(err);
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key'],
  credentials: true,
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

// Logging (dev only)
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  skip: (req) => req.method === 'OPTIONS',
  message: { success: false, message: 'Too many requests, please try again later.' },
});
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  skip: (req) => req.method === 'OPTIONS',
  message: { success: false, message: 'Too many contact submissions, please try later.' },
});
app.use('/api', limiter);

// Routes
app.use('/api/contact', contactLimiter, contactRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);

// Health check
app.get('/api/health', (req, res) =>
  res.json({ success: true, message: 'API is running', env: process.env.NODE_ENV })
);

// Serve frontend static build if client/dist exists
const clientDistPath = path.join(__dirname, '../client/dist');
if (fs.existsSync(clientDistPath)) {
  console.log(`📁 Serving client static build from ${clientDistPath}`);
  app.use(express.static(clientDistPath));

  // SPA catch-all: send index.html for all non-API GET requests
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
} else {
  // Fallback root endpoint if frontend is not built
  app.get('/', (req, res) => {
    res.json({
      success: true,
      name: 'Aniket Kumar — Developer Portfolio API',
      status: 'online',
      message: 'Backend API is running. Client build not found in client/dist.',
      endpoints: {
        health: '/api/health',
        projects: '/api/projects',
        skills: '/api/skills',
        contact: 'POST /api/contact',
      },
      frontendUrl: 'https://aniket-portfolio-sable-rho.vercel.app',
    });
  });
}

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () =>
  console.log(`🚀 Server running on port ${PORT} [${process.env.NODE_ENV || 'development'}]`)
);
