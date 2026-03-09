const Department = require('../models/Department');

const validateDepartment = async (req, res, next) => {
  try {
    if (req.body.department) {
      const deptExists = await Department.findOne({ 
        dep_name: req.body.department.toUpperCase() 
      });
      
      if (!deptExists) {
        return res.status(400).json({ 
          success: false,
          message: 'Invalid department selected' 
        });
      }
    }
    next();
  } catch (error) {
    console.error('Department validation error:', error);
    res.status(500).json({
      success: false,
      message: 'Department validation failed'
    });
  }
};

module.exports = validateDepartment;