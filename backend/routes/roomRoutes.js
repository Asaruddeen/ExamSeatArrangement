import express from 'express';
import Room from '../models/Room.js';

const router = express.Router();

// GET all rooms
router.get('/', async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new room
router.post('/', async (req, res) => {
  const { roomNumber, floorNumber, seats } = req.body;
  
  try {
    const newRoom = new Room({
      roomNumber,
      floorNumber,
      seats: Number(seats)
    });
    
    const savedRoom = await newRoom.save();
    res.status(201).json(savedRoom);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE room
router.delete('/:id', async (req, res) => {
  try {
    const deletedRoom = await Room.findByIdAndDelete(req.params.id);
    
    if (!deletedRoom) {
      return res.status(404).json({ message: 'Room not found' });
    }
    
    res.json({ 
      message: 'Room deleted successfully',
      deletedRoom
    });
  } catch (err) {
    res.status(500).json({ 
      message: err.message,
      error: err 
    });
  }
});

export default router;