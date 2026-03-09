const StudentDetails = ({ student }) => {
    if (!student) return null
  
    return (
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full mt-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">Student Details</h2>
        <div className="space-y-3">
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Register Number:</span>
            <span className="ml-2 text-gray-900 dark:text-white">{student.regNumber}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Exam Hall Number:</span>
            <span className="ml-2 text-gray-900 dark:text-white">{student.hallNumber}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Seat Number:</span>
            <span className="ml-2 text-gray-900 dark:text-white">{student.seatNumber}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Department Name:</span>
            <span className="ml-2 text-gray-900 dark:text-white">{student.department}</span>
          </div>
          <div>
            <span className="font-medium text-gray-700 dark:text-gray-300">Floor Number:</span>
            <span className="ml-2 text-gray-900 dark:text-white">{student.floor}</span>
          </div>
        </div>
      </div>
    )
  }
  
  export default StudentDetails