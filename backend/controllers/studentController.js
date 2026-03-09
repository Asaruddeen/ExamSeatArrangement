import Student from '../models/Student.js';
import Exam from '../models/Exam.js';
import asyncHandler from 'express-async-handler';

// @desc    Search student seating
// @route   GET /api/students/search/:registerNumber
// @access  Public
export const searchStudentSeating = asyncHandler(async (req, res) => {
  const student = await Student.findOne({ 
    registerNumber: req.params.registerNumber 
  });
  
  if (!student) {
    res.status(404);
    throw new Error('Student not found');
  }

  const exam = await Exam.findOne({
    'seatingPlan.student': student._id,
    status: 'published'
  }).populate('seatingPlan.room', 'roomNumber floorNumber');

  if (!exam) {
    res.json({ 
      student,
      message: 'Seat not allocated yet' 
    });
    return;
  }

  const allocation = exam.seatingPlan.find(
    plan => plan.student.toString() === student._id.toString()
  );

  res.json({
    student,
    exam: {
      name: exam.name,
      date: exam.date
    },
    allocation
  });
});

// @desc    Create student
// @route   POST /api/students
// @access  Private/Admin
export const createStudent = asyncHandler(async (req, res) => {
  const { registerNumber, name, department } = req.body;

  const studentExists = await Student.findOne({ registerNumber });
  if (studentExists) {
    res.status(400);
    throw new Error('Student already exists');
  }

  const student = await Student.create({
    registerNumber,
    name,
    department
  });

  res.status(201).json(student);
});