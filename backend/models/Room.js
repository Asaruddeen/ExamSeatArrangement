import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  roomNumber: {
    type: String,
    required: true,
    unique: true
  },
  floorNumber: {
    type: String,
    required: true
  },
  seats: {
    type: Number,
    required: true
  }
}, { timestamps: true });

const Room = mongoose.model('Room', roomSchema);

export default Room;