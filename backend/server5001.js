// Complete MERN Bookstore Server
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/newbookstore', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected to newbookstore database'))
.catch((err) => console.error('❌ MongoDB connection error:', err));

// Create Express app
const app = express();

// Middleware
app.use(express.json());

// CORS middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'],
  credentials: true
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

// Start the server on port 5001
const PORT = 5001;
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