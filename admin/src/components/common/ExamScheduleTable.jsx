const ExamScheduleTable = ({ exams }) => {
    return (
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white dark:bg-gray-800">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="px-4 py-2 text-left">Year</th>
              <th className="px-4 py-2 text-left">Department</th>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Subject Title</th>
              <th className="px-4 py-2 text-left">Subject Code</th>
              <th className="px-4 py-2 text-left">Session</th>
              <th className="px-4 py-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {exams.map(exam => (
              <tr key={exam.id} className="border-b border-gray-200 dark:border-gray-700">
                <td className="px-4 py-2">{exam.year}</td>
                <td className="px-4 py-2">{exam.department}</td>
                <td className="px-4 py-2">{exam.date}</td>
                <td className="px-4 py-2">{exam.subject}</td>
                <td className="px-4 py-2">{exam.code}</td>
                <td className="px-4 py-2">{exam.session}</td>
                <td className="px-4 py-2 space-x-2">
                  <button className="text-blue-600 hover:text-blue-800">Edit</button>
                  <button className="text-red-600 hover:text-red-800">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  
  export default ExamScheduleTable