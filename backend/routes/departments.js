import express from 'express';
import Department from '../models/Department.js';

const router = express.Router();

// GET all departments
router.get('/', async (req, res) => {
  try {
    const departments = await Department.find().sort({ createdAt: -1 });
    res.json({ success: true, data: departments });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch departments' });
  }
});

// POST create new department
router.post('/', async (req, res) => {
  const { dep_name } = req.body;

  if (!dep_name) {
    return res.status(400).json({ success: false, message: 'Department name is required' });
  }

  try {
    const newDepartment = await Department.create({ dep_name });
    res.status(201).json({ success: true, message: 'Department added successfully', data: newDepartment });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to add department' });
  }
});

// DELETE department by ID
router.delete('/:id', async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    if (!department) {
      return res.status(404).json({ success: false, message: 'Department not found' });
    }

    await department.deleteOne();
    res.json({ success: true, message: 'Department deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete department' });
  }
});

export default router;
