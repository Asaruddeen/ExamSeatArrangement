import Exam from '../models/Exam.js';
import asyncHandler from 'express-async-handler';
import { generateExamExcel } from '../utils/excelGenerator.js';

// @desc    Create new exam
// @route   POST /api/exams
// @access  Private/Admin
export const createExam = asyncHandler(async (req, res) => {
  const { name, date, departments, subjects } = req.body;

  const examExists = await Exam.findOne({ name, date });
  if (examExists) {
    res.status(400);
    throw new Error('Exam already scheduled for this date');
  }

  const exam = await Exam.create({
    name,
    date,
    departments,
    subjects,
    status: 'draft'
  });

  res.status(201).json(exam);
});

// @desc    Publish exam
// @route   PUT /api/exams/:id/publish
// @access  Private/Admin
export const publishExam = asyncHandler(async (req, res) => {
  const exam = await Exam.findById(req.params.id);
  
  if (!exam) {
    res.status(404);
    throw new Error('Exam not found');
  }

  if (!exam.seatingPlan?.length) {
    res.status(400);
    throw new Error('Seating plan not allocated');
  }

  exam.status = 'published';
  await exam.save();

  res.json({ message: 'Exam published successfully' });
});

// @desc    Download exam report
// @route   GET /api/exams/:id/download
// @access  Private/Admin
export const downloadExamReport = asyncHandler(async (req, res) => {
  const exam = await Exam.findById(req.params.id)
    .populate('seatingPlan.student', 'registerNumber name department')
    .populate('seatingPlan.room', 'roomNumber floorNumber');

  if (!exam) {
    res.status(404);
    throw new Error('Exam not found');
  }

  const excelBuffer = await generateExamExcel(exam);
  
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition', `attachment; filename=exam_${exam.name}_report.xlsx`);
  res.send(excelBuffer);
});