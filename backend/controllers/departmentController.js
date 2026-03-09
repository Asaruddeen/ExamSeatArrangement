import Department from '../models/Department.js';
import asyncHandler from 'express-async-handler';

// @desc    Create department
// @route   POST /api/departments
// @access  Private/Admin
export const createDepartment = asyncHandler(async (req, res) => {
  const { code, name } = req.body;

  const departmentExists = await Department.findOne({ code });
  if (departmentExists) {
    res.status(400);
    throw new Error('Department already exists');
  }

  const department = await Department.create({ code, name });
  res.status(201).json(department);
});

// @desc    Get all departments
// @route   GET /api/departments
// @access  Public
export const getDepartments = asyncHandler(async (req, res) => {
  const departments = await Department.find({}).sort({ name: 1 });
  res.json(departments);
});

// @desc    Delete department
// @route   DELETE /api/departments/:id
// @access  Private/Admin
export const deleteDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findById(req.params.id);
  
  if (department) {
    await department.remove();
    res.json({ message: 'Department removed' });
  } else {
    res.status(404);
    throw new Error('Department not found');
  }
});