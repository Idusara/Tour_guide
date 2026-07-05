import express from 'express';
import Review from '../models/Review.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Submit a review
// @route   POST /api/reviews
// @access  Private
router.post('/', protect, async (req, res) => {
  const { answer1, answer2, answer3, destination, suggestions } = req.body;

  try {
    const review = new Review({
      answer1,
      answer2,
      answer3,
      destination,
      suggestions,
      user: req.user._id,
    });

    const createdReview = await review.save();
    res.status(201).json(createdReview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // Populate user username
    const reviews = await Review.find({}).populate('user', 'username fullName');
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get specific review by ID
// @route   GET /api/reviews/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (review) {
      res.json(review);
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  const { answer1, answer2, answer3, destination, suggestions } = req.body;

  try {
    const review = await Review.findById(req.params.id);

    if (review) {
      // Check ownership
      if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to update this review' });
      }

      review.answer1 = answer1 || review.answer1;
      review.answer2 = answer2 || review.answer2;
      review.answer3 = answer3 || review.answer3;
      review.destination = destination || review.destination;
      review.suggestions = suggestions !== undefined ? suggestions : review.suggestions;

      const updatedReview = await review.save();
      res.json(updatedReview);
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (review) {
      // Check ownership
      if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Not authorized to delete this review' });
      }

      await review.deleteOne();
      res.json({ message: 'Review deleted successfully' });
    } else {
      res.status(404).json({ message: 'Review not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
