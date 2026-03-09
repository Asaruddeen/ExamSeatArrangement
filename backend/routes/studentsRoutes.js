import express from 'express';
import Student from '../models/Student.js';

const router = express.Router();

// Create new student
router.post('/', async (req, res) => {
  try {
    const { name, department, year, registerNumber } = req.body;

    // Validate all required fields
    if (!name || !department || !year || !registerNumber) {
      return res.status(400).json({ 
        success: false,
        message: 'All fields are required' 
      });
    }

    const newStudent = new Student({
      name,
      department,
      year,
      registerNumber: registerNumber.toUpperCase()
    });

    const savedStudent = await newStudent.save();
    
    res.status(201).json({
      success: true,
      message: 'Student registered successfully',
      data: savedStudent
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to register student'
    });
  }
});

// Get all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: students
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch students'
    });
  }
});

// Delete student by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID format (assuming MongoDB ObjectId)
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid student ID format'
      });
    }

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({
        success: false,
        message: 'Student not found'
      });
    }

    res.json({
      success: true,
      message: 'Student deleted successfully',
      data: deletedStudent
    });

  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete student'
    });
  }
});

export default router;