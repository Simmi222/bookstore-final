import mongoose from 'mongoose';

// Create a Mongoose schema for a "User" with specified fields
const userSchema = new mongoose.Schema({
  // name: String
  name: {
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
});

// Export the model as "User"
const User = mongoose.model('User', userSchema);

export default User;