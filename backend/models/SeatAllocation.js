import mongoose from 'mongoose';

const seatAllocationSchema = new mongoose.Schema({
  examName: { type: String, required: true },
  examDate: { type: Date, required: true },
  year: { type: String, required: true },
  floor: { type: String, required: true, enum: ['Ground Floor', 'First Floor', 'Second Floor', 'Third Floor'] },
  departments: [{ type: String }],
  arrangementType: { type: String, enum: ['random', 'order'], required: true },
  rooms: [{
    roomNumber: { type: Number, required: true },
    benches: [{
      benchId: { type: String, required: true },
      students: [{
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
        studentName: { type: String },
        registerNumber: { type: String },
        department: { type: String },
        seatNumber: { type: String }
      }]
    }]
  }],
  totalStudents: { type: Number },
  published: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('SeatAllocation', seatAllocationSchema);