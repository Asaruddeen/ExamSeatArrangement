import Exam from '../models/Exam.js';
import Room from '../models/Room.js';
import Student from '../models/Student.js';
import { allocateSeats } from '../utils/seatAllocator.js';
import asyncHandler from 'express-async-handler';

// @desc    Allocate seats for exam
// @route   POST /api/seats/allocate
// @access  Private/Admin
export const allocateExamSeats = asyncHandler(async (req, res) => {
  const { examId, departmentIds, settings } = req.body;
  
  const exam = await Exam.findById(examId);
  const rooms = await Room.find({});
  const students = await Student.find({ department: { $in: departmentIds } });

  if (!exam || !rooms.length || !students.length) {
    res.status(400);
    throw new Error('Invalid exam, rooms, or students data');
  }

  // Apply backtracking algorithm
  const seatingPlan = allocateSeats(students, rooms, {
    ...settings,
    maxRetries: 1000
  });

  exam.seatingPlan = seatingPlan;
  exam.status = 'allocated';
  await exam.save();

  res.status(201).json({
    message: `Seats allocated for ${students.length} students`,
    seatingPlan
  });
});

// @desc    Get seating plan
// @route   GET /api/seats/:examId
// @access  Private
export const getSeatingPlan = asyncHandler(async (req, res) => {
  const exam = await Exam.findById(req.params.examId)
    .populate('seatingPlan.student', 'registerNumber name department')
    .populate('seatingPlan.room', 'roomNumber floorNumber');

  if (!exam?.seatingPlan) {
    res.status(404);
    throw new Error('Seating plan not found');
  }

  res.json(exam.seatingPlan);
});