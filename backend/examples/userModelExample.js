// Example usage of the User Model

import User from '../models/UserModel.js';

// Example 1: Create a new user
const createUser = async () => {
  try {
    const newUser = new User({
      fullName: "John Doe",
      email: "john@example.com",
      password: "hashedPassword123" // This should be hashed with bcrypt
    });

    const savedUser = await newUser.save();
    console.log('User created:', savedUser);
  } catch (error) {
    console.error('Error creating user:', error);
  }
};

// Example 2: Find user by email
const findUserByEmail = async (email) => {
  try {
    const user = await User.findOne({ email: email });
    if (user) {
      console.log('User found:', user);
    } else {
      console.log('User not found');
    }
    return user;
  } catch (error) {
    console.error('Error finding user:', error);
  }
};

// Example 3: Update user
const updateUser = async (userId, updateData) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId, 
      updateData, 
      { new: true }
    );
    console.log('User updated:', updatedUser);
  } catch (error) {
    console.error('Error updating user:', error);
  }
};

// Example 4: Get all users
const getAllUsers = async () => {
  try {
    const users = await User.find().select('-password'); // Exclude password
    console.log('All users:', users);
  } catch (error) {
    console.error('Error getting users:', error);
  }
};

export { createUser, findUserByEmail, updateUser, getAllUsers };