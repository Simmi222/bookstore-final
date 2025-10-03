import express from 'express';
import { getBook, getBookById, createBook } from '../controllers/bookController.js';

const router = express.Router();

// GET route at "/" that calls getBook controller (get all books)
router.get('/', getBook);

// GET route at "/:id" that calls getBookById controller (get single book)
router.get('/:id', getBookById);

// POST route at "/" that calls createBook controller (create new book)
router.post('/', createBook);

export default router;