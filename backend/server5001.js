// Complete MERN Bookstore Server
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';

// Load local .env for development (production hosts inject env vars)
dotenv.config();

// MongoDB connection (prefer environment variable)
const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/newbookstore';
const usingEnvMongo = Boolean(process.env.MONGODB_URI || process.env.MONGO_URI);

// Mask host for logs (do not print credentials)
const mongoHost = mongoUri.includes('@') ? mongoUri.split('@').pop().split('/')[0] : mongoUri.replace(/^mongodb(\+srv)?:\/\//, '').split('/')[0];
console.log(`Attempting MongoDB connection to host: ${mongoHost} (usingEnv=${usingEnvMongo})`);

mongoose.connect(mongoUri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(`✅ MongoDB connected (${usingEnvMongo ? 'MONGODB_URI' : 'local'})`))
.catch((err) => console.error('❌ MongoDB connection error:', err && err.message ? err.message : err));

// Create Express app
const app = express();

// Middleware
app.use(express.json());

// CORS middleware
// ALLOWED_ORIGINS: comma-separated string of allowed origins for production
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((s) => s.trim())
  : ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000', 'http://localhost:4001'];

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Routes
app.use('/user', authRoutes);    // Auth routes: /user/signup, /user/login
app.use('/api/books', bookRoutes); // Books routes: /api/books

// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Bookstore Server is running!',
    port: 5001,
    endpoints: {
      auth: ['POST /user/signup', 'POST /user/login'],
      books: ['GET /api/books', 'GET /api/books/:id', 'POST /api/books']
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start the server on dynamic port (for cloud/local)
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Bookstore Server is running on port ${PORT}`);
  console.log(`📚 API endpoints available at:`);
  console.log(`   Authentication:`);
  console.log(`   POST http://localhost:${PORT}/user/signup`);
  console.log(`   POST http://localhost:${PORT}/user/login`);
  console.log(`   Books:`);
  console.log(`   GET  http://localhost:${PORT}/api/books`);
  console.log(`   GET  http://localhost:${PORT}/api/books/:id`);
  console.log(`   POST http://localhost:${PORT}/api/books`);
});