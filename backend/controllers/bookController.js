import Book from '../models/Book.js';

// Get all books function
export const getBook = async (req, res) => {
  try {
    // Fetch all books from the database
    const books = await Book.find();
    
    // Return success response with books data
    res.status(200).json({
      success: true,
      data: books,
      count: books.length
    });
    
  } catch (error) {
    // Handle errors and return 500 status
    console.error('Error fetching books:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching books from database',
      error: error.message
    });
  }
};

// Get single book by ID
export const getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const book = await Book.findById(id);
    
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: book
    });
    
  } catch (error) {
    console.error('Error fetching book by ID:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching book',
      error: error.message
    });
  }
};

// Create new book
export const createBook = async (req, res) => {
  try {
    const { name, price, category, image, title } = req.body;
    
    // Validation
    if (!name || !price || !category || !title) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, price, category, title'
      });
    }
    
    // Create new book
    const newBook = new Book({
      name,
      price,
      category,
      image,
      title
    });
    
    // Save to database
    const savedBook = await newBook.save();
    
    res.status(201).json({
      success: true,
      message: 'Book created successfully',
      data: savedBook
    });
    
  } catch (error) {
    console.error('Error creating book:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating book',
      error: error.message
    });
  }
};

// Update book
export const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!updatedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Book updated successfully',
      data: updatedBook
    });
    
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating book',
      error: error.message
    });
  }
};

// Delete book
export const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedBook = await Book.findByIdAndDelete(id);
    
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Book deleted successfully'
    });
    
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting book',
      error: error.message
    });
  }
};