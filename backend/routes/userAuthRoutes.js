// Express Router for user authentication (As per your prompt)

import express from 'express';
// Import signup and login functions from controller
import { signup, login } from '../controllers/authController.js';

// Create an Express Router for user authentication
const router = express.Router();

// Create two POST routes:

// POST "/signup" → calls signup function
router.post('/signup', signup);

// POST "/login" → calls login function
router.post('/login', login);

// Export the router
export default router;