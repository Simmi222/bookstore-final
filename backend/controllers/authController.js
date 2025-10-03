import bcrypt from 'bcryptjs';
import User from '../models/UserModel.js';

// Signup controller function for handling user registration
export const signup = async (req, res) => {
  try {
    // 1. Destructure fullName, email, and password from req.body
    const { fullName, email, password } = req.body;

    // Validation
    if (!fullName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: fullName, email, and password'
      });
    }

    // 2. Use Mongoose to check if a user already exists with the same email
    const existingUser = await User.findOne({ email });

    // 3. If user exists, return 400 status with message "User already exists"
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists'
      });
    }

    // 4. Hash the password using bcrypt with 10 salt rounds
    const hashedPassword = await bcrypt.hash(password, 10);

    // 5. Create a new user document with fullName, email, and hashed password
    const newUser = new User({
      fullName: fullName,
      email: email,
      password: hashedPassword
    });

    // 6. Save the user to the database
    await newUser.save();

    // 7. Return 200 status with success message and user data (excluding password)
    res.status(200).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        createdAt: newUser.createdAt
      }
    });

  } catch (error) {
    // Use try-catch for error handling
    console.error('Signup error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message
    });
  }
};

// Login controller function to authenticate a user
export const login = async (req, res) => {
  try {
    // 1. Destructure email and password from req.body
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // 2. Find the user by email using Mongoose
    const user = await User.findOne({ email });

    // 3. If not found, return 400 status with "Invalid credentials"
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // 4. Compare the given password with the hashed password using bcrypt.compare
    const isPasswordMatch = await bcrypt.compare(password, user.password);

    // 5. If passwords do not match, return 400 with "Invalid credentials"
    if (!isPasswordMatch) {
      return res.status(400).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // 6. If matched, return 200 status with a success message and user info (id, fullName, email)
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
    // Use try-catch for error handling
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message
    });
  }
};