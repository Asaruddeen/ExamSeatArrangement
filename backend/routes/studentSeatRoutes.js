// routes/studentSeat.js
import express from 'express';
import SeatAllocation from '../models/SeatAllocation.js';

const router = express.Router();

// Search for student seating by registration number
router.get('/search/:regNumber', async (req, res) => {
  try {
    // Find all published allocations containing this student, sorted by publish date (newest first)
    const allocations = await SeatAllocation.find({
      isPublished: true,
      'rooms.benches.students.registerNumber': req.params.regNumber
    }).sort({ publishedAt: -1 });

    if (!allocations || allocations.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'Student not found in any published seating arrangement' 
      });
    }

    // Get the most recent allocation
    const latestAllocation = allocations[0];
    
    // Find the specific student data
    let studentData = null;
    
    // Loop through rooms and benches to find the student
    for (const room of latestAllocation.rooms) {
      for (const bench of room.benches) {
        const student = bench.students.find(s => s.registerNumber === req.params.regNumber);
        if (student) {
          studentData = {
            regNumber: student.registerNumber,
            studentName: student.studentName,
            hallNumber: room.roomNumber.toString(),
            seatNumber: student.seatNumber,
            department: student.department,
            floor: latestAllocation.floor,
            examDate: latestAllocation.examDate.toISOString().split('T')[0],
            examName: latestAllocation.examName,
            year: latestAllocation.year
          };
          break;
        }
      }
      if (studentData) break;
    }

    if (!studentData) {
      return res.status(404).json({ 
        success: false, 
        message: 'Student data not found in the seating arrangement' 
      });
    }

    res.json({ success: true, data: studentData });
  } catch (error) {
    console.error('Error searching student:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to search student seating information' 
    });
  }
});

export default router;