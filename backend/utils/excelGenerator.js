import ExcelJS from 'exceljs';

export const generateRoomExcel = async (rooms) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Rooms Report');
  
  // Add headers
  worksheet.columns = [
    { header: 'Room Number', key: 'roomNumber', width: 15 },
    { header: 'Floor', key: 'floorNumber', width: 15 },
    { header: 'Capacity', key: 'capacity', width: 15 },
    { header: 'Available Seats', key: 'available', width: 15 }
  ];

  // Add data
  rooms.forEach(room => {
    worksheet.addRow({
      roomNumber: room.roomNumber,
      floorNumber: room.floorNumber,
      capacity: room.capacity,
      available: room.seats.filter(s => s.isAvailable).length
    });
  });

  // Generate buffer
  return workbook.xlsx.writeBuffer();
};

export const generateExamExcel = async (exam) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Seating Plan');
  
  // Add headers
  worksheet.columns = [
    { header: 'Register No.', key: 'regNo', width: 20 },
    { header: 'Student Name', key: 'name', width: 25 },
    { header: 'Department', key: 'department', width: 20 },
    { header: 'Room No.', key: 'room', width: 15 },
    { header: 'Floor', key: 'floor', width: 15 },
    { header: 'Seat No.', key: 'seat', width: 15 }
  ];

  // Add data
  exam.seatingPlan.forEach(plan => {
    worksheet.addRow({
      regNo: plan.student.registerNumber,
      name: plan.student.name,
      department: plan.department,
      room: plan.room.roomNumber,
      floor: plan.room.floorNumber,
      seat: plan.seatNumber
    });
  });

  // Generate buffer
  return workbook.xlsx.writeBuffer();
};