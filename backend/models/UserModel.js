import mongoose from 'mongoose';

// Create a Mongoose schema for a User with specified fields
const userSchema = new mongoose.Schema({
  // fullName: String
  fullName: {
    type: String,
    required: true
  },
  // email: String (unique)
  email: {
    type: String,
    required: true,
    unique: true
  },
  // password: String
  password: {
    type: String,
    required: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Export the model as "User"
const User = mongoose.model('User', userSchema);

export default User;