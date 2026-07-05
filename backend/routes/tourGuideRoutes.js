import express from 'express';
import TourGuide from '../models/TourGuide.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// @desc    Add a new tour guide
// @route   POST /api/tourguides
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
  const { fullname, email, gender, specialization, dateofbirth } = req.body;

  try {
    const guideExists = await TourGuide.findOne({ email });

    if (guideExists) {
      return res.status(400).json({ message: 'A tour guide with this email already exists' });
    }

    const guide = new TourGuide({
      fullname,
      email,
      gender,
      specialization,
      dateofbirth,
    });

    const createdGuide = await guide.save();
    res.status(201).json(createdGuide);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// @desc    Get all tour guides
// @route   GET /api/tourguides
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const guides = await TourGuide.find({});
    res.json(guides);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get specific tour guide by ID
// @route   GET /api/tourguides/:id
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const guide = await TourGuide.findById(req.params.id);

    if (guide) {
      res.json(guide);
    } else {
      res.status(404).json({ message: 'Tour guide not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Update tour guide details
// @route   PUT /api/tourguides/:id
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
  const { fullname, email, gender, specialization, dateofbirth } = req.body;

  try {
    const guide = await TourGuide.findById(req.params.id);

    if (guide) {
      guide.fullname = fullname || guide.fullname;
      guide.email = email || guide.email;
      guide.gender = gender || guide.gender;
      guide.specialization = specialization || guide.specialization;
      guide.dateofbirth = dateofbirth || guide.dateofbirth;

      const updatedGuide = await guide.save();
      res.json(updatedGuide);
    } else {
      res.status(404).json({ message: 'Tour guide not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Delete a tour guide
// @route   DELETE /api/tourguides/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const guide = await TourGuide.findById(req.params.id);

    if (guide) {
      await guide.deleteOne();
      res.json({ message: 'Tour guide deleted successfully' });
    } else {
      res.status(404).json({ message: 'Tour guide not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
