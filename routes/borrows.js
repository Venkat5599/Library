// Borrow routes
const express = require('express');
const Borrow = require('../models/Borrow');
const Book = require('../models/Book');
const { auth, adminAuth } = require('../middleware/auth');

const router = express.Router();

// Borrow a book
router.post('/', auth, async (req, res) => {
  try {
    const { bookId } = req.body;
    const userId = req.user._id;

    // Check if book exists and is available
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.availableCopies <= 0) {
      return res.status(400).json({ message: 'Book is not available' });
    }

    // Check if user already borrowed this book
    const existingBorrow = await Borrow.findOne({
      user: userId,
      book: bookId,
      status: 'borrowed'
    });

    if (existingBorrow) {
      return res.status(400).json({ message: 'You have already borrowed this book' });
    }

    // Create borrow record
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14); // 2 weeks from now

    const borrow = new Borrow({
      user: userId,
      book: bookId,
      dueDate
    });

    await borrow.save();

    // Update book availability
    book.availableCopies -= 1;
    await book.save();

    res.status(201).json({ message: 'Book borrowed successfully', borrow });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Return a book
router.put('/return/:borrowId', auth, async (req, res) => {
  try {
    const borrow = await Borrow.findById(req.params.borrowId);
    
    if (!borrow) {
      return res.status(404).json({ message: 'Borrow record not found' });
    }

    // Check if user owns this borrow or is admin
    if (borrow.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    if (borrow.status === 'returned') {
      return res.status(400).json({ message: 'Book already returned' });
    }

    // Update borrow record
    borrow.returnDate = new Date();
    borrow.status = 'returned';
    await borrow.save();

    // Update book availability
    const book = await Book.findById(borrow.book);
    book.availableCopies += 1;
    await book.save();

    res.json({ message: 'Book returned successfully', borrow });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user's borrow history
router.get('/my-borrows', auth, async (req, res) => {
  try {
    const borrows = await Borrow.find({ user: req.user._id })
      .populate('book', 'title author isbn')
      .sort({ borrowDate: -1 });

    res.json(borrows);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all borrows (Admin only)
router.get('/', auth, adminAuth, async (req, res) => {
  try {
    const borrows = await Borrow.find()
      .populate('user', 'name email')
      .populate('book', 'title author isbn')
      .sort({ borrowDate: -1 });

    res.json(borrows);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;