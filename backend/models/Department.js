import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  dep_name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model('Department', departmentSchema);