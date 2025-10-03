// Example of using the Authentication Routes

// How to integrate the router in main Express app:
/*
import express from 'express';
import userAuthRoutes from './routes/userAuthRoutes.js';

const app = express();

// Middleware
app.use(express.json());

// Use the authentication router
app.use('/api/auth', userAuthRoutes);

// This creates the following endpoints:
// POST /api/auth/signup
// POST /api/auth/login
*/

// Frontend API calls:
/*
// Signup API call
const signup = async (userData) => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/signup', {
      fullName: 'John Doe',
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('Signup successful:', response.data);
  } catch (error) {
    console.error('Signup error:', error.response.data);
  }
};

// Login API call
const login = async (credentials) => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/login', {
      email: 'john@example.com',
      password: 'password123'
    });
    console.log('Login successful:', response.data);
  } catch (error) {
    console.error('Login error:', error.response.data);
  }
};
*/

// Test with curl:
/*
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"fullName":"John Doe","email":"john@example.com","password":"password123"}'

# Login  
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
*/