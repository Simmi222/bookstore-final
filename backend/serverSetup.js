// Express Server Setup (As per your prompt)

import express from 'express';
import cors from 'cors';
import { signup, login } from './controllers/authController.js';

// Create Express app
const app = express();

// JSON body parser (express.json())
app.use(express.json());

// CORS middleware
app.use(cors());

// Create auth routes
const authRoutes = express.Router();
authRoutes.post('/signup', signup);
authRoutes.post('/login', login);

// Use the auth routes under `/user` path
app.use('/user', authRoutes);

// Start the server on port 4001 and log a message
const PORT = 4001;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});