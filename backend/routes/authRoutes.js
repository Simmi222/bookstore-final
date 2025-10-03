import express from 'express';
import { signup, login } from '../controllers/authController.js';

const router = express.Router();

// POST route for user signup
router.post('/signup', signup);

// POST route for user login
router.post('/login', login);

export default router;