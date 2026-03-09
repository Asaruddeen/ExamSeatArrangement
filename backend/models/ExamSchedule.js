import mongoose from 'mongoose';

const examScheduleSchema = new mongoose.Schema({
  year: {
    type: String,
    required: true,
    enum: ['1st Year', '2nd Year', '3rd Year']
  },
  department: {
    type: String,
    required: true,
    enum: ['BCA', 'BSC', 'BCOM', 'BA', 'BBA']
  },
  date: {
    type: Date,
    required: true
  },
  subjectTitle: {
    type: String,
    required: true
  },
  subjectCode: {
    type: String,
    required: true
  },
  session: {
    type: String,
    required: true,
    enum: ['FN', 'AN'],
    default: 'FN'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const ExamSchedule = mongoose.model('ExamSchedule', examScheduleSchema);
export default ExamSchedule;