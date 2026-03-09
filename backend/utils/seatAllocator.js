export const allocateSeats = (students, rooms, settings) => {
    const seatingPlan = [];
    const departmentGroups = groupByDepartment(students);
    let remainingStudents = [...students];
    
    // Try allocation with backtracking
    if (!backtrackAllocate(seatingPlan, remainingStudents, rooms, settings)) {
      throw new Error('Could not allocate all students with given constraints');
    }
  
    return seatingPlan;
  };
  
  const backtrackAllocate = (plan, students, rooms, settings, roomIndex = 0, seatIndex = 0) => {
    if (students.length === 0) return true;
    if (roomIndex >= rooms.length) return false;
  
    const room = rooms[roomIndex];
    const seat = room.seats[seatIndex];
  
    for (let i = 0; i < students.length; i++) {
      const student = students[i];
      
      if (isValidPlacement(student, plan, settings)) {
        // Place student
        const allocation = {
          student: student._id,
          registerNumber: student.registerNumber,
          room: room._id,
          roomNumber: room.roomNumber,
          seatNumber: seat.seatNumber,
          department: student.department.name
        };
        
        plan.push(allocation);
        students.splice(i, 1);
  
        // Move to next seat
        const nextSeat = (seatIndex + 1) % room.seats.length;
        const nextRoom = nextSeat === 0 ? roomIndex + 1 : roomIndex;
  
        if (backtrackAllocate(plan, students, rooms, settings, nextRoom, nextSeat)) {
          return true;
        }
  
        // Backtrack if placement doesn't lead to solution
        plan.pop();
        students.splice(i, 0, student);
      }
    }
  
    return false;
  };
  
  const isValidPlacement = (student, plan, settings) => {
    // Implement constraints
    if (settings.preventSameDepartmentAdjacent) {
      const lastAllocated = plan[plan.length - 1];
      if (lastAllocated?.department === student.department.name) {
        return false;
      }
    }
    return true;
  };
  
  const groupByDepartment = (students) => {
    return students.reduce((groups, student) => {
      const dept = student.department.name;
      if (!groups[dept]) groups[dept] = [];
      groups[dept].push(student);
      return groups;
    }, {});
  };