import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  registerNumber: { type: String, required: true, unique: true },
  department: { 
    type: String, 
    required: true,
    enum: ['BCA', 'BSC', 'BCOM', 'BA', 'BBA']
  },
  year: {
    type: String,
    required: true,
    enum: ['1st Year', '2nd Year', '3rd Year']
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Student', studentSchema);
