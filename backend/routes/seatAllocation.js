import express from 'express';
import Student from '../models/Student.js';
import SeatAllocation from '../models/SeatAllocation.js';

const router = express.Router();

router.post('/generate', async (req, res) => {
  try {
    const { departments, year, floor, arrangementType, examName, examDate, numHalls } = req.body;

    // Validate input
    if (!departments || !year || !floor || !arrangementType || !examName || !examDate) {
      return res.status(400).json({ 
        success: false,
        message: 'Missing required fields' 
      });
    }

    // Get students matching criteria
    const students = await Student.find({ 
      department: { $in: departments },
      year: year 
    });

    if (students.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No students found for selected criteria'
      });
    }

    // Check if only one department is selected
    const isSingleDepartment = departments.length === 1;

    // Create a copy of students array to work with
    let availableStudents = [...students];
    
    // Shuffle students if random arrangement (unless single department)
    if (arrangementType === 'random' && !isSingleDepartment) {
      availableStudents = availableStudents.sort(() => Math.random() - 0.5);
    } else {
      availableStudents = availableStudents.sort((a, b) => a.department.localeCompare(b.department));
    }

    // Room configuration
    const studentsPerBench = isSingleDepartment ? 1 : 2;
    const benchesPerRoom = 15;
    const totalStudents = availableStudents.length;
    const totalRoomsNeeded = Math.min(numHalls, Math.ceil(totalStudents / benchesPerRoom)) || 1;

    const rooms = [];
    let studentIndex = 0;

    for (let roomNum = 1; roomNum <= totalRoomsNeeded; roomNum++) {
      const benches = [];
      const benchesInRoom = Math.min(benchesPerRoom, Math.ceil((totalStudents - studentIndex) / studentsPerBench));

      for (let benchNum = 1; benchNum <= benchesInRoom; benchNum++) {
        const benchLetter = String.fromCharCode(64 + Math.ceil(benchNum / 5));
        const benchNumber = ((benchNum - 1) % 5) + 1;
        const benchId = `${benchLetter}${benchNumber}`;

        const benchStudents = [];
        
        // Assign first student to bench
        if (studentIndex < availableStudents.length) {
          const firstStudent = availableStudents[studentIndex];
          benchStudents.push({
            studentId: firstStudent._id,
            studentName: firstStudent.name,
            registerNumber: firstStudent.registerNumber,
            department: firstStudent.department,
            seatNumber: `${benchId}1`
          });
          studentIndex++;

          // Only add second student if multiple departments are selected
          if (!isSingleDepartment && studentIndex < availableStudents.length) {
            const firstStudentDept = benchStudents[0].department;
            let nextStudentIndex = studentIndex;
            let foundDifferentDept = false;

            // Find next student with different department
            while (nextStudentIndex < availableStudents.length) {
              if (availableStudents[nextStudentIndex].department !== firstStudentDept) {
                foundDifferentDept = true;
                break;
              }
              nextStudentIndex++;
            }

            // If found, swap with current position
            if (foundDifferentDept) {
              [availableStudents[studentIndex], availableStudents[nextStudentIndex]] = 
                [availableStudents[nextStudentIndex], availableStudents[studentIndex]];
            }

            // Assign the student (even if same department if none left)
            const nextStudent = availableStudents[studentIndex];
            benchStudents.push({
              studentId: nextStudent._id,
              studentName: nextStudent.name,
              registerNumber: nextStudent.registerNumber,
              department: nextStudent.department,
              seatNumber: `${benchId}2`
            });
            studentIndex++;
          }
        }

        benches.push({
          benchId,
          students: benchStudents
        });
      }

      rooms.push({
        roomNumber: roomNum,
        benches
      });
    }

    // Verify no duplicate students
    const studentIds = new Set();
    rooms.forEach(room => {
      room.benches.forEach(bench => {
        bench.students.forEach(student => {
          if (studentIds.has(student.studentId.toString())) {
            throw new Error(`Duplicate student found: ${student.registerNumber}`);
          }
          studentIds.add(student.studentId.toString());
        });
      });
    });

    // Save to database
    const newAllocation = new SeatAllocation({
      examName,
      examDate: new Date(examDate),
      year,
      floor,
      departments,
      arrangementType,
      rooms,
      totalStudents: availableStudents.length
    });

    await newAllocation.save();

    res.json({
      success: true,
      data: newAllocation
    });

  } catch (error) {
    console.error('Error generating seating:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to generate seating arrangement'
    });
  }
});

// Get all allocations
router.get('/', async (req, res) => {
  try {
    const allocations = await SeatAllocation.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: allocations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch seating allocations'
    });
  }
});

// Delete seating arrangement
router.delete('/:id', async (req, res) => {
  try {
    const deletedAllocation = await SeatAllocation.findByIdAndDelete(req.params.id);
    
    if (!deletedAllocation) {
      return res.status(404).json({
        success: false,
        message: 'Seating arrangement not found'
      });
    }

    res.json({
      success: true,
      message: 'Seating arrangement deleted successfully'
    });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete seating arrangement'
    });
  }
});

// Publish/unpublish seating arrangement
router.patch('/:id/publish', async (req, res) => {
  try {
    const { published } = req.body;
    const updatedAllocation = await SeatAllocation.findByIdAndUpdate(
      req.params.id,
      { published },
      { new: true }
    );

    if (!updatedAllocation) {
      return res.status(404).json({
        success: false,
        message: 'Seating arrangement not found'
      });
    }

    res.json({
      success: true,
      data: updatedAllocation
    });
  } catch (error) {
    console.error('Publish error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update publish status'
    });
  }
});

// Get student seat details
router.get('/student-seat/:regNumber', async (req, res) => {
  try {
    const { regNumber } = req.params;
    
    const allocation = await SeatAllocation.findOne({
      published: true,
      'rooms.benches.students.registerNumber': regNumber
    });

    if (!allocation) {
      return res.status(404).json({
        success: false,
        message: 'Seat details not found'
      });
    }

    // Find the student data
    let studentData = null;
    allocation.rooms.forEach(room => {
      room.benches.forEach(bench => {
        bench.students.forEach(student => {
          if (student.registerNumber === regNumber) {
            studentData = {
              regNumber: student.registerNumber,
              studentName: student.studentName,
              department: student.department,
              seatNumber: student.seatNumber,
              floor: allocation.floor,
              examDate: new Date(allocation.examDate).toLocaleDateString(),
              examName: allocation.examName,
              hallNumber: room.roomNumber,
              benchId: bench.benchId
            };
          }
        });
      });
    });

    if (!studentData) {
      return res.status(404).json({
        success: false,
        message: 'Student not found in seating arrangement'
      });
    }

    res.json({
      success: true,
      data: studentData
    });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

export default router;