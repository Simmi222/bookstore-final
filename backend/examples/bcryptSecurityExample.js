// Bcrypt Password Security Implementation (As per your prompt)

import bcrypt from 'bcryptjs';
import User from '../models/UserModel.js';

// Signup Controller - Securing Passwords with Bcrypt
export const secureSignup = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      });
    }

    // Use bcrypt to hash passwords before saving them in the database
    // In the signup controller, use:
    const hashedPassword = await bcrypt.hash(password, 10);

    // Store hashedPassword instead of plain password
    const newUser = new User({
      fullName,
      email,
      password: hashedPassword // Store hashed password, not plain text
    });

    await newUser.save();

    res.status(200).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error during registration'
    });
  }
};

// Login Controller - Using bcrypt.compare to validate password
export const secureLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Also use bcrypt.compare in login to validate password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Login successful
    res.status(200).json({
      success: true,
      message: 'Login successful',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error during login'
    });
  }
};