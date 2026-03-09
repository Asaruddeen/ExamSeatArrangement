// import jwt from 'jsonwebtoken';
// import asyncHandler from 'express-async-handler';
// import User from '../models/User.js';

// // Main authentication middleware
// const protect = asyncHandler(async (req, res, next) => {
//   let token;

//   // Check both cookies and Authorization header
//   token = req.cookies?.token || 
//           (req.headers.authorization?.startsWith('Bearer') 
//             ? req.headers.authorization.split(' ')[1] 
//             : null);

//   if (!token) {
//     res.status(401);
//     throw new Error('Not authorized, no token');
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = await User.findById(decoded.id).select('-password');
//     next();
//   } catch (error) {
//     res.status(401);
//     throw new Error('Not authorized, token failed');
//   }
// });

// // Admin-specific middleware
// const admin = (req, res, next) => {
//   if (req.user && req.user.role === 'admin') {
//     next();
//   } else {
//     res.status(403);
//     throw new Error('Admin access required');
//   }
// };

// // Export both middlewares
// export { protect, admin };