import express from 'express';
import { 
  getBook, 
  getBookById, 
  createBook, 
  updateBook, 
  deleteBook 
} from '../controllers/bookController.js';
import Book from '../models/Book.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get all books
router.get('/', getBook);

// Get single book
router.get('/:id', getBookById);

// Create book (admin only)
router.post('/', auth, createBook);

// Update book (admin only)
router.put('/:id', auth, updateBook);

// Delete book (admin only)
router.delete('/:id', auth, deleteBook);

// Get free books
router.get('/category/free', async (req, res) => {
  try {
    const freeBooks = await Book.find({ price: 0 });

    res.status(200).json({
      success: true,
      data: freeBooks
    });

  } catch (error) {
    console.error('Get free books error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching free books'
    });
  }
});

// Purchase book
router.post('/:id/purchase', auth, async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    // For free books
    if (book.price === 0) {
      return res.status(200).json({
        success: true,
        message: `You can start reading "${book.name}" now!`,
        book
      });
    }

    // For paid books (here you would integrate with payment gateway)
    res.status(200).json({
      success: true,
      message: `Thank you for purchasing "${book.name}" for ₹${book.price}!`,
      book
    });

  } catch (error) {
    console.error('Purchase book error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during purchase'
    });
  }
});

export default router;