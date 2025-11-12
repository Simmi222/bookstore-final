// Complete Express Server Setup (Using existing auth routes)

import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/newbookstore', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected to newbookstore database'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Create Express app
const app = express();

// JSON body parser (express.json())
app.use(express.json());

// CORS middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

// Use the auth routes under `/user` path
app.use('/user', authRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Server is running!',
    port: 4001
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start the server on a dynamic port (use environment port when provided)
const PORT = process.env.PORT || 4001;

// ALLOWED_ORIGINS: comma-separated string of allowed origins (e.g. "https://app.vercel.app,https://preview.vercel.app")
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((s) => s.trim())
  : ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'];

// Reconfigure CORS to use env-driven origins
app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`🚀 Auth endpoints available at:`);
  console.log(`   POST http://localhost:${PORT}/user/signup`);
  console.log(`   POST http://localhost:${PORT}/user/login`);
});