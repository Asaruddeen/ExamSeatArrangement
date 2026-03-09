import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

// Generate response error
const createError = (res, status, message) => {
  res.status(status);
  throw new Error(message);
};

// Main authentication middleware
export const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.token || 
                req.headers?.authorization?.split(' ')[1];

  if (!token) createError(res, 401, 'Not authorized, no token');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    createError(res, 401, 'Not authorized, token failed');
  }
});

// Role authorization middleware (flexible for any role)
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      createError(res, 403, `Role ${req.user.role} not authorized`);
    }
    next();
  };
};

// Admin-specific middleware (alternative)
export const admin = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    createError(res, 403, 'Admin access required');
  }
  next();
};