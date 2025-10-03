import express from 'express';
import UserProfile from '../models/User.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get user profile
router.get('/profile', auth, async (req, res) => {
  try {
    const user = await UserProfile.findById(req.user.userId).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching profile'
    });
  }
});

// Update user profile
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, email } = req.body;
    
    // Check if email is already taken by another user
    if (email) {
      const existingUser = await User.findOne({ 
        email, 
        _id: { $ne: req.user.userId } 
      });
      
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email is already taken'
        });
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name, email },
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: user
    });

  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating profile'
    });
  }
});

// Get user's purchased books
router.get('/purchases', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).populate('purchasedBooks');
    
    res.status(200).json({
      success: true,
      data: user.purchasedBooks || []
    });

  } catch (error) {
    console.error('Get purchases error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching purchases'
    });
  }
});

// Add book to user's purchased list
router.post('/purchases/:bookId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user.purchasedBooks.includes(req.params.bookId)) {
      user.purchasedBooks.push(req.params.bookId);
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: 'Book added to purchased list'
    });

  } catch (error) {
    console.error('Add purchase error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding purchase'
    });
  }
});

export default router;