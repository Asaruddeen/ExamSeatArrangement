export function allocateSeats(students, rooms, constraints) {
    // Sort students based on constraints
    const sortedStudents = [...students].sort((a, b) => {
      if (constraints.preventSameDepartment) {
        return a.department.localeCompare(b.department)
      }
      return 0
    })
  
    // Initialize room assignments
    const assignments = rooms.map(room => ({
      ...room,
      students: [],
      remaining: room.capacity
    }))
  
    // Backtracking implementation
    function backtrack(index) {
      if (index >= sortedStudents.length) return true
  
      const student = sortedStudents[index]
      
      for (let room of assignments) {
        if (room.remaining > 0 && 
            (!constraints.preventSameDepartment || 
             !room.students.some(s => s.department === student.department))) {
          
          room.students.push(student)
          room.remaining--
          
          if (backtrack(index + 1)) return true
          
          // Backtrack
          room.students.pop()
          room.remaining++
        }
      }
      
      return false
    }
  
    return backtrack(0) ? assignments : null
  }