import Room from '../models/Room.js';
import asyncHandler from 'express-async-handler';

// @desc    Get all rooms
// @route   GET /api/rooms
// @access  Public
export const getRooms = asyncHandler(async (req, res) => {
  const rooms = await Room.find({});
  res.json(rooms);
});

// @desc    Create a room
// @route   POST /api/rooms
// @access  Private/Admin
export const createRoom = asyncHandler(async (req, res) => {
  const room = new Room(req.body);
  const createdRoom = await room.save();
  res.status(201).json(createdRoom);
});

// @desc    Update a room
// @route   PUT /api/rooms/:id
// @access  Private/Admin
export const updateRoom = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const room = await Room.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true
  });
  
  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }
  
  res.json(room);
});

// @desc    Delete a room
// @route   DELETE /api/rooms/:id
// @access  Private/Admin
export const deleteRoom = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const room = await Room.findByIdAndDelete(id);
  
  if (!room) {
    res.status(404);
    throw new Error('Room not found');
  }
  
  res.json({ message: 'Room removed' });
});