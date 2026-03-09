import express from 'express';
import ExamSchedule from '../models/ExamSchedule.js';
import mongoose from 'mongoose';

const router = express.Router();

// Create new exam schedule
router.post('/', async (req, res) => {
  try {
    const newSchedule = new ExamSchedule(req.body);
    const savedSchedule = await newSchedule.save();
    res.status(201).json(savedSchedule);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all exam schedules
router.get('/', async (req, res) => {
  try {
    const { year, department } = req.query;
    const filter = {};
    
    if (year && year !== 'All') filter.year = year;
    if (department && department !== 'All') filter.department = department;
    
    const schedules = await ExamSchedule.find(filter);
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update exam schedule
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }
    
    const updatedSchedule = await ExamSchedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!updatedSchedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    
    res.json(updatedSchedule);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete exam schedule
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: 'Invalid ID format' });
    }
    
    const deletedSchedule = await ExamSchedule.findByIdAndDelete(req.params.id);
    
    if (!deletedSchedule) {
      return res.status(404).json({ message: 'Schedule not found' });
    }
    
    res.json({ message: 'Schedule deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;